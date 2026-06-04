import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "درباره افق",
  description:
    "افق، همراه مطمئن شما برای مهاجرت تحصیلی به ترکیه و انگلستان. بیش از ۲۵۰۰ دانشجوی موفق، مشاوره تخصصی و پشتیبانی تا روز اعزام.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="wrap">
        <span className="eyebrow">✦ درباره ما</span>
        <h1 className="sec-title">افق، همراه مطمئن مسیر تحصیلت</h1>
        <p className="sec-sub" style={{ maxWidth: 720 }}>
          ما در افق با بیش از ۲۵۰۰ دانشجوی موفق، تخصص‌مان کمک به دانشجویان ایرانی
          برای ورود به بهترین دانشگاه‌های ترکیه و انگلستان است. پذیرش دانشگاه‌های
          ترکیه کاملاً رایگان است و یک مشاور اختصاصی تا روز اعزام کنار شماست.
        </p>
      </div>
    </section>
  );
}
