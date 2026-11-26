import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAuthUser } from "@/lib/auth";
import { CartProvider } from "@/hooks/useCart";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SAMURAI Store",
  description:
    "最新のトレンドとテクノロジーを取り入れたアイテムをお届けします。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          {/* 認証情報を取得するHeader */}
          <Suspense fallback={<div>ヘッダー読み込み中...</div>}>
            <HeaderWithAuth />
          </Suspense>

          {/* ページ本体 */}
          <Suspense
            fallback={
              <div className="text-center py-10">ページ読み込み中...</div>
            }
          >
            {children}
          </Suspense>

          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

async function HeaderWithAuth() {
  const user = await getAuthUser();

  return <Header user={user} />;
}
