import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const toggleLang = () => {
    const next = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    setOpen(false);
  };

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/departments", label: t("nav.departments") },
    { to: "/offices", label: t("nav.offices") },
    { to: "/activities", label: t("nav.activities") },
    { to: "/opportunities", label: t("nav.opportunities") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><span>ش</span></span>
          <span className="brand-text">
            {t("home.titleLine1")} {t("home.titleLine2")}
            <small>{t("footer.location")}</small>
          </span>
        </NavLink>

        <nav className="main-nav">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button className="lang-switch" onClick={toggleLang}>
            {i18n.language === "ar" ? "EN" : "عربي"}
          </button>
          <button
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${open ? "open" : ""}`}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
