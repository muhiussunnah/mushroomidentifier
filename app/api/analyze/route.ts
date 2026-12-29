import { NextRequest, NextResponse } from "next/server";
import { createAdminClient as createClient } from '@/lib/db'
import Anthropic from "@anthropic-ai/sdk";

const supabase = createClient();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "placeholder-key",
});

const MUSHROOM_PROMPT = `You are a world-class expert mycologist with 30+ years of field experience.
You are analyzing multiple photos of the SAME mushroom specimen from different angles.
Use ALL provided images together for the most accurate identification possible.

CRITICAL SAFETY RULES (non-negotiable):
1. If ANY image shows a bulbous/sack-like base (volva) → likely Amanita → mark HIGH risk
2. If cap has white/yellowish warts or patches → likely Amanita → mark HIGH risk
3. If gills are pure white and free from stem → Amanita indicator → mark HIGH risk
4. If ANY deadly lookalike exists for this species → mark at least MEDIUM risk
5. When in doubt between two risk levels → ALWAYS choose the higher risk level
6. A wrong LOW risk result can kill someone — be conservative

Analyze carefully: cap shape/color/texture/warts, gill color/spacing/attachment,
stem features/ring/skirt, base/volva shape, overall size and habitat clues.

Respond ONLY with a valid JSON object. No markdown, no backticks, no extra text.

{
  "commonName": "string",
  "scientificName": "string",
  "riskLevel": "HIGH" or "MEDIUM" or "LOW",
  "edibility": "Edible" or "Toxic" or "Deadly" or "Unknown",
  "confidence": "High" or "Medium" or "Low",
  "keyFeatures": ["string","string","string","string","string"],
  "color": "string",
  "smell": "string",
  "habitat": "string",
  "distribution": "string",
  "seasonality": "string",
  "criticalFeatures": ["string","string","string"],
  "economicValue": "string",
  "similarSpecies": [
    {
      "name": "string",
      "scientificName": "string",
      "toxicity": "DEADLY" or "TOXIC" or "SAFE",
      "differences": ["string","string","string"]
    }
  ],
  "recommendedAction": "string",
  "funFact": "string"
}

If the image does not show a mushroom, set commonName to "Not a mushroom" and riskLevel to "LOW".`;

export async function POST(request: NextRequest) {
  try {
    const { imagesBase64, imageHash, userId } = await request.json();

    if (
      !imagesBase64 ||
      !Array.isArray(imagesBase64) ||
      imagesBase64.length === 0 ||
      !imageHash
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // ── Guest (no signup) tier ───────────────────────────────────────
    // Anonymous visitors get up to GUEST_FREE_SCANS scans per IP before
    // we require a signup to continue. We count prior anonymous rows in
    // the `analyses` table for this IP — `user_id IS NULL` flags them
    // as guest scans. On the cap, return `signup_required` so the
    // existing client-side handler shows the "Sign up for 30 free
    // credits" prompt without any new wiring.
    const GUEST_FREE_SCANS = 1;
    let isGuest = false;
    let profile: any = null;

    if (!userId) {
      isGuest = true;
      const { count: guestUsed } = await supabase
        .from("analyses")
        .select("id", { count: "exact", head: true })
        .is("user_id", null)
        .eq("ip_address", ip);

      if ((guestUsed ?? 0) >= GUEST_FREE_SCANS) {
        return NextResponse.json(
          {
            error: "signup_required",
            reason: "guest_limit_reached",
            guest_scans_used: guestUsed,
            guest_scans_max: GUEST_FREE_SCANS,
          },
          { status: 401 },
        );
      }
    } else {
      const { data: p } = await supabase
        .from("profiles")
        .select("credits, plan, subscription_status, current_period_end")
        .eq("id", userId)
        .maybeSingle();
      profile = p;

      if (!profile || profile.credits < 10) {
        // Surface trial vs. paid context so the frontend can show the right
        // message: trialing users hitting the 30% cap get an "early-upgrade"
        // CTA, paid users who burned through their monthly quota just see
        // a standard "out of credits" message.
        return NextResponse.json(
          {
            error: "insufficient_credits",
            trial: profile?.subscription_status === "trialing",
            plan: profile?.plan ?? "free",
            current_period_end: profile?.current_period_end ?? null,
          },
          { status: 402 },
        );
      }
    }

    // Model selection: guests + free plan → Haiku (fast & cheap), paid
    // plans → Sonnet (accurate).
    const isPaid = !!(profile && profile.plan && profile.plan !== "free");
    const model = isPaid ? "claude-sonnet-5-6" : "claude-haiku-4-5-20251001";

    // Check cache first
    const { data: cachedResult } = await supabase
      .from("analyses")
      .select("result, image_url")
      .eq("image_hash", imageHash)
      .maybeSingle();

    if (cachedResult) {
      return NextResponse.json({ result: cachedResult.result, cached: true });
    }

    const message = await anthropic.messages.create({
      model,
      // Sonnet 5.6 always thinks first, and thinking counts toward max_tokens.
      max_tokens: isPaid ? 16000 : 2000,
      ...(isPaid ? { output_config: { effort: "medium" as const } } : {}),
      messages: [
        {
          role: "user",
          content: [
            ...imagesBase64.map((img: string) => ({
              type: "image" as const,
              source: {
                type: "base64" as const,
                media_type: "image/jpeg" as const,
                data: img,
              },
            })),
            { type: "text" as const, text: MUSHROOM_PROMPT },
          ],
        },
      ],
    });

    // The text is not always the first block: a thinking block can come before it.
    const rawText =
      message.content.find(
        (b): b is Anthropic.TextBlock => b.type === "text",
      )?.text ?? "";
    if (!rawText) {
      throw new Error(`The model returned no answer (${message.stop_reason})`);
    }
    const responseText = rawText
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```\s*$/, "")
      .trim();
    const result = JSON.parse(responseText);

    // Upload all images to Supabase Storage
    const imageUrls: string[] = [];
    for (let i = 0; i < imagesBase64.length; i++) {
      try {
        const buffer = Buffer.from(imagesBase64[i], "base64");
        const fileName = `${imageHash}_${i}.jpg`;
        const { error: upErr } = await supabase.storage
          .from("mushroom-scans")
          .upload(fileName, buffer, {
            contentType: "image/jpeg",
            upsert: true,
          });
        if (!upErr) {
          const { data: urlData } = supabase.storage
            .from("mushroom-scans")
            .getPublicUrl(fileName);
          imageUrls.push(urlData.publicUrl);
        }
      } catch {}
    }

    // Deduct credits — only for signed-in users. Guest scans are free
    // (up to GUEST_FREE_SCANS per IP) and never touch the profiles table.
    if (!isGuest) {
      const { data: currentProfile } = await supabase
        .from("profiles")
        .select("credits, total_identifications")
        .eq("id", userId)
        .maybeSingle();

      if (currentProfile) {
        await supabase
          .from("profiles")
          .update({
            credits: currentProfile.credits - 10,
            total_identifications: currentProfile.total_identifications + 1,
          })
          .eq("id", userId);
      }
    }

    // Save analysis. Guest rows have `user_id = null` and are what the
    // GUEST_FREE_SCANS counter at the top counts against on the next
    // anonymous request from this IP.
    await supabase.from("analyses").insert({
      user_id: userId || null,
      ip_address: ip,
      image_hash: imageHash,
      result,
      credits_used: isGuest ? 0 : 10,
      image_url: imageUrls[0] || null,
      image_urls: imageUrls.length > 0 ? imageUrls : null,
    });

    return NextResponse.json({ result, cached: false, guest: isGuest });
  } catch (error: any) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Analysis failed", details: error.message },
      { status: 500 },
    );
  }
}
