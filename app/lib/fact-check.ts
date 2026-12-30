export type Verdict = "unverified" | "needs-check";

export interface FactCheckItem {
  id: string;
  claim: string;
  verdict: Verdict;
  result: string;
  advice: string;
}

export const VERDICT_LABEL: Record<Verdict, string> = {
  unverified: "Chưa xác thực được",
  "needs-check": "Cần đối chiếu nguồn chính thức",
};

export const FACT_CHECK_REVIEWED = "2026-12-30";

/** Rumours checked against official sources. Add new items at the top. */
export const FACT_CHECKS: FactCheckItem[] = [
  {
    id: "thu-moi-tiktok",
    claim: "“Thư mời phỏng vấn EB3” lan truyền trên TikTok",
    verdict: "unverified",
    result: "Không có nguồn chính thức nào xác nhận. Lãnh sự quán TP.HCM chưa mở lại lịch phỏng vấn EB-3 Unskilled (tin cộng đồng ngày 22/12/2026).",
    advice: "Lịch phỏng vấn chỉ có giá trị khi đến từ NVC hoặc email chính thức. Đối chiếu bằng công cụ NVC IV Scheduling Status trước khi tin.",
  },
  {
    id: "phat-bieu-phat-tong-thong",
    claim: "Phát biểu của phó tổng thống Mỹ về CEO (12/12)",
    verdict: "unverified",
    result: "Chưa xác thực được, và không thấy nhắc đến diện EB-3.",
    advice: "Đừng điều chỉnh kế hoạch hồ sơ dựa trên một phát biểu chưa có văn bản chính sách đi kèm.",
  },
  {
    id: "hang-trieu-nguoi-nhap-cu",
    claim: "“Hàng triệu người nhập cư” trong một bài đăng Facebook",
    verdict: "needs-check",
    result: "Con số cần được đối chiếu với số liệu chính thức (USCIS, DHS, Bộ Ngoại giao) trước khi dùng hay chia sẻ.",
    advice: "Hỏi nguồn gốc của con số và kỳ báo cáo. Số liệu không có nguồn không nên dùng để quyết định chi phí hay thời gian.",
  },
];
