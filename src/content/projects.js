/**
 * Add a project = add an object.
 *
 * published: controls project visibility
 * category: key of UI.projects.categories
 * source: "academic" | "personal"
 * status: key of UI.projects.status
 * github/demo: URL or null
 * caseStudy: optional extended project description
 */
export const projects = [
  {
    id: "thesis-object-detection",
    published: true,
    category: "ml",
    source: "academic",
    status: "completed",
    title: {
      en: "Master's Thesis: Object Detection",
      pl: "Praca magisterska: detekcja obiektów",
    },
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
    id: "hr-payroll-analytics",
    published: true,
    category: "analytics",
    source: "personal",
    status: "active",
    title: {
      en: "HR & Payroll Analytics Platform",
      pl: "HR & Payroll Analytics Platform",
    },
    description: {
      en: "End-to-end analytics platform based on synthetic HR and payroll data. Currently completed 2 of 8 stages, including a reproducible Python data generator producing 12 source files, approximately one million attendance records, 15 business scenarios and 14 controlled data defect types. SQL Server data warehouse, ETL, statistical analysis and Power BI dashboards are planned.",
      pl: "Platforma analityczna end-to-end wykorzystująca syntetyczne dane kadrowo-płacowe. Ukończono 2 z 8 etapów, w tym powtarzalny generator danych w Pythonie, tworzący 12 plików źródłowych, około miliona rekordów ewidencji czasu pracy, 15 scenariuszy biznesowych i 14 rodzajów kontrolowanych defektów danych. Hurtownia SQL Server, ETL, analiza statystyczna i raporty Power BI są planowane.",
    },
    tags: [
      "Python",
      "pandas",
      "NumPy",
      "PyYAML",
      "pytest",
      "Ruff",
    ],
    github: "https://github.com/bartosz-wawrzyk/hr-payroll-analytics",
    demo: null,
    caseStudy: {
      overview: {
        en: "An end-to-end data analytics project for a fictional Polish company with approximately 1,000 employees, 5 locations, 12–13 departments and 40 positions. The project aims to create a trusted source of information about employment costs, employee turnover, absenteeism, overtime and budget deviations. All data is synthetic. The current development status is stage 2 of 8 completed.",
        pl: "Projekt analityczny end-to-end dla fikcyjnej polskiej firmy zatrudniającej około 1000 pracowników, posiadającej 5 lokalizacji, 12–13 działów i 40 stanowisk. Celem projektu jest stworzenie wiarygodnego źródła informacji o kosztach zatrudnienia, rotacji pracowników, absencji, nadgodzinach i odchyleniach budżetowych. Wszystkie dane są syntetyczne. Aktualny stan realizacji: ukończono 2 z 8 etapów.",
      },
      implementation: {
        en: "The implemented Python generator produces 12 source-system exports covering HR, payroll, attendance, absences, finance and reference data for the period from January 2022 to November 2026. The full dataset includes approximately one million attendance records, 55,000 payroll records and 28,500 absence records. The generator supports deterministic data generation, incremental extracts, row versioning and late corrections. It includes 15 predefined business scenarios with ground truth and 14 controlled data defect types. The generator is covered by 68 automated tests, with Ruff used for static code checks. The planned architecture includes SQL Server 2022 in Docker, staging tables, a star-schema data warehouse with SCD Type 2, full and incremental ETL loads, data quality validation, Power BI dashboards with DAX measures, and statistical analysis. These components have not yet been implemented.",
        pl: "Zaimplementowany generator w Pythonie tworzy 12 plików eksportowych z systemów kadrowych, płacowych, ewidencji czasu pracy, absencji, finansów oraz danych słownikowych za okres od stycznia 2022 do listopada 2026 roku. Pełny zbiór danych obejmuje około miliona rekordów ewidencji czasu pracy, 55 tys. rekordów płacowych oraz 28,5 tys. rekordów absencji. Generator obsługuje deterministyczne generowanie danych, eksporty przyrostowe, wersjonowanie rekordów i spóźnione korekty. Zawiera 15 zdefiniowanych scenariuszy biznesowych z danymi referencyjnymi oraz 14 rodzajów kontrolowanych defektów danych. Generator jest objęty 68 testami automatycznymi, a Ruff służy do statycznej kontroli kodu. Docelowa architektura obejmuje SQL Server 2022 w Dockerze, warstwę staging, hurtownię danych w schemacie gwiazdy z SCD Type 2, pełne i przyrostowe ładowanie ETL, walidację jakości danych, raporty Power BI z miarami DAX oraz analizę statystyczną. Elementy te nie zostały jeszcze zaimplementowane.",
      },
    },
  },

  {
    id: "domator",
    published: true,
    category: "software",
    source: "personal",
    status: "completed",
    title: {
      en: "Domator",
      pl: "Domator",
    },
    description: {
      en: "Household management application with a calculation engine for home finances. FastAPI backend, React frontend, PostgreSQL database.",
      pl: "Aplikacja do zarządzania domem z silnikiem obliczeń dla domowych finansów. Backend w FastAPI, frontend w React, baza PostgreSQL.",
    },
    tags: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "SQLModel",
      "Docker",
    ],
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
    status: "completed",
    title: {
      en: "Wedding Planner",
      pl: "Wedding Planner",
    },
    description: {
      en: "Event management application for wedding planning: guest tracking, a financial ledger and separate data for each user (multi-tenant).",
      pl: "Aplikacja do planowania wesel: obsługa gości, rejestr finansowy i rozdzielone dane poszczególnych użytkowników (multi-tenant).",
    },
    tags: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "SQLModel",
      "Docker",
    ],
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

  // Planned projects — hidden until ready for publication.

  {
    id: "automated-data-pipeline",
    published: false,
    category: "de",
    source: "personal",
    status: "active",
    title: "Automated Data Pipeline",
    description: "",
    tags: ["Python", "PostgreSQL", "Docker", "ETL"],
    github: null,
    demo: null,
    caseStudy: null,
  },

  {
    id: "predictive-analytics",
    published: false,
    category: "ml",
    source: "personal",
    status: "active",
    title: "Predictive Analytics",
    description: "",
    tags: ["Python", "Pandas", "Scikit-learn"],
    github: null,
    demo: null,
    caseStudy: null,
  },

  {
    id: "analytics-engineering",
    published: false,
    category: "bi",
    source: "personal",
    status: "active",
    title: "Analytics Engineering Project",
    description: "",
    tags: ["SQL", "dbt", "PostgreSQL"],
    github: null,
    demo: null,
    caseStudy: null,
  },
];