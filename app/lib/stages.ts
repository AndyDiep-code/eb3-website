// The 7 stages of the EB-3 journey, as data. Pure module (no imports) so it can
// be unit-tested with `node --test` and read by scripts/sync-public-html.mjs.
import type { Confidence } from "./trust";

export interface StageTask {
  id: string; // globally unique; persisted in localStorage
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface Stage {
  slug: string;
  number: number;
  title: string;
  short: string;
  summary: string;
  tasks: StageTask[];
  mistakes: string[];
  related: { label: string; href: string }[];
  sources: string[];
  reviewed: string; // ISO
  confidence: Confidence;
  warning?: string;
}

export const STAGES: Stage[] = [
  {
    slug: "chon-agency",
    number: 1,
    title: "Tìm employer và chọn agency",
    short: "Chọn agency",
    summary:
      "Bước đầu là tìm một employer thật sự sẵn sàng bảo lãnh và, nếu dùng trung gian, chọn agency minh bạch. Theo quy định của DOL, chi phí làm labor certification thuộc về employer.",
    tasks: [
      { id: "s1-research", title: "Tìm hiểu ngành nghề và bang", detail: "So sánh mức lương, chi phí sinh hoạt và vị trí tuyển dụng.", href: "/compare", linkLabel: "So sánh bang và ngành" },
      { id: "s1-agency", title: "Đánh giá agency trước khi ký", detail: "Hỏi rõ ai trả khoản nào, yêu cầu hợp đồng bằng văn bản, kiểm tra uy tín.", href: "/agency-guide", linkLabel: "Hướng dẫn chọn agency" },
      { id: "s1-scam", title: "Đọc cảnh báo lừa đảo", detail: "Nhận diện các chiêu thu phí sai quy định và hứa hẹn thời gian.", href: "/scam-warning", linkLabel: "Cảnh báo lừa đảo" },
      { id: "s1-cv", title: "Chuẩn bị CV và tiếng Anh cơ bản", detail: "CV theo mẫu Mỹ, các câu giao tiếp nơi làm việc.", href: "/english-work", linkLabel: "Tiếng Anh và CV" },
    ],
    mistakes: ["Trả phí lớn trước khi có hợp đồng rõ ràng.", "Tin lời hứa về ngày có visa.", "Không giữ bản sao mọi giấy tờ đã ký."],
    related: [{ label: "Ngành nghề và hãng", href: "/jobs" }, { label: "Case studies", href: "/case-studies" }],
    sources: ["U.S. Department of Labor", "kinh nghiệm cộng đồng"],
    reviewed: "2026-12-30",
    confidence: "community",
  },
  {
    slug: "perm",
    number: 2,
    title: "PERM (Labor Certification)",
    short: "PERM",
    summary:
      "Employer chứng minh với DOL rằng không có lao động Mỹ sẵn sàng làm vị trí này. Ngày nộp PERM trở thành Priority Date của bạn.",
    tasks: [
      { id: "s2-pd", title: "Ghi lại ngày nộp PERM", detail: "Đây là Priority Date. Nó sẽ ghi trên I-140 Approval Notice.", href: "/glossary", linkLabel: "Thuật ngữ: PD, PERM" },
      { id: "s2-track", title: "Theo dõi thời gian xử lý PERM", detail: "DOL cập nhật thời gian xử lý hằng tháng.", href: "/perm-tracker", linkLabel: "PERM Tracker" },
      { id: "s2-wage", title: "Nắm quy định prevailing wage mới", detail: "Final rule có hiệu lực 09/02/2027, ảnh hưởng hồ sơ nộp sau ngày đó.", href: "/news", linkLabel: "Tin chính sách" },
    ],
    mistakes: ["Nhầm ngày PERM được duyệt với Priority Date.", "Thay đổi thông tin công việc mà không hỏi luật sư."],
    related: [{ label: "Cách đọc Visa Bulletin", href: "/visa-bulletin-guide" }],
    sources: ["U.S. Department of Labor (FLAG)", "Morgan Lewis, Visamind"],
    reviewed: "2026-12-30",
    confidence: "official",
    warning: "DOL đề xuất cải tiến PERM (NPRM, hạn góp ý 19/01/2027); mới là đề xuất, chưa có hiệu lực.",
  },
  {
    slug: "i140",
    number: 3,
    title: "Đơn I-140",
    short: "I-140",
    summary:
      "Employer nộp I-140 cho USCIS dựa trên PERM đã được chứng nhận. Khi I-140 được duyệt, Priority Date của bạn được giữ.",
    tasks: [
      { id: "s3-receipt", title: "Lưu số receipt và dõi trạng thái", detail: "Theo dõi trên trang case status của USCIS.", href: "/tracker", linkLabel: "Công cụ theo dõi hồ sơ" },
      { id: "s3-approval", title: "Giữ bản I-140 Approval Notice", detail: "Ghi Priority Date và nhóm EB-3 Other Workers.", },
      { id: "s3-premium", title: "Hỏi employer về Premium Processing", detail: "Tùy chọn trả thêm phí để xử lý nhanh; kiểm tra mức phí hiện hành trước khi nộp.", href: "/news", linkLabel: "Tin về phí" },
    ],
    mistakes: ["Không biết I-140 duyệt chưa có nghĩa là được cấp visa.", "Làm mất giấy tờ gốc."],
    related: [{ label: "Thống kê I-140 EW3", href: "/visa-bulletin" }],
    sources: ["USCIS"],
    reviewed: "2026-12-30",
    confidence: "official",
  },
  {
    slug: "cho-vb",
    number: 4,
    title: "Chờ đến lượt (Visa Bulletin và NVC)",
    short: "Chờ VB / NVC",
    summary:
      "Visa EB-3 Other Workers có hạn mức hằng năm, nên bạn chờ đến khi ngày cutoff của Visa Bulletin chạm Priority Date. USCIS chuyển hồ sơ sang NVC, NVC gửi Welcome Letter.",
    tasks: [
      { id: "s4-vb", title: "Xem Bảng A và Bảng B mỗi tháng", detail: "Bảng B cho biết khi nào mở nộp hồ sơ; Bảng A cho biết khi nào được cấp visa.", href: "/visa-bulletin", linkLabel: "Visa Bulletin" },
      { id: "s4-read", title: "Hiểu cách đọc Visa Bulletin", detail: "Current, retrogression, Final Action và Dates for Filing.", href: "/visa-bulletin-guide", linkLabel: "Cách đọc Visa Bulletin" },
      { id: "s4-estimate", title: "Ước tính thời gian còn lại", detail: "Xem khoảng thời gian theo nhiều kịch bản.", href: "/timeline-estimator", linkLabel: "Timeline ước tính" },
      { id: "s4-alert", title: "Đăng ký nhận email khi Visa Bulletin cập nhật", detail: "Có form đăng ký ở trang chủ.", href: "/", linkLabel: "Trang chủ" },
      { id: "s4-welcome", title: "Nhận Welcome Letter từ NVC", detail: "Giữ số case và Invoice ID." },
    ],
    mistakes: ["Chỉ nhìn một tháng rồi kết luận xu hướng.", "Bỏ qua cảnh báo retrogression trong bulletin."],
    related: [{ label: "Đổi việc AC21", href: "/ac21-portability" }, { label: "Thuật ngữ", href: "/glossary" }],
    sources: ["U.S. Department of State (Visa Bulletin)", "NVC"],
    reviewed: "2026-12-30",
    confidence: "official",
    warning: "Bulletin tháng 12/2026 có cảnh báo chung về khả năng retrogression trong những tháng tới (không nêu riêng Other Workers).",
  },
  {
    slug: "ds260",
    number: 5,
    title: "DS-260 và hồ sơ đủ giấy tờ (DQ)",
    short: "DS-260 và DQ",
    summary:
      "Khi Bảng B chạm Priority Date, NVC mở cho bạn nộp phí và khai DS-260. Khi NVC xác nhận hồ sơ đủ giấy tờ (DQ), hồ sơ chờ được xếp lịch phỏng vấn.",
    tasks: [
      { id: "s5-fees", title: "Nộp các khoản phí qua NVC", detail: "Mức phí hiện hành: xem travel.state.gov. Hỏi rõ ai trả khoản nào.", href: "/cost-calculator", linkLabel: "Chi phí" },
      { id: "s5-ds260", title: "Điền DS-260 trên CEAC", detail: "Khai thống nhất với giấy tờ đã nộp ở các bước trước.", href: "/ds260-guide", linkLabel: "Hướng dẫn DS-260" },
      { id: "s5-docs", title: "Tải giấy tờ dân sự lên cổng NVC", detail: "Hộ chiếu, giấy khai sinh, lý lịch tư pháp, giấy kết hôn (nếu có), ảnh.", href: "/documents", linkLabel: "Checklist hồ sơ" },
      { id: "s5-dq", title: "Theo dõi tháng DQ đang xếp lịch của TP.HCM", detail: "Công cụ IV Scheduling Status hiển thị tháng DQ (05/2023 tính đến 08/12/2026). Đây không phải Priority Date.", href: "/news", linkLabel: "Tin NVC" },
    ],
    mistakes: ["Nhầm tháng DQ với Priority Date.", "Khai DS-260 khác với giấy tờ đã nộp.", "Không phản hồi trong 12 tháng sau thông báo có visa (INA 203(g))."],
    related: [{ label: "Thuật ngữ: DQ, 203(g)", href: "/glossary" }],
    sources: ["travel.state.gov", "NVC"],
    reviewed: "2026-12-30",
    confidence: "official",
  },
  {
    slug: "phong-van",
    number: 6,
    title: "Khám sức khỏe và phỏng vấn",
    short: "Phỏng vấn",
    summary:
      "Sau khi được xếp lịch, bạn khám sức khỏe tại bác sĩ được chỉ định và phỏng vấn tại Lãnh sự quán Mỹ.",
    tasks: [
      { id: "s6-medical", title: "Khám sức khỏe theo hướng dẫn của lãnh sự quán", detail: "Chỉ khám tại cơ sở được chỉ định." },
      { id: "s6-docs", title: "Chuẩn bị bản gốc và bản dịch giấy tờ", detail: "Mang đủ giấy tờ theo thư mời phỏng vấn.", href: "/documents", linkLabel: "Checklist hồ sơ" },
      { id: "s6-practice", title: "Ôn câu hỏi phỏng vấn", detail: "Công ty, địa chỉ, công việc, mức lương.", href: "/interview", linkLabel: "Ôn phỏng vấn" },
      { id: "s6-221g", title: "Biết cách xử lý 221(g)", detail: "Kết quả cần bổ sung hồ sơ, không phải từ chối cuối cùng.", href: "/glossary", linkLabel: "Thuật ngữ" },
    ],
    mistakes: ["Đến phỏng vấn thiếu giấy tờ gốc.", "Trả lời khác với hồ sơ đã khai."],
    related: [{ label: "Phỏng vấn AOS và I-693", href: "/aos-interview-guide" }],
    sources: ["travel.state.gov", "Lãnh sự quán Mỹ tại TP.HCM"],
    reviewed: "2026-12-30",
    confidence: "official",
    warning:
      "DOS tạm dừng xếp phỏng vấn visa định cư toàn cầu từ khoảng 25/08/2026 (chưa rõ tình trạng cho Việt Nam). Cộng đồng báo lịch EB-3 tại TP.HCM chưa mở lại (chưa xác thực). Kiểm tra travel.state.gov.",
  },
  {
    slug: "sang-my",
    number: 7,
    title: "Nhận visa và sang Mỹ",
    short: "Sang Mỹ",
    summary:
      "Sau khi được cấp visa, bạn nhập cảnh Mỹ trong thời hạn visa, thẻ xanh sẽ được gửi qua bưu điện. Những tuần đầu cần SSN, chỗ ở, ngân hàng và bảo hiểm.",
    tasks: [
      { id: "s7-prepare", title: "Chuẩn bị trước khi bay", detail: "Giấy tờ, tiền mặt, những thứ nên và không nên mang.", href: "/pre-departure-guide", linkLabel: "Chuẩn bị trước khi bay" },
      { id: "s7-ssn", title: "Đăng ký SSN", detail: "Cần để đi làm hợp pháp và mở tài khoản.", href: "/ssn-guide", linkLabel: "Đăng ký SSN" },
      { id: "s7-bank", title: "Mở tài khoản ngân hàng", detail: "Bắt đầu xây credit.", href: "/banking-guide", linkLabel: "Ngân hàng" },
      { id: "s7-arrival", title: "Làm theo danh sách tuần đầu", detail: "Nhà ở, điện thoại, y tế, trường học.", href: "/after-arrival", linkLabel: "Sau khi đến Mỹ" },
    ],
    mistakes: ["Đổi địa chỉ mà không báo USCIS.", "Mang quá nhiều tiền mặt không khai báo."],
    related: [{ label: "Cuộc sống thẻ xanh", href: "/green-card-life" }, { label: "Y tế và bảo hiểm", href: "/healthcare" }],
    sources: ["USCIS", "SSA", "kinh nghiệm cộng đồng"],
    reviewed: "2026-12-30",
    confidence: "community",
  },
];

export const TASK_STORAGE_KEY = "eb3viet:stage-tasks:v1";

export function getStage(slug: string): Stage | undefined {
  return STAGES.find((s) => s.slug === slug);
}

export function neighbours(slug: string): { prev?: Stage; next?: Stage } {
  const i = STAGES.findIndex((s) => s.slug === slug);
  return { prev: i > 0 ? STAGES[i - 1] : undefined, next: i >= 0 && i < STAGES.length - 1 ? STAGES[i + 1] : undefined };
}

/** done = map of taskId -> true. Counts only tasks that exist in the stage. */
export function stageProgress(stage: Stage, done: Record<string, boolean>): { done: number; total: number } {
  const total = stage.tasks.length;
  return { done: stage.tasks.filter((t) => done[t.id]).length, total };
}

/** The first stage with unfinished tasks, or the last stage when everything is done. */
export function currentStage(done: Record<string, boolean>): Stage {
  return STAGES.find((s) => stageProgress(s, done).done < s.tasks.length) ?? STAGES[STAGES.length - 1];
}

/** Defensive parse of the localStorage payload (corrupt/foreign data becomes {}). */
export function parseDone(raw: string | null): Record<string, boolean> {
  if (!raw) return {};
  try {
    const v: unknown = JSON.parse(raw);
    if (typeof v !== "object" || v === null || Array.isArray(v)) return {};
    const out: Record<string, boolean> = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) if (val === true) out[k] = true;
    return out;
  } catch {
    return {};
  }
}
