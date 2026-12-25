import { getCloudflareContext } from "@opennextjs/cloudflare";
import { hmacToken, migrateLegacy, normalizeEmail, removeSubscriber, safeEqual } from "../_lib/subscribers";

const HTML = { "Content-Type": "text/html;charset=UTF-8", "Cache-Control": "no-store" };

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function verify(url: URL): Promise<{ email: string; token: string } | Response> {
  const email = normalizeEmail(url.searchParams.get("email") ?? "");
  const token = url.searchParams.get("token") ?? "";
  if (!email || !token) {
    return new Response("Link hủy đăng ký không hợp lệ.", { status: 400 });
  }
  const { env } = await getCloudflareContext({ async: true });
  const expected = await hmacToken(email, env.VB_ALERT_SECRET);
  if (!safeEqual(token, expected)) {
    return new Response("Token không hợp lệ.", { status: 403 });
  }
  return { email, token };
}

// GET only shows a confirmation form. Mail scanners and link prefetchers
// follow GET links automatically, so GET must never change data.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const v = await verify(url);
  if (v instanceof Response) return v;

  const action = `/api/unsubscribe?email=${encodeURIComponent(v.email)}&token=${encodeURIComponent(v.token)}`;
  return new Response(
    `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Hủy đăng ký</title></head><body style="font-family:sans-serif;text-align:center;padding:60px 20px;"><h2>Hủy đăng ký email Visa Bulletin?</h2><p>${escapeHtml(v.email)}</p><form method="POST" action="${escapeHtml(action)}"><button type="submit" style="padding:10px 24px;font-size:16px;cursor:pointer;">Xác nhận hủy đăng ký</button></form><p><a href="https://eb3viet.com/visa-bulletin">← Về Visa Bulletin</a></p></body></html>`,
    { headers: HTML },
  );
}

// POST performs the unsubscribe: used by the confirmation form and by mail
// clients' RFC 8058 one-click (List-Unsubscribe-Post) requests.
export async function POST(request: Request) {
  const v = await verify(new URL(request.url));
  if (v instanceof Response) return v;

  const { env } = await getCloudflareContext({ async: true });
  await migrateLegacy(env.EMAIL_SUBSCRIBERS);
  await removeSubscriber(env.EMAIL_SUBSCRIBERS, v.email);

  return new Response(
    `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Đã hủy đăng ký</title></head><body style="font-family:sans-serif;text-align:center;padding:60px 20px;"><h2>Đã hủy đăng ký thành công.</h2><p>Bạn sẽ không còn nhận email thông báo Visa Bulletin nữa.</p><p><a href="https://eb3viet.com/visa-bulletin">← Về Visa Bulletin</a></p></body></html>`,
    { headers: HTML },
  );
}
