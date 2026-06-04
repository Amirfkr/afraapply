"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    country: "tr",
    note: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // فردا اینجا را به واتساپ یا ایمیل وصل می‌کنیم
    const msg = `سلام، درخواست مشاوره:%0aنام: ${form.name}%0aتلفن: ${form.phone}%0aمقصد: ${form.country === "tr" ? "ترکیه" : "انگلستان"}%0aتوضیح: ${form.note}`;
    window.open(`https://wa.me/989120000000?text=${msg}`, "_blank");
    setSent(true);
  };

  const box: React.CSSProperties = {
    maxWidth: 540,
    margin: "0 auto",
    background: "#fff",
    border: "1px solid var(--line)",
    borderRadius: 24,
    padding: 32,
    boxShadow: "var(--shadow-sm)",
  };
  const field: React.CSSProperties = {
    width: "100%",
    padding: "13px 16px",
    border: "1.5px solid var(--line)",
    borderRadius: 12,
    fontFamily: "inherit",
    fontSize: "1rem",
    marginBottom: 14,
  };

  if (sent)
    return (
      <div style={{ ...box, textAlign: "center" }}>
        <div style={{ fontSize: "2.4rem", marginBottom: 10 }}>✅</div>
        <h3 style={{ marginBottom: 8 }}>درخواستت ثبت شد!</h3>
        <p className="note">به‌زودی باهات تماس می‌گیریم. اگر واتساپ باز نشد، مستقیم پیام بده.</p>
      </div>
    );

  return (
    <form style={box} onSubmit={submit}>
      <input
        style={field}
        placeholder="نام و نام خانوادگی"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        style={field}
        placeholder="شماره تماس"
        required
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <select
        style={field}
        value={form.country}
        onChange={(e) => setForm({ ...form, country: e.target.value })}
      >
        <option value="tr">🇹🇷 ترکیه</option>
        <option value="uk">🇬🇧 انگلستان</option>
      </select>
      <textarea
        style={{ ...field, minHeight: 90, resize: "vertical" }}
        placeholder="رشته یا توضیح کوتاه (اختیاری)"
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
      />
      <button type="submit" className="btn primary" style={{ width: "100%" }}>
        ارسال درخواست مشاوره
      </button>
    </form>
  );
}
