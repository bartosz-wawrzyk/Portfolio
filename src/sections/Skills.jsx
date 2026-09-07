import React, { useMemo, useState } from "react";
import styled from "styled-components";
import {
  FaDatabase,
  FaServer,
  FaChartBar,
  FaFilter,
  FaPython,
  FaCode,
  FaTools,
  FaGitAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { SiPostgresql, SiPandas, SiNumpy } from "react-icons/si";
import { TbRoute, TbDeviceAnalytics } from "react-icons/tb";


export const PROFILE_ROLES = {
  SQL_DEVELOPER: "sql",
  BI_DEVELOPER: "bi",
};

const MASTER_SKILLS = [
  {
    id: "cat-db-sql",
    category: "Databases & SQL Engineering",
    roles: [PROFILE_ROLES.SQL_DEVELOPER, PROFILE_ROLES.BI_DEVELOPER],
    priority: { [PROFILE_ROLES.SQL_DEVELOPER]: 1, [PROFILE_ROLES.BI_DEVELOPER]: 2 },
    skills: [
      { id: "sql-mssql", name: "MS SQL Server & T-SQL", icon: <FaServer /> },
      { id: "sql-postgres", name: "PostgreSQL & PL/pgSQL", icon: <SiPostgresql /> },
      { id: "sql-proc", name: "Stored Procedures & Triggers", icon: <FaDatabase /> },
      { id: "sql-opt", name: "Indexing & Execution Plans", icon: <FaFilter /> },
    ],
  },
  {
    id: "cat-bi-etl",
    category: "BI, Data Analytics & ETL",
    roles: [PROFILE_ROLES.SQL_DEVELOPER, PROFILE_ROLES.BI_DEVELOPER],
    priority: { [PROFILE_ROLES.SQL_DEVELOPER]: 2, [PROFILE_ROLES.BI_DEVELOPER]: 1 },
    skills: [
      { id: "bi-pbi", name: "Power BI & DAX", icon: <FaChartBar /> },
      { id: "bi-pq", name: "Power Query & Data Modeling", icon: <TbDeviceAnalytics /> },
      { id: "bi-etl", name: "ETL / ELT Concepts & Pipelines", icon: <TbRoute /> },
      { id: "bi-reporting", name: "Financial & Business Reporting", icon: <FaChartBar /> },
    ],
  },
  {
    id: "cat-ds-scripting",
    category: "Data Science & Scripting",
    roles: [PROFILE_ROLES.SQL_DEVELOPER, PROFILE_ROLES.BI_DEVELOPER],
    priority: { [PROFILE_ROLES.SQL_DEVELOPER]: 3, [PROFILE_ROLES.BI_DEVELOPER]: 3 },
    skills: [
      { id: "ds-python", name: "Python (Data Processing)", icon: <FaPython /> },
      { id: "ds-pandas", name: "Pandas & NumPy (Foundational)", icon: <SiPandas /> },
      { id: "ds-academic", name: "Data Science (MSc Academic Background)", icon: <SiNumpy /> },
      { id: "ds-legacy", name: "Legacy Scripting (Pascal / C++)", icon: <FaCode /> },
    ],
  },
  {
    id: "cat-tools-admin",
    category: "Tools, Admin & Data Quality",
    roles: [PROFILE_ROLES.SQL_DEVELOPER, PROFILE_ROLES.BI_DEVELOPER],
    priority: { [PROFILE_ROLES.SQL_DEVELOPER]: 4, [PROFILE_ROLES.BI_DEVELOPER]: 4 },
    skills: [
      { id: "tool-admin", name: "MS SQL Server Administration", icon: <FaTools /> },
      { id: "tool-ide", name: "SSMS & pgAdmin", icon: <FaDatabase /> },
      { id: "tool-qa", name: "Data Validation & Relational Integrity", icon: <FaCheckCircle /> },
      { id: "tool-git", name: "Version Control (Git)", icon: <FaGitAlt /> },
    ],
  },
];

const SkillCategoryCard = React.memo(({ category, skills }) => (
  <CardArticle>
    <CategoryTitle>{category}</CategoryTitle>
    <SkillList>
      {skills.map((skill) => (
        <SkillItem key={skill.id}>
          <IconWrapper aria-hidden="true">{skill.icon}</IconWrapper>
          <SkillName>{skill.name}</SkillName>
        </SkillItem>
      ))}
    </SkillList>
  </CardArticle>
));

SkillCategoryCard.displayName = "SkillCategoryCard";

const Skills = () => {
  const [activeRole, setActiveRole] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get("role");
    return roleParam === PROFILE_ROLES.BI_DEVELOPER 
      ? PROFILE_ROLES.BI_DEVELOPER 
      : PROFILE_ROLES.SQL_DEVELOPER;
  });

  const filteredSkills = useMemo(() => {
    return MASTER_SKILLS
      .filter((item) => item.roles.includes(activeRole))
      .sort((a, b) => a.priority[activeRole] - b.priority[activeRole]);
  }, [activeRole]);

  return (
    <Section id="skills" aria-labelledby="skills-title">
      <HeaderWrapper>
        <SectionTitle id="skills-title">Technical Skills</SectionTitle>
        
        <RoleToggleContainer role="group" aria-label="Target Role Selector">
          <ToggleButton
            $isActive={activeRole === PROFILE_ROLES.SQL_DEVELOPER}
            onClick={() => setActiveRole(PROFILE_ROLES.SQL_DEVELOPER)}
            aria-pressed={activeRole === PROFILE_ROLES.SQL_DEVELOPER}
          >
            Database / SQL Focus
          </ToggleButton>
          <ToggleButton
            $isActive={activeRole === PROFILE_ROLES.BI_DEVELOPER}
            onClick={() => setActiveRole(PROFILE_ROLES.BI_DEVELOPER)}
            aria-pressed={activeRole === PROFILE_ROLES.BI_DEVELOPER}
          >
            BI & Analytics Focus
          </ToggleButton>
        </RoleToggleContainer>
      </HeaderWrapper>

      <SkillsGrid>
        {filteredSkills.map((group) => (
          <SkillCategoryCard
            key={group.id}
            category={group.category}
            skills={group.skills}
          />
        ))}
      </SkillsGrid>
    </Section>
  );
};

export default Skills;

/* ==========================================================================
   Styled Components
   ========================================================================== */

const Section = styled.section`
  min-height: 80vh;
  padding: 4rem 2rem;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const HeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 3rem;
  gap: 1.5rem;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2rem;
  margin: 0;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const RoleToggleContainer = styled.div`
  display: flex;
  background-color: ${({ theme }) => theme.colors.background};
  padding: 0.25rem;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.accent}40;
`;

const ToggleButton = styled.button`
  background-color: ${({ $isActive, theme }) => 
    $isActive ? theme.colors.accent : "transparent"};
  color: ${({ $isActive, theme }) => 
    $isActive ? "#0d1117" : theme.colors.textSecondary};
  border: none;
  padding: 0.5rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    color: ${({ $isActive, theme }) => 
      $isActive ? "#0d1117" : theme.colors.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CardArticle = styled.article`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-2px);
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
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
  font-size: 1.3rem;
  color: ${({ theme }) => theme.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`;

const SkillName = styled.span`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-weight: 500;
  font-size: 0.95rem;
  line-height: 1.4;
`;