/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/Van_Hoa_My_Danh_Cho_Huy",
        destination: "/van-hoa-my",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;

// Only run in local dev — calling this during `next build` (NODE_ENV=production)
// causes miniflare to scan wrangler.jsonc's assets directory (set to "."),
// hitting the 112 MiB webpack cache file and crashing the CI build.
if (process.env.NODE_ENV !== "production") {
  const { initOpenNextCloudflareForDev } = require("@opennextjs/cloudflare");
  initOpenNextCloudflareForDev();
}
