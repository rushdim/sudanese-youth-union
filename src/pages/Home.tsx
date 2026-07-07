import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import departments from "../data/departments.json";
import clusters from "../data/clusters.json";
import activities from "../data/activities.json";
import SealIcon from "../components/SealIcon";
import WovenDivider from "../components/WovenDivider";

export default function Home() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  return (
    <>
      <section className="hero container">
        <div className="hero-inner">
          <div>
            <span className="eyebrow">{t("home.eyebrow")}</span>
            <h1 className="hero-title">
              {t("home.titleLine1")} <span className="accent">{t("home.titleLine2")}</span>
            </h1>
            <p>{t("home.subtitle")}</p>
            <div className="hero-actions">
              <Link to="/departments" className="btn btn-primary">{t("home.ctaDepartments")}</Link>
              <Link to="/contact" className="btn btn-secondary">{t("home.ctaContact")}</Link>
            </div>
          </div>
          <div className="hero-badges">
            <div className="hero-badge-card">
              <span className="hero-badge-num">{departments.length}</span>
              <span className="hero-badge-label">{t("home.statDepartments")}</span>
            </div>
            <div className="hero-badge-card">
              <span className="hero-badge-num">{clusters.length}</span>
              <span className="hero-badge-label">{t("home.statClusters")}</span>
            </div>
            <div className="hero-badge-card">
              <span className="hero-badge-num">{activities.length}</span>
              <span className="hero-badge-label">{t("home.statActivities")}</span>
            </div>
          </div>
        </div>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">{t("home.missionTitle")}</span>
          <h2>{t("home.missionTitle")}</h2>
          <p>{t("home.missionBody")}</p>
        </div>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="section-head">
          <h2>{t("home.previewDepartments")}</h2>
        </div>
        <div className="grid-3">
          {departments.slice(0, 6).map((d) => (
            <div className="card dept-card" key={d.id}>
              <div className="dept-card-top">
                <SealIcon icon={d.icon} />
                <h3>{isAr ? d.nameAr : d.nameEn}</h3>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 30 }}>
          <Link to="/departments" className="btn btn-secondary">{t("home.viewAll")}</Link>
        </div>
      </section>
    </>
  );
}
