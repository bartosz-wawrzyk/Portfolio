import { useMemo, useState } from "react";
import styled from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { projects } from "../content/projects";
import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";
import CaseStudyDialog from "../components/CaseStudyDialog";

const visibleProjects = projects.filter((p) => p.published);

const categories = [...new Set(visibleProjects.map((p) => p.category))];

const Projects = () => {
  const { t } = useLocale();
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);

  const shown = useMemo(() => visibleProjects.filter((p) => filter === "all" || p.category === filter), [filter]);
  const openProject = visibleProjects.find((p) => p.id === openId);

  return (
    <Section id="projects" title={t(UI.projects.title)}>
      {categories.length > 1 && (
        <Filters role="group" aria-label={t(UI.projects.filterLabel)}>
          {["all", ...categories].map((c) => (
            <FilterBtn key={c} type="button" $active={filter === c} aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c === "all" ? t(UI.projects.all) : t(UI.projects.categories[c])}
            </FilterBtn>
          ))}
        </Filters>
      )}

      <Grid>
        {shown.map((p) => (
          <li key={p.id}>
            <ProjectCard project={p} onOpenCaseStudy={setOpenId} />
          </li>
        ))}
      </Grid>

      {openProject?.caseStudy && <CaseStudyDialog project={openProject} onClose={() => setOpenId(null)} />}
    </Section>
  );
};

export default Projects;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
`;

const FilterBtn = styled.button`
  padding: 0.45rem 1rem;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 500;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "var(--accent)" : "transparent")};
  color: ${({ $active }) => ($active ? "var(--on-accent)" : "var(--text-muted)")};
  border: 1px solid ${({ $active }) => ($active ? "var(--accent)" : "var(--border)")};
  transition: color 0.2s, border-color 0.2s;
  &:hover { border-color: var(--accent); }
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 1.5rem;
  & > li { display: flex; & > * { flex: 1; } }
`;
