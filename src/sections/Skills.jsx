import React from "react";
import styled from "styled-components";
import {
  FaPython,
  FaDatabase,
  FaDocker,
  FaGitAlt,
  FaLinux,
  FaTerminal,
  FaServer,
  FaCode
} from "react-icons/fa";
import {
  FaDiagramProject,
  FaBrain
} from "react-icons/fa6";
import {
  SiFastapi,
  SiPostgresql,
  SiPandas,
  SiNumpy
} from "react-icons/si";
import { TbVectorTriangle, TbRoute } from "react-icons/tb";

/**
 * Immutable domain metadata describing core engineering competencies.
 * Placed outside component scope to prevent re-allocation on re-renders.
 */
const skillsData = {
  "Languages & Core": [
    { id: "lang-python", name: "Python", icon: <FaPython /> },
    { id: "lang-sql", name: "SQL (T-SQL, PL/pgSQL)", icon: <FaDatabase /> },
    { id: "lang-cpp", name: "C++ (Legacy Support)", icon: <FaCode /> }
  ],
  "Backend & Data Engineering": [
    { id: "be-fastapi", name: "FastAPI", icon: <SiFastapi /> },
    { id: "be-postgres", name: "PostgreSQL", icon: <SiPostgresql /> },
    { id: "be-mssql", name: "MS SQL Server", icon: <FaServer /> },
    { id: "be-pgvector", name: "pgvector (Vector DB)", icon: <TbVectorTriangle /> },
    { id: "be-etl", name: "ETL / ELT Pipelines", icon: <TbRoute /> }
  ],
  "Data Science & AI": [
    { id: "ds-pandas", name: "Pandas", icon: <SiPandas /> },
    { id: "ds-numpy", name: "NumPy", icon: <SiNumpy /> },
    { id: "ds-ml-cv", name: "Machine Learning (Object Detection)", icon: <FaBrain /> },
    { id: "ds-llm", name: "LLM Integration", icon: <FaDiagramProject /> }
  ],
  "Infrastructure & Tooling": [
    { id: "infra-docker", name: "Docker", icon: <FaDocker /> },
    { id: "infra-git", name: "Git", icon: <FaGitAlt /> },
  ]
};

/**
 * Skills section component displaying technical capabilities categorized by engineering domains.
 * Enforces accessibility standards (WCAG 2.2) via semantic HTML tags.
 */
const Skills = () => {
  return (
    <Section id="skills" aria-label="Umiejętności Techniczne">
      <SectionTitle>Technical Skills</SectionTitle>
      <SkillsContainer>
        {Object.entries(skillsData).map(([category, skills]) => (
          <SkillColumn key={category}>
            <CategoryTitle>{category.toUpperCase()}</CategoryTitle>
            <SkillList>
              {skills.map((skill) => (
                <SkillItem key={skill.id}>
                  <IconWrapper aria-hidden="true">{skill.icon}</IconWrapper>
                  <SkillName>{skill.name}</SkillName>
                </SkillItem>
              ))}
            </SkillList>
          </SkillColumn>
        ))}
      </SkillsContainer>
    </Section>
  );
};

export default Skills;

/* ==========================================================================
   Styled Components
   ========================================================================== */

const Section = styled.section`
  min-height: 100vh;
  padding: 4rem 2rem;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SkillColumn = styled.article`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
`;

const CategoryTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin: 0 0 1.25rem 0;
  color: ${({ theme }) => theme.colors.accent};
  border-bottom: 2px solid ${({ theme }) => theme.colors.accent};
  padding-bottom: 0.5rem;
`;

const SkillList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SkillItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.85rem;
`;

const IconWrapper = styled.span`
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
`;

const SkillName = styled.span`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: 500;
  font-size: 0.95rem;
  line-height: 1.4;
`;