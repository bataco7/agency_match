import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const myFont = localFont({
  src: "../public/fonts/AFSSerifGothic04trialE.ttf",
  variable: "--font-myfont",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agency-match.lolipop-now.app"),

  title: "アイドル事務所適性診断",
  description: "私に一番合ってるアイドル事務所ってどこ！？",

  robots: {
    index: false,
    follow: false,
  },

  openGraph: {
    title: "アイドル事務所適性診断",
    description: "私に一番合ってるアイドル事務所ってどこ！？",
    images: ["/ogp.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "アイドル事務所適性診断",
    description: "私に一番合ってるアイドル事務所ってどこ！？",
    images: ["/ogp.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${myFont.variable} h-full antialiased`}
    >
      {/* ページ側からテーマを付け替えるための id */}
      <body id="page-body" className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

