import { useState } from "react";
import { useTranslation } from "react-i18next";
import WovenDivider from "../components/WovenDivider";

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");
}

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...form }),
      });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">{t("home.eyebrow")}</span>
        <h1>{t("contact.title")}</h1>
        <p>{t("contact.subtitle")}</p>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="contact-grid">
          <form
            className="contact-form card"
            name="contact"
            data-netlify="true"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <label htmlFor="name">{t("contact.name")}</label>
            <input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <label htmlFor="email">{t("contact.email")}</label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <label htmlFor="message">{t("contact.message")}</label>
            <textarea
              id="message"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "…" : t("contact.send")}
            </button>
            {status === "sent" && <p style={{ color: "var(--color-green)" }}>✓</p>}
            {status === "error" && <p style={{ color: "var(--color-clay)" }}>!</p>}
          </form>

          <div className="card">
            <h3 style={{ color: "var(--color-green)", marginBottom: 14 }}>{t("contact.social")}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="#" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
            <p style={{ marginTop: 18 }}>{t("footer.location")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
