import type { Metadata } from "next";
import { buildMetadata } from "../lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tính Lương Net Tại Mỹ | EB3VIET",
  description: "Ước tính lương thực nhận (net pay) sau thuế liên bang, thuế tiểu bang và bảo hiểm cho người lao động EB-3.",
  path: "/net-pay",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
