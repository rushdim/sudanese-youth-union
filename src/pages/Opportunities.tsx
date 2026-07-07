import { useTranslation } from "react-i18next";
import opportunities from "../data/opportunities.json";
import WovenDivider from "../components/WovenDivider";

export default function Opportunities() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">{t("home.eyebrow")}</span>
        <h1>{t("opportunities.title")}</h1>
        <p>{t("opportunities.subtitle")}</p>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="grid-2">
          {opportunities.map((o) => (
            <div className="card opp-card" key={o.id}>
              <span className="badge-tag">{isAr ? o.typeAr : o.typeEn}</span>
              <h3>{isAr ? o.titleAr : o.titleEn}</h3>
              <p>{isAr ? o.descAr : o.descEn}</p>
            </div>
          ))}
        </div>
        <p className="opp-note">{t("opportunities.note")}</p>
      </section>
    </>
  );
}
