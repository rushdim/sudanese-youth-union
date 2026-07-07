import { useTranslation } from "react-i18next";
import departments from "../data/departments.json";
import SealIcon from "../components/SealIcon";
import WovenDivider from "../components/WovenDivider";

export default function Departments() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">{t("home.eyebrow")}</span>
        <h1>{t("departments.title")}</h1>
        <p>{t("departments.subtitle")}</p>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="grid-3">
          {departments.map((d) => (
            <div className="card dept-card" key={d.id}>
              <div className="dept-card-top">
                <SealIcon icon={d.icon} />
                <h3>{isAr ? d.nameAr : d.nameEn}</h3>
              </div>
              <p>{isAr ? d.descAr : d.descEn}</p>
              <div className="dept-people">
                <div className="dept-person">
                  <b>{t("departments.head")}</b>
                  <span>{d.head || t("departments.tbd")}</span>
                </div>
                <div className="dept-person">
                  <b>{t("departments.deputy")}</b>
                  <span>{d.deputy || t("departments.tbd")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
