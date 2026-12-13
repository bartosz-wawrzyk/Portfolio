export const profile = {
  name: "Bartosz Wawrzyk",
  title: "IT Specialist | SQL, Data Analytics & Data Science",
  careerStart: "2023-08-01",
  email: "bartoszwawrzyk888@gmail.com",
  github: "https://github.com/bartosz-wawrzyk",
  linkedin: null,
  location: "Kraków, Poland",
};

export const yearsOfExperience = () => {
  const start = new Date(profile.careerStart);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  if (now < new Date(now.getFullYear(), start.getMonth(), start.getDate())) years -= 1;
  return Math.max(years, 0);
};

export const yearsLabel = (n, lang) =>
  lang === "pl" ? `${n} ${n === 1 ? "rokiem" : "latami"}` : `${n} ${n === 1 ? "year" : "years"}`;

/**
 * Hero diagram. `sources` states WHERE each stage comes from (not a claim of commercial expertise).
 * Allowed: commercial | academic | personal | learning
 */
export const dataFlow = [
  { id: "sources", label: { en: "Data Sources", pl: "Źródła danych" }, sources: ["commercial"] },
  { id: "sqlpy", label: { en: "SQL & Python", pl: "SQL i Python" }, sources: ["commercial", "personal"] },
  { id: "processing", label: { en: "Data Processing", pl: "Przetwarzanie danych" }, sources: ["personal"] },
  { id: "analytics", label: { en: "Analytics & Machine Learning", pl: "Analityka i uczenie maszynowe" }, sources: ["academic"] },
  { id: "insights", label: { en: "Insights", pl: "Wnioski" }, sources: ["learning"] },
];
