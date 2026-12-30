import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

// Be Vietnam Pro ships as static weights only (no variable font axis),
// so explicit weights must be listed. 400/500/600/700 cover body copy,
// emphasis, subheadings, and headings used across the site.
const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eb3viet.com"),
  title: "EB3 Vietnam",
  description: "EB-3 visa guidance and resources for Vietnamese workers.",
  alternates: { canonical: "./" },
};

// viewport-fit=cover lets env(safe-area-inset-bottom) return the real iPhone
// home-indicator inset (~34px). Without it the inset is 0 and bottom-nav
// buttons land inside the swipe-to-home zone where iOS intercepts all touches.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="font-sans bg-bg text-text text-base leading-relaxed antialiased">{children}</body>
    </html>
  );
}
