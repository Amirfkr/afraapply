import type { Metadata } from "next";
import Link from "next/link";
import { getAllUniversities } from "@/data/universities";
import styles from "../home.module.css";

export const metadata: Metadata = {
  title: "تحصیل در ترکیه — پذیرش رایگان دانشگاه‌ها",
  description:
    "تحصیل در ترکیه با پذیرش کاملاً رایگان دانشگاه‌ها از طریق افق. دانشگاه‌های معتبر استانبول، شهریه مناسب، مشاوره تخصصی.",
  alternates: { canonical: "/turkey" },
};

export default function TurkeyPage() {
  const unis = getAllUniversities();
  return (
    <>
      <section className="section">
        <div className="wrap">
          <span className="eyebrow">🇹🇷 ترکیه</span>
          <h1 className="sec-title">تحصیل در ترکیه</h1>
          <p className="sec-sub">
            نزدیک‌ترین مقصد تحصیلی با هزینه‌ی مناسب، دانشگاه‌های معتبر و
            مهم‌تر از همه: پذیرش کاملاً رایگان با افق. روی هر دانشگاه بزن تا
            رشته‌ها و شهریه‌ها را ببینی.
          </p>
        </div>
        <div className="wrap">
          <div className={styles.uniGrid} style={{ marginTop: 30 }}>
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
    </>
  );
}
