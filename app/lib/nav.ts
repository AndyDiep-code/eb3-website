// Site navigation as data: 5 sections instead of one 54-link sidebar.
// Pure module (no imports) so tests can verify every route is reachable.

export interface NavLink {
  label: string;
  href: string;
}
export interface NavGroup {
  label: string;
  links: NavLink[];
}
export interface NavSection {
  key: string;
  label: string;
  description: string;
  groups: NavGroup[];
  /** Extra path prefixes that belong to this section but are not listed as links. */
  alsoPrefixes?: string[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    key: "theo-doi",
    label: "Theo dõi",
    description: "Visa Bulletin, PERM và tin chính sách mới nhất",
    groups: [
      {
        label: "Dữ liệu và tin tức",
        links: [
          { label: "Visa Bulletin", href: "/visa-bulletin" },
          { label: "Cách Đọc Visa Bulletin", href: "/visa-bulletin-guide" },
          { label: "PERM Tracker", href: "/perm-tracker" },
          { label: "Theo Dõi I-485", href: "/tracker" },
          { label: "Tin Tức Chính Sách", href: "/news" },
        ],
      },
    ],
  },
  {
    key: "lo-trinh",
    label: "Lộ trình",
    description: "Từng bước từ chọn agency đến sang Mỹ",
    groups: [
      {
        label: "Bắt đầu",
        links: [
          { label: "Lộ Trình 7 Giai Đoạn", href: "/lo-trinh" },
          { label: "Bắt Đầu Từ Đây", href: "/start" },
          { label: "Hướng Dẫn 5 Bước", href: "/guides" },
        ],
      },
      {
        label: "Trước khi nộp hồ sơ",
        links: [
          { label: "Ngành Nghề & Hãng", href: "/jobs" },
          { label: "Chọn Agency", href: "/agency-guide" },
          { label: "Tiếng Anh & CV", href: "/english-work" },
          { label: "Case Studies", href: "/case-studies" },
        ],
      },
      {
        label: "Hồ sơ, phỏng vấn, lên đường",
        links: [
          { label: "Checklist Hồ Sơ", href: "/documents" },
          { label: "Hướng Dẫn DS-260", href: "/ds260-guide" },
          { label: "Ôn Phỏng Vấn", href: "/interview" },
          { label: "Phỏng Vấn AOS & I-693", href: "/aos-interview-guide" },
          { label: "Đổi Việc AC21", href: "/ac21-portability" },
          { label: "Chuẩn Bị Trước Khi Bay", href: "/pre-departure-guide" },
        ],
      },
    ],
  },
  {
    key: "cong-cu",
    label: "Công cụ",
    description: "Máy tính và công cụ ước tính",
    alsoPrefixes: ["/bmv", "/Indiana_BMV_Signs_Visual"],
    groups: [
      {
        label: "Ước tính và so sánh",
        links: [
          { label: "Timeline Ước Tính", href: "/timeline-estimator" },
          { label: "So Sánh Bang & Ngành", href: "/compare" },
          { label: "Bảng Lương Theo Ngành", href: "/salary-guide" },
        ],
      },
      {
        label: "Tiền bạc",
        links: [
          { label: "Tính Lương Net", href: "/net-pay" },
          { label: "Chi Phí Sinh Hoạt", href: "/cost-calculator" },
          { label: "Tính Tiết Kiệm", href: "/savings-projector" },
        ],
      },
      { label: "Học và thi", links: [{ label: "Ôn Thi Bằng Lái (19 Bang)", href: "/dmv" }] },
    ],
  },
  {
    key: "cuoc-song",
    label: "Cuộc sống ở Mỹ",
    description: "Mới đến, tài chính, thẻ xanh và quốc tịch",
    groups: [
      {
        label: "Mới đến Mỹ",
        links: [
          { label: "Sau Khi Đến Mỹ", href: "/after-arrival" },
          { label: "Đăng Ký SSN", href: "/ssn-guide" },
          { label: "Dịch Vụ Thiết Yếu", href: "/essentials" },
          { label: "Thuê Nhà & Quyền", href: "/housing-rights" },
          { label: "Y Tế & Bảo Hiểm", href: "/healthcare" },
          { label: "ACA & Medicaid", href: "/aca-medicaid-guide" },
          { label: "Medicaid Theo Tiểu Bang", href: "/state-medicaid-guide" },
          { label: "Trường Học", href: "/school-enrollment-guide" },
          { label: "Khẩn Cấp", href: "/emergency-guide" },
          { label: "Mở Tài Khoản Ngân Hàng", href: "/banking-guide" },
          { label: "Cộng Đồng & Tâm Lý", href: "/community-guide" },
        ],
      },
      {
        label: "Tài chính",
        links: [
          { label: "Tổng Quan Tài Chính", href: "/finance" },
          { label: "Lộ Trình Tài Chính", href: "/finance-roadmap" },
          { label: "Khai Thuế", href: "/tax-guide" },
          { label: "Thuế Năm Đầu (Dual-Status)", href: "/tax-first-year" },
          { label: "Gửi Tiền Về VN", href: "/remittance-guide" },
          { label: "Xây Dựng Credit", href: "/credit-building" },
          { label: "Quyền Lao Động", href: "/worker-rights" },
          { label: "Phát Triển Nghề Nghiệp", href: "/career-guide" },
        ],
      },
      {
        label: "Thẻ xanh và quốc tịch",
        links: [
          { label: "Cuộc Sống Thẻ Xanh", href: "/green-card-life" },
          { label: "Du Lịch — I-131 AP", href: "/advance-parole" },
          { label: "Gia Hạn EAD & Thẻ Xanh", href: "/renewal-guide" },
          { label: "Bảo Lãnh Gia Đình", href: "/family-petition" },
          { label: "Con Đường Nhập Tịch", href: "/citizenship-path" },
          { label: "Văn Hóa Mỹ", href: "/van-hoa-my" },
        ],
      },
    ],
  },
  {
    key: "tra-cuu",
    label: "Tra cứu",
    description: "FAQ, thuật ngữ và cảnh báo",
    groups: [
      {
        label: "Tra cứu nhanh",
        links: [
          { label: "FAQ", href: "/faq" },
          { label: "Thuật Ngữ", href: "/glossary" },
          { label: "Cảnh Báo Lừa Đảo", href: "/scam-warning" },
          { label: "Tin Đồn Đã Kiểm Tra", href: "/fact-check" },
        ],
      },
      {
        label: "Về EB3VIET",
        links: [
          { label: "Giới Thiệu EB3VIET", href: "/about" },
          { label: "Quyền Riêng Tư", href: "/privacy" },
        ],
      },
    ],
  },
];

export function allNavLinks(): NavLink[] {
  return NAV_SECTIONS.flatMap((s) => s.groups.flatMap((g) => g.links));
}

function prefixMatches(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(prefix + "/") || (prefix === "/bmv" && pathname.startsWith("/bmv-"));
}

/** Which top-level section a pathname belongs to; undefined for "/" and unknown paths. */
export function sectionForPath(pathname: string): NavSection | undefined {
  let best: { section: NavSection; len: number } | undefined;
  for (const section of NAV_SECTIONS) {
    const prefixes = [...allSectionHrefs(section), ...(section.alsoPrefixes ?? [])];
    for (const p of prefixes) {
      if (prefixMatches(pathname, p) && (!best || p.length > best.len)) best = { section, len: p.length };
    }
  }
  // Stage pages live under /lo-trinh/<slug>; covered by the "/lo-trinh" prefix above.
  return best?.section;
}

function allSectionHrefs(section: NavSection): string[] {
  return section.groups.flatMap((g) => g.links.map((l) => l.href));
}
