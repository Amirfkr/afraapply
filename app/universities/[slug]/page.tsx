import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getUniversity,
  getAllUniversitySlugs,
} from "@/data/universities";
import ProgramList from "./ProgramList";
import styles from "./uni.module.css";

// Pre-render every university page at build time (static + fast + SEO)
export function generateStaticParams() {
  return getAllUniversitySlugs().map((slug) => ({ slug }));
}

// Per-page metadata (title, description, OG) — crucial for SEO/AEO
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const u = getUniversity(params.slug);
  if (!u) return { title: "دانشگاه یافت نشد" };
  const fees = u.programs.filter((p) => p.fee > 0).map((p) => p.fee);
  const minFee = fees.length ? Math.min(...fees) : 0;
  const desc = `${u.nameFa} (${u.nameEn}) در ${u.cityFa}، ترکیه — ${u.programs.length} رشته در همه مقاطع، شهریه از $${minFee.toLocaleString(
    "en-US"
  )}. پذیرش رایگان با افق.`;
  return {
    title: `${u.nameFa} — رشته‌ها و شهریه‌ها`,
    description: desc,
    openGraph: {
      title: `${u.nameFa} | افق`,
      description: desc,
      type: "website",
    },
    alternates: { canonical: `/universities/${u.id}` },
  };
}

export default function UniversityPage({
  params,
}: {
  params: { slug: string };
}) {
  const u = getUniversity(params.slug);
  if (!u) notFound();

  const fees = u.programs.filter((p) => p.fee > 0).map((p) => p.fee);
  const minFee = fees.length ? Math.min(...fees) : 0;
  const faculties = new Set(u.programs.map((p) => p.facultyFa)).size;

  // JSON-LD structured data for Google & AI engines
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: u.nameEn,
    alternateName: u.nameFa,
    address: {
      "@type": "PostalAddress",
      addressLocality: u.cityEn,
      addressCountry: "TR",
    },
    foundingDate: String(u.founded),
    hasCourse: u.programs.slice(0, 80).map((p) => ({
      "@type": "Course",
      name: p.nameEn,
      inLanguage: p.langEn,
      ...(p.fee > 0
        ? {
            offers: {
              "@type": "Offer",
              price: p.fee,
              priceCurrency: "USD",
            },
          }
        : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOv} />
        <div className="wrap">
          <div className={styles.heroIn}>
            <span className={styles.city}>📍 {u.cityFa}، ترکیه</span>
            <h1>{u.nameFa}</h1>
            <div className={styles.heroEn} dir="ltr">{u.nameEn}</div>
            <p>
              یکی از دانشگاه‌های معتبر استانبول با {u.programs.length} رشته در همه‌ی
              مقاطع تحصیلی. پذیرش با افق کاملاً رایگان است.
            </p>
            <div className={styles.heroCta}>
              <a className="btn wa" href="https://wa.me/989120000000" target="_blank" rel="noopener">
                مشاوره واتساپ 🟢
              </a>
              <Link href="/contact" className="btn orange">مشاوره رایگان ←</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        {/* STATS */}
        <div className={styles.statBar}>
          <div><b>{u.programs.length}</b><span>رشته</span></div>
          <div><b>{faculties}</b><span>دانشکده</span></div>
          <div><b>${minFee.toLocaleString("en-US")}</b><span>شهریه از</span></div>
          <div><b>{u.founded}</b><span>سال تأسیس</span></div>
        </div>

        {/* WHY */}
        <div className={styles.why}>
          <div><i>🎓</i><div><b>{u.programs.length}+ رشته</b><span>در همه مقاطع</span></div></div>
          <div><i>💰</i><div><b>پذیرش رایگان</b><span>بدون هزینه پنهان</span></div></div>
          <div><i>🌍</i><div><b>تدریس انگلیسی</b><span>برای رشته‌های منتخب</span></div></div>
          <div><i>📞</i><div><b>پشتیبانی کامل</b><span>تا روز اعزام</span></div></div>
        </div>

        {/* PROGRAMS */}
        <div className="center" style={{ margin: "44px 0 18px" }}>
          <span className="eyebrow">✦ رشته‌ها و شهریه‌ها</span>
          <h2 className="sec-title">همه‌ی رشته‌های {u.nameFa}</h2>
        </div>

        <ProgramList uni={u} />

        {/* CONTACT */}
        <div className={styles.contact}>
          <h3>سوالی درباره‌ی این دانشگاه داری؟</h3>
          <p>همین حالا با مشاوران افق تماس بگیر — پاسخ سریع، مشاوره رایگان.</p>
          <div className={styles.heroCta} style={{ justifyContent: "center" }}>
            <a className="btn wa" href="https://wa.me/989120000000" target="_blank" rel="noopener">پیام در واتساپ 🟢</a>
            <Link href="/contact" className="btn orange">ثبت درخواست رایگان</Link>
          </div>
        </div>
      </div>
    </>
  );
}
