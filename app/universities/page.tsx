import type { Metadata } from "next";
import Link from "next/link";
import { getAllUniversities } from "@/data/universities";
import styles from "../home.module.css";

export const metadata: Metadata = {
  title: "لیست دانشگاه‌های ترکیه",
  description:
    "لیست کامل دانشگاه‌های طرف قرارداد افق در ترکیه با تعداد رشته‌ها، دانشکده‌ها و شهریه. پذیرش رایگان.",
  alternates: { canonical: "/universities" },
};

export default function UniversitiesPage() {
  const unis = getAllUniversities();
  return (
    <section className="section">
      <div className="wrap center">
        <span className="eyebrow">✦ دانشگاه‌ها</span>
        <h1 className="sec-title">دانشگاه‌های ترکیه</h1>
        <p className="sec-sub" style={{ margin: "10px auto 0" }}>
          روی هر دانشگاه بزن تا همه‌ی رشته‌ها، شهریه‌ها و جزئیات را ببینی.
        </p>
      </div>
      <div className="wrap">
        <div className={styles.uniGrid}>
          {unis.map((u) => {
            const fees = u.programs.filter((p) => p.fee > 0).map((p) => p.fee);
            const minFee = fees.length ? Math.min(...fees) : 0;
            const facs = new Set(u.programs.map((p) => p.facultyFa)).size;
            return (
              <Link key={u.id} href={`/universities/${u.id}`} className={styles.uniCard}>
                <div className={styles.uniTop}>
                  <span className={styles.uniLogo}>
                    {u.nameEn.replace(/University|Istanbul|\(.*\)/g, "").trim().slice(0, 2).toUpperCase()}
                  </span>
                  <span className={styles.uniFree}>رایگان</span>
                </div>
                <h3>{u.nameFa}</h3>
                <div className={styles.uniEn} dir="ltr">{u.nameEn}</div>
                <div className={styles.uniStats}>
                  <span>📚 {u.programs.length} رشته</span>
                  <span>🏛️ {facs} دانشکده</span>
                </div>
                <div className={styles.uniFoot}>
                  <span className={styles.uniFee}>از ${minFee.toLocaleString("en-US")}<small>/سال</small></span>
                  <span className={styles.uniGo}>مشاهده ←</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
