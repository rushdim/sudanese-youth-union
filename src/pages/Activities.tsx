import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import activities from "../data/activities.json";
import WovenDivider from "../components/WovenDivider";

export default function Activities() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const [filter, setFilter] = useState<string>("all");

  const categories = useMemo(() => {
    const set = new Set(activities.map((a) => (isAr ? a.category : a.categoryEn)));
    return Array.from(set);
  }, [isAr]);

  const filtered = activities.filter((a) =>
    filter === "all" ? true : (isAr ? a.category : a.categoryEn) === filter
  );

  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">{t("home.eyebrow")}</span>
        <h1>{t("activities.title")}</h1>
        <p>{t("activities.subtitle")}</p>
      </section>

      <WovenDivider />

      <section className="section container">
        <div className="filter-row">
          <button
            className={`filter-chip ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            {t("activities.filterAll")}
          </button>
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-chip ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filtered.map((a) => (
            <div className="card activity-card" key={a.id}>
              <div className="activity-media">{isAr ? a.category : a.categoryEn}</div>
              <span className="badge-tag">{isAr ? a.category : a.categoryEn}</span>
              <h3>{isAr ? a.titleAr : a.titleEn}</h3>
              <p>{isAr ? a.descAr : a.descEn}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
