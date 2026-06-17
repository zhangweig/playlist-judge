import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "歌单判官 | Playlist Roast",
  description:
    "把你的歌单丢进来，让 AI 闻一闻它到底什么味儿。辛辣幽默的歌单诊断工具。",
  applicationName: "歌单判官",
  appleWebApp: {
    capable: true,
    title: "歌单判官",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0B0B0C",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-void text-text-primary min-h-dvh">{children}</body>
    </html>
  );
}
