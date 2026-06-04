import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "تحصیل در انگلستان",
  description:
    "تحصیل در انگلستان با افق — برترین دانشگاه‌های دنیا، مدرک جهانی و حق کار در حین تحصیل. مشاوره تخصصی رایگان.",
  alternates: { canonical: "/uk" },
};

export default function UKPage() {
  return (
    <section className="section">
      <div className="wrap">
        <span className="eyebrow">🇬🇧 انگلستان</span>
        <h1 className="sec-title">تحصیل در انگلستان</h1>
        <p className="sec-sub">
          برترین دانشگاه‌های دنیا، مدرک جهانی و حق کار در حین تحصیل. به‌زودی
          لیست کامل دانشگاه‌های انگلستان اینجا اضافه می‌شود.
        </p>
        <div style={{ marginTop: 28 }}>
          <Link href="/contact" className="btn orange">مشاوره رایگان انگلستان ←</Link>
        </div>
      </div>
    </section>
  );
}
