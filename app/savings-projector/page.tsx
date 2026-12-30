import { SavingsProjector } from "../components/savings-projector";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "Tính Tiết Kiệm — EB3VIET",
  description: "Dự phóng số tiền tiết kiệm sau khi sang Mỹ theo mức lương, chi phí sinh hoạt và số năm.",
  path: "/savings-projector",
});

export default function SavingsProjectorPage() {
  return <SavingsProjector />;
}
