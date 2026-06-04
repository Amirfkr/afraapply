import Link from "next/link";
import { getAllUniversities } from "@/data/universities";
import styles from "./home.module.css";

export default function HomePage() {
  const unis = getAllUniversities();
  const totalPrograms = unis.reduce((s, u) => s + u.programs.length, 0);

  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className="wrap">
          <div className={styles.heroCard}>
            <span className="eyebrow">✦ پذیرش دانشگاه‌های ترکیه ۱۰۰٪ رایگان</span>
            <h1 className={styles.h1}>
              رویای تحصیل در ترکیه و انگلستان را واقعی کن
            </h1>
            <p className={styles.lead}>
              بیش از ۲۵۰۰ دانشجو تا امروز با افق مسیر زندگی‌شان را تغییر دادند.
              پذیرش دانشگاه‌های ترکیه کاملاً رایگان، مشاور اختصاصی تا روز اعزام.
            </p>
            <div className={styles.stats}>
              <div><b>۲۵۰۰+</b><span>دانشجوی موفق</span></div>
              <div><b>{unis.length}</b><span>دانشگاه</span></div>
              <div><b>{totalPrograms}+</b><span>رشته</span></div>
              <div><b>رایگان</b><span>مشاوره و پذیرش</span></div>
            </div>
            <div className={styles.ctas}>
              <Link href="/contact" className="btn primary">شروع رایگان ←</Link>
              <Link href="/universities" className="btn ghost">دانشگاه‌ها</Link>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section">
        <div className="wrap center">
          <span className="eyebrow">✦ مقصدها</span>
          <h2 className="sec-title">کجا می‌خوای ادامه بدی؟</h2>
        </div>
        <div className="wrap">
          <div className={styles.destGrid}>
            <Link href="/turkey" className={`${styles.dest} ${styles.tr}`}>
              <span className={styles.destBadge}>پذیرش رایگان 🎁</span>
              <span className={styles.destFlag}>🇹🇷</span>
              <h3>تحصیل در ترکیه</h3>
              <p>نزدیک‌ترین مقصد با هزینه مناسب، دانشگاه‌های معتبر و پذیرش رایگان.</p>
              <span className={styles.destLink}>مشاهده دانشگاه‌ها ←</span>
            </Link>
            <Link href="/uk" className={`${styles.dest} ${styles.uk}`}>
              <span className={styles.destFlag}>🇬🇧</span>
              <h3>تحصیل در انگلستان</h3>
              <p>برترین دانشگاه‌های دنیا، مدرک جهانی و حق کار در حین تحصیل.</p>
              <span className={styles.destLink}>اطلاعات بیشتر ←</span>
            </Link>
          </div>
        </div>
      </section>

      {/* UNIVERSITIES PREVIEW */}
      <section className="section tight">
        <div className="wrap center">
          <span className="eyebrow">✦ دانشگاه‌ها</span>
          <h2 className="sec-title">دانشگاه‌های منتخب ترکیه</h2>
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

      {/* CTA */}
      <section className="section">
        <div className="wrap">
          <div className={styles.ctaBox}>
            <h2>هنوز مطمئن نیستی کدوم دانشگاه؟</h2>
            <p>مشاوران افق رایگان کمکت می‌کنن بهترین انتخاب رو پیدا کنی.</p>
            <div className={styles.ctas} style={{ justifyContent: "center" }}>
              <a className="btn wa" href="https://wa.me/989120000000" target="_blank" rel="noopener">مشاوره واتساپ 🟢</a>
              <Link href="/contact" className="btn orange">ثبت درخواست رایگان</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
