import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tính Lương Net Tại Mỹ | EB3VIET",
  description: "Ước tính lương thực nhận (net pay) sau thuế liên bang, thuế tiểu bang và bảo hiểm cho người lao động EB-3.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
