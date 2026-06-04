import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE = "https://www.afraapply.com"; // ← فردا با دامنه‌ی واقعی عوض می‌کنیم

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "افق | مهاجرت تحصیلی به ترکیه و انگلستان",
    template: "%s | افق",
  },
  description:
    "افق، همراه مطمئن شما برای تحصیل در ترکیه و انگلستان. پذیرش رایگان دانشگاه‌های ترکیه، مشاوره تخصصی و پشتیبانی تا روز اعزام.",
  keywords: [
    "تحصیل در ترکیه",
    "پذیرش دانشگاه ترکیه",
    "تحصیل در انگلستان",
    "مهاجرت تحصیلی",
    "دانشگاه آیدین استانبول",
    "شهریه دانشگاه‌های ترکیه",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "افق",
    title: "افق | مهاجرت تحصیلی به ترکیه و انگلستان",
    description:
      "پذیرش رایگان دانشگاه‌های ترکیه، مشاوره تخصصی و پشتیبانی تا روز اعزام.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
