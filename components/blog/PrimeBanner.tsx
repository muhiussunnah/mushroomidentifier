import { primeBannerHtml } from '@/lib/affiliate'

/** Banner place on static pages: `top-` is the Prime banner, `high-`, `mid-` and `end-` are product cards for that page. */
export default function PrimeBanner({ sub }: { sub: string }) {
  return <div dangerouslySetInnerHTML={{ __html: primeBannerHtml(sub) }} />
}
