import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "مشاوره رایگان",
  description:
    "همین حالا فرم مشاوره رایگان افق را پر کن یا در واتساپ پیام بده. پاسخ سریع، مشاوره تخصصی برای تحصیل در ترکیه و انگلستان.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">✦ تماس سریع</span>
          <h1 className="sec-title">مشاوره رایگان بگیر</h1>
          <p className="sec-sub" style={{ margin: "10px auto 0" }}>
            فرم زیر را پر کن یا مستقیم در واتساپ پیام بده. سریع جواب می‌دیم.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", margin: "24px 0 36px", flexWrap: "wrap" }}>
          <a className="btn wa" href="https://wa.me/989120000000" target="_blank" rel="noopener">واتساپ 🟢</a>
          <a className="btn ghost" href="https://t.me/ofogh_study" target="_blank" rel="noopener">تلگرام ✈️</a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
