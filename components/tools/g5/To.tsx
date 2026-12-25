import { A } from '@/components/tools/ui'
import { liveToolTitle } from '@/lib/tools'
/** Link to another tool page once it is live, plain text before that. */
export default function To({ slug, children }: { slug: string; children: React.ReactNode }) { return liveToolTitle(slug) ? <A href={slug}>{children}</A> : <>{children}</> }
