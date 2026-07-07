import { useTranslation } from "react-i18next";
import WovenDivider from "../components/WovenDivider";

export default function About() {
  const { t } = useTranslation();
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">{t("home.eyebrow")}</span>
        <h1>{t("about.title")}</h1>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="about-block">
          <h2>{t("about.visionTitle")}</h2>
          <p>{t("about.visionBody")}</p>
        </div>
        <div className="about-block">
          <h2>{t("about.missionTitle")}</h2>
          <p>{t("about.missionBody")}</p>
        </div>
        <div className="about-block">
          <h2>{t("about.structureTitle")}</h2>
          <p>{t("about.structureBody")}</p>
        </div>
      </section>
    </>
  );
}
