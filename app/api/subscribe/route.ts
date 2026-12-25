import { getCloudflareContext } from "@opennextjs/cloudflare";
import {
  EMAIL_RE,
  MAX_EMAIL_LEN,
  addSubscriber,
  isSubscribed,
  migrateLegacy,
  normalizeEmail,
  rateLimited,
} from "../_lib/subscribers";

const MAX_SIGNUPS_PER_IP_PER_HOUR = 5;

export async function POST(request: Request) {
  let email: string;
  let honeypot = "";
  try {
    const body = (await request.json()) as { email?: unknown; website?: unknown };
    email = typeof body.email === "string" ? normalizeEmail(body.email) : "";
    honeypot = typeof body.website === "string" ? body.website : "";
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Hidden field real users never fill; pretend success to bots.
  if (honeypot) return Response.json({ ok: true });

  if (!email || email.length > MAX_EMAIL_LEN || !EMAIL_RE.test(email)) {
    return Response.json({ error: "Email không hợp lệ" }, { status: 400 });
  }

  const { env } = await getCloudflareContext({ async: true });
  const kv = env.EMAIL_SUBSCRIBERS;

  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (await rateLimited(kv, ip, MAX_SIGNUPS_PER_IP_PER_HOUR)) {
    return Response.json({ error: "Quá nhiều yêu cầu. Vui lòng thử lại sau." }, { status: 429 });
  }

  await migrateLegacy(kv);

  if (await isSubscribed(kv, email)) {
    return Response.json({ ok: true, alreadySubscribed: true });
  }

  await addSubscriber(kv, email);
  return Response.json({ ok: true });
}
