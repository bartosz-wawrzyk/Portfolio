/**
 * Add a project = add an object. Fields:
 *  published  false hides it everywhere (use for planned work - never show unfinished projects)
 *  category   key of UI.projects.categories  |  source: "academic" | "personal"
 *  status     key of UI.projects.status      |  github/demo: URL or null
 *  caseStudy  optional; only the sections present are rendered, the button appears only if it exists
 */
export const projects = [
  {
    id: "thesis-object-detection",
    published: true,
    category: "ml",
    source: "academic",
    status: "completed",
    title: { en: "Master's Thesis: Object Detection", pl: "Praca magisterska: detekcja obiektów" },
    description: {
      en: "Academic project comparing deep learning algorithms for object detection (Machine Learning / Computer Vision).",
      pl: "Projekt akademicki porównujący algorytmy głębokiego uczenia do detekcji obiektów (uczenie maszynowe / widzenie komputerowe).",
    },
    tags: ["Python", "Deep Learning", "Computer Vision"],
    github: null,
    demo: null,
    caseStudy: null,
  },
  {
    id: "domator",
    published: true,
    category: "software",
    source: "personal",
    status: "active",
    title: { en: "Domator", pl: "Domator" },
    description: {
      en: "Household management application with a calculation engine for home finances. FastAPI backend, React frontend, PostgreSQL database.",
      pl: "Aplikacja do zarządzania domem z silnikiem obliczeń dla domowych finansów. Backend w FastAPI, frontend w React, baza PostgreSQL.",
    },
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "SQLModel", "Docker"],
    github: "https://github.com/bartosz-wawrzyk/Domator",
    demo: null,
    caseStudy: {
      overview: {
        en: "A modular household management application built around a calculation engine for home finances.",
        pl: "Modułowa aplikacja do zarządzania domem zbudowana wokół silnika obliczeń dla domowych finansów.",
      },
      implementation: {
        en: "Layered backend in FastAPI with PostgreSQL as the data store, JWT authentication and role-based access control. React frontend, Docker for the environment.",
        pl: "Warstwowy backend w FastAPI z bazą PostgreSQL, uwierzytelnianiem JWT i kontrolą dostępu opartą na rolach. Frontend w React, środowisko w Dockerze.",
      },
      contribution: {
        en: "I defined the features, requirements, application structure and how it works. Part of the code was written with the support of AI tools.",
        pl: "Samodzielnie zdefiniowałem funkcjonalności, wymagania, strukturę aplikacji i mechanizmy jej działania. Część kodu powstała przy wsparciu narzędzi AI.",
      },
    },
  },
  {
    id: "wedding-planner",
    published: true,
    category: "software",
    source: "personal",
    status: "active",
    title: { en: "Wedding Planner", pl: "Wedding Planner" },
    description: {
      en: "Event management application for wedding planning: guest tracking, a financial ledger and separate data for each user (multi-tenant).",
      pl: "Aplikacja do planowania wesel: obsługa gości, rejestr finansowy i rozdzielone dane poszczególnych użytkowników (multi-tenant).",
    },
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "SQLModel", "Docker"],
    github: "https://github.com/bartosz-wawrzyk/wedding-planner",
    demo: null,
    caseStudy: {
      overview: {
        en: "A full-stack application for planning events, with guest management and a financial ledger.",
        pl: "Aplikacja full-stack do planowania wydarzeń, z obsługą gości i rejestrem finansowym.",
      },
      implementation: {
        en: "Data of each tenant is separated at the query level. Amounts are stored as integer currency units to avoid floating-point rounding errors.",
        pl: "Dane każdego użytkownika są rozdzielone na poziomie zapytań. Kwoty przechowywane są jako całkowite jednostki waluty, aby uniknąć błędów zaokrągleń liczb zmiennoprzecinkowych.",
      },
      contribution: {
        en: "I defined the features, requirements, application structure and how it works. Part of the code was written with the support of AI tools.",
        pl: "Samodzielnie zdefiniowałem funkcjonalności, wymagania, strukturę aplikacji i mechanizmy jej działania. Część kodu powstała przy wsparciu narzędzi AI.",
      },
    },
  },
  
  { id: "hr-payroll-analytics", published: false, category: "analytics", source: "personal", status: "active", title: "HR & Payroll Analytics", description: "", tags: ["SQL", "Power BI", "Python"], github: null, demo: null, caseStudy: null },
  { id: "automated-data-pipeline", published: false, category: "de", source: "personal", status: "active", title: "Automated Data Pipeline", description: "", tags: ["Python", "PostgreSQL", "Docker", "ETL"], github: null, demo: null, caseStudy: null },
  { id: "predictive-analytics", published: false, category: "ml", source: "personal", status: "active", title: "Predictive Analytics", description: "", tags: ["Python", "Pandas", "Scikit-learn"], github: null, demo: null, caseStudy: null },
  { id: "analytics-engineering", published: false, category: "bi", source: "personal", status: "active", title: "Analytics Engineering Project", description: "", tags: ["SQL", "dbt", "PostgreSQL"], github: null, demo: null, caseStudy: null },
];
