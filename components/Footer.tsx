import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <h4>افق — مهاجرت تحصیلی</h4>
            <p style={{ fontSize: ".92rem", lineHeight: 1.9 }}>
              همراه مطمئن شما برای تحصیل در ترکیه و انگلستان. پذیرش رایگان
              دانشگاه‌های ترکیه، مشاوره تخصصی و پشتیبانی تا روز اعزام.
            </p>
          </div>
          <div>
            <h4>دسترسی سریع</h4>
            <Link href="/turkey">تحصیل در ترکیه</Link>
            <Link href="/uk">تحصیل در انگلستان</Link>
            <Link href="/universities">لیست دانشگاه‌ها</Link>
            <Link href="/about">درباره ما</Link>
          </div>
          <div>
            <h4>تماس</h4>
            <Link href="/contact">مشاوره رایگان</Link>
            <a href="https://wa.me/989120000000" target="_blank" rel="noopener">
              واتساپ
            </a>
            <a href="https://t.me/ofogh_study" target="_blank" rel="noopener">
              تلگرام
            </a>
          </div>
        </div>
        <div className="copy">
          © {new Date().getFullYear()} افق · تمام حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
