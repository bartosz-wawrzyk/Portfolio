# Bartosz Wawrzyk | SQL, Data Analytics & Data Science Portfolio
 
[![Live site](https://img.shields.io/badge/Live_site-bartosz--wawrzyk.github.io%2FPortfolio-2ea44f?style=flat-square)](https://bartosz-wawrzyk.github.io/Portfolio/)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![styled-components](https://img.shields.io/badge/styled--components-6-DB7093?style=flat-square&logo=styledcomponents&logoColor=white)
 
Personal portfolio of an IT Specialist with commercial experience in SQL reporting, business applications and data validation, and a master's degree in Data Science. The site presents my work as three separate tracks: **commercial experience**, **academic background** and **personal projects**, so it is always clear where each skill comes from.
 
**Live:** <https://bartosz-wawrzyk.github.io/Portfolio/>
 
## About me
 
- Since 2023: IT Implementation Specialist in the HR and payroll domain (T-SQL, Microsoft SQL Server, reporting, data validation, functional testing).
- MSc in Data Science (Cracow University of Technology); BEng in Computer Science (Kielce University of Technology).
- Personal projects: Python, FastAPI, PostgreSQL, React, Docker. Part of the code in these projects was written with the support of AI tools; I define the requirements, structure and behaviour.
- Currently learning: Power BI, DAX, Power Query, data modeling, ETL / ELT, Pandas.
 
## Features
 
- Bilingual content (PL / EN) with a saved choice.
- Dark and light theme with a saved choice and no flash on load.
- Every skill group, project and diagram stage is labelled with its source: commercial experience, academic background, personal projects or current learning. No percentage bars.
- Project filters generated from the data; case studies in a native `<dialog>` (no router, so it works on GitHub Pages).
- Accessibility: semantic HTML, skip link, keyboard-operable menu, visible focus, `prefers-reduced-motion` support.
- SEO: title, meta description, Open Graph tags, canonical URL, favicon.
 
## Tech stack
 
React 19, Vite 7, styled-components 6, react-icons. No backend and no API keys. Deployed to GitHub Pages with GitHub Actions.
 
## Project structure
 
```
src/
  content/        All text and data (no JSX). Edit here to change the site.
    profile.js      identity, links, hero diagram stages
    ui.js           UI strings, About text, section labels ({ en, pl })
    experience.js   work experience
    skills.js       skill groups with their source
    education.js    degrees and thesis
    projects.js     projects and case studies
  components/     Navbar, Footer, Section, ProjectCard, CaseStudyDialog, DataFlowDiagram, shared primitives
  sections/       Hero, About, Experience, Projects, Skills, Education, Contact
  context/        Language provider and hook
  hooks/          useTheme, useScrollSpy
  styles/         Theme tokens (CSS variables) and global styles
public/           favicon
```
 
## Run locally
 
```bash
npm install
npm run dev        # http://localhost:5173/Portfolio/
npm run build      # production build to dist/
npm run preview    # serve the production build
```
 
## Deployment
 
The site is built and published by a GitHub Actions workflow on push to the main branch. `vite.config.js` sets `base: '/Portfolio/'`, which must match the repository name.
 
## Updating the content
 
**Add a project:** add an object to `src/content/projects.js`.
 
- `published: false` keeps it hidden (used for planned projects).
- `category` and `status` must be keys defined in `src/content/ui.js`.
- `caseStudy` is optional. Only the sections you fill in are rendered, and the "View Case Study" button appears only when it exists.
 
**Add a technology:** add it to the right group in `src/content/skills.js`. Add it to the "commercial" group only if it was used in paid work.
 
**Add a language string:** use `{ en: "...", pl: "..." }` and render it with `t(...)` from `useLocale()`.
 
**Show LinkedIn:** set `linkedin` in `src/content/profile.js`. The link then appears in Contact and Footer.
 
## Content rules
 
- No invented numbers, results or certificates.
- Private projects are never presented as commercial work.
- No client or employer data.
 
## Planned projects (not published yet)
 
Hidden in the code until they exist:
 
- HR & Payroll Analytics (SQL, Power BI, Python, synthetic data)
- Automated Data Pipeline (Python, PostgreSQL, Docker)
- Predictive Analytics (Python, Pandas, Scikit-learn)
- Analytics Engineering Project (SQL, dbt, PostgreSQL)
 
## Contact
 
[bartoszwawrzyk888@gmail.com](mailto:bartoszwawrzyk888@gmail.com) · [GitHub](https://github.com/bartosz-wawrzyk) · Kraków, Poland · Hybrid / Remote
 