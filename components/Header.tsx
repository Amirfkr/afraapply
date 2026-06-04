import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="افق">
          <span>افق</span>
          <span className="o" />
        </Link>
        <nav className="nav">
          <Link href="/turkey">ترکیه</Link>
          <Link href="/uk">انگلستان</Link>
          <Link href="/universities">دانشگاه‌ها</Link>
          <Link href="/about">درباره ما</Link>
          <Link href="/contact" className="btn orange nav-cta">
            مشاوره رایگان
          </Link>
        </nav>
      </div>
    </header>
  );
}
