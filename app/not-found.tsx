import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-4xl font-bold text-text">404</p>
      <p className="text-lg font-semibold text-text">Không tìm thấy trang bạn yêu cầu.</p>
      <p className="text-text-muted">Trang có thể đã được chuyển hoặc đường dẫn không đúng.</p>
      <Link href="/" className="rounded-btn bg-primary px-4 py-2 text-sm font-semibold text-white">
        Về trang chủ
      </Link>
    </div>
  );
}
