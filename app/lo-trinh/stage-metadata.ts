import { buildMetadata } from "../lib/seo";
import { getStage } from "../lib/stages";

export function stageMetadata(slug: string) {
  const stage = getStage(slug);
  if (!stage) throw new Error(`Unknown stage: ${slug}`);
  return buildMetadata({
    title: `Giai đoạn ${stage.number}: ${stage.title} | EB3VIET`,
    description: stage.summary,
    path: `/lo-trinh/${stage.slug}`,
  });
}
