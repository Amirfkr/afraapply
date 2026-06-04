"use client";

import { useState, useMemo } from "react";
import type { University, Program } from "@/data/universities";
import styles from "./uni.module.css";

export default function ProgramList({ uni }: { uni: University }) {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("");
  const [faculty, setFaculty] = useState("");
  const [lang, setLang] = useState("");

  // unique levels / faculties / languages present in THIS university
  const levels = useMemo(
    () => [...new Set(uni.programs.map((p) => p.level))],
    [uni]
  );
  const faculties = useMemo(
    () => [...new Set(uni.programs.map((p) => p.facultyFa))],
    [uni]
  );
  const langs = useMemo(
    () => [...new Set(uni.programs.map((p) => p.langFa))],
    [uni]
  );

  const filtered = useMemo(() => {
    return uni.programs.filter((p) => {
      if (level && p.level !== level) return false;
      if (faculty && p.facultyFa !== faculty) return false;
      if (lang && p.langFa !== lang) return false;
      if (q) {
        const s = q.toLowerCase().trim();
        if (
          !p.nameFa.toLowerCase().includes(s) &&
          !p.nameEn.toLowerCase().includes(s)
        )
          return false;
      }
      return true;
    });
  }, [uni, q, level, faculty, lang]);

  // group by faculty preserving order
  const groups = useMemo(() => {
    const g: Record<string, Program[]> = {};
    filtered.forEach((p) => {
      (g[p.facultyFa] = g[p.facultyFa] || []).push(p);
    });
    return g;
  }, [filtered]);

  const fmt = (n: number) => (n > 0 ? "$" + n.toLocaleString("en-US") : "—");

  return (
    <>
      <div className={styles.filters}>
        <input
          className={styles.search}
          placeholder="🔍 جستجوی رشته…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className={styles.frow}>
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">همه مقاطع</option>
            {levels.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <select value={faculty} onChange={(e) => setFaculty(e.target.value)}>
            <option value="">همه دانشکده‌ها</option>
            {faculties.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="">همه زبان‌ها</option>
            {langs.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
        <div className={styles.count}>
          <b>{filtered.length}</b> رشته
        </div>
      </div>

      <div className={styles.progs}>
        {Object.keys(groups).length === 0 && (
          <p className="note center" style={{ padding: 40 }}>
            رشته‌ای با این فیلترها پیدا نشد.
          </p>
        )}
        {Object.entries(groups).map(([fac, items]) => (
          <div key={fac} className={styles.facGroup}>
            <div className={styles.facHead}>
              {fac} <span>{items.length}</span>
            </div>
            {items.map((p, i) => (
              <div key={i} className={styles.row}>
                <div className={styles.rowMain}>
                  <h4>{p.nameFa}</h4>
                  <div className={styles.rowEn} dir="ltr">{p.nameEn}</div>
                  <div className={styles.tags}>
                    <span>🎓 {p.level}</span>
                    <span>🗣️ {p.langFa}</span>
                    {p.duration ? <span>⏳ {p.duration} سال</span> : null}
                  </div>
                </div>
                <div className={styles.fee}>
                  <b>{fmt(p.fee)}</b>
                  <small>شهریه/سال</small>
                  {p.discount > 0 && (
                    <span className={styles.disc}>با تخفیف: {fmt(p.discount)}</span>
                  )}
                </div>
                <a className="btn primary" href="/contact">درخواست</a>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
