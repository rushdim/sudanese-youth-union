import { useState } from "react";
import { useTranslation } from "react-i18next";
import clusters from "../data/clusters.json";
import departments from "../data/departments.json";
import WovenDivider from "../components/WovenDivider";

export default function Offices() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const [selected, setSelected] = useState(clusters[0].id);
  const cluster = clusters.find((c) => c.id === selected) ?? clusters[0];

  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">{t("home.eyebrow")}</span>
        <h1>{t("offices.title")}</h1>
        <p>{t("offices.subtitle")}</p>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="cluster-select">
          <label htmlFor="cluster" style={{ display: "none" }}>{t("offices.selectCluster")}</label>
          <select id="cluster" value={selected} onChange={(e) => setSelected(e.target.value)}>
            {clusters.map((c) => (
              <option key={c.id} value={c.id}>
                {isAr ? c.nameAr : c.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="cluster-panel">
          <h3>{isAr ? cluster.nameAr : cluster.nameEn}</h3>
          <p>
            <b>{t("offices.coordinator")}:</b> {cluster.coordinator || t("departments.tbd")}
          </p>
          <p style={{ marginTop: 10 }}>{t("offices.sameStructure")}</p>
          <ul className="cluster-secretariat-list">
            {departments.map((d) => (
              <li key={d.id}>{isAr ? d.nameAr : d.nameEn}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
