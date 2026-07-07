import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h4>{t("home.titleLine1")} {t("home.titleLine2")}</h4>
          <p>{t("home.subtitle")}</p>
        </div>
        <div>
          <h4>{t("nav.departments")}</h4>
          <nav>
            <Link to="/departments">{t("nav.departments")}</Link>
            <Link to="/offices">{t("nav.offices")}</Link>
            <Link to="/activities">{t("nav.activities")}</Link>
            <Link to="/opportunities">{t("nav.opportunities")}</Link>
          </nav>
        </div>
        <div>
          <h4>{t("contact.social")}</h4>
          <nav>
            <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="#" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <Link to="/contact">{t("nav.contact")}</Link>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{t("footer.location")}</span>
        <span>© {new Date().getFullYear()} — {t("footer.rights")}</span>
      </div>
    </footer>
  );
}
