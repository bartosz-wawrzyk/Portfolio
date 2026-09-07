import React from "react";
import styled from "styled-components";

const EXPERIENCE_DATA = [
  {
    id: "exp-korelacja",
    role: "Implementation & Support Engineer (SQL Focus)",
    company: "Korelacja - Systemy Informatyczne Sp. z o.o.",
    period: "08.2023 - Present",
    responsibilities: [
      {
        id: "resp-1",
        text: "Engineered complex SQL aggregation queries, stored procedures, and database functions (MS SQL Server, PostgreSQL) for enterprise HR and payroll modules.",
      },
      {
        id: "resp-2",
        text: "Configured and administered MS SQL Server instances across client environments, ensuring optimal query performance and data availability.",
      },
      {
        id: "resp-3",
        text: "Executed end-to-end integration testing and data validation, verifying UI data integrity against real-time relational database states.",
      },
      {
        id: "resp-4",
        text: "Diagnosed and resolved L2/L3 application-database communication issues and runtime exceptions in desktop and web environments.",
      },
      {
        id: "resp-5",
        text: "Led technical client implementations, configuring complex business logic and database parameters based on client requirements.",
      },
    ],
  },
];

const ExperienceCard = ({ role, company, period, responsibilities }) => {
  return (
    <TimelineItem>
      <TimelinePeriod>{period}</TimelinePeriod>
      <TimelineContent>
        <Role>{role}</Role>
        <Company>{company}</Company>
        <Responsibilities>
          {responsibilities.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </Responsibilities>
      </TimelineContent>
    </TimelineItem>
  );
};

const Experience = () => {
  return (
    <Section id="experience" aria-label="Work Experience Section">
      <SectionTitle>Experience</SectionTitle>
      <TimelineRoleList role="list" aria-label="Professional Experience Timeline">
        {EXPERIENCE_DATA.map((exp) => (
          <ExperienceCard
            key={exp.id}
            role={exp.role}
            company={exp.company}
            period={exp.period}
            responsibilities={exp.responsibilities}
          />
        ))}
      </TimelineRoleList>
    </Section>
  );
};

export default Experience;

/* ==========================================================================
   Styled Components (Atomic UI Design System)
   ========================================================================== */

const Section = styled.section`
  min-height: 80vh;
  padding: 4rem 2rem;
  background-color: ${({ theme }) => theme.colors.background};
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const TimelineRoleList = styled.ol`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  position: relative;
  max-width: 900px;
  margin: 0 auto;

  /* Pionowa linia reprezentująca ciągłość osi czasu */
  &::before {
    content: "";
    position: absolute;
    left: 10px;
    top: 0;
    width: 2px;
    height: 100%;
    background-color: ${({ theme }) => theme.colors.accent};
    opacity: 0.4;
  }
`;

const TimelineItem = styled.li`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  position: relative;
  padding-left: 2.5rem;

  /* Punkt na osi czasu z właściwym przesunięciem */
  &::before {
    content: "";
    position: absolute;
    left: 3px;
    top: 0.35rem;
    width: 16px;
    height: 16px;
    background-color: ${({ theme }) => theme.colors.accent};
    border: 3px solid ${({ theme }) => theme.colors.background};
    border-radius: 50%;
    z-index: 1;
  }

  @media (min-width: 769px) {
    flex-direction: row;
    gap: 2.5rem;
  }
`;

const TimelinePeriod = styled.span`
  min-width: 140px;
  font-weight: 600;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.accent};
  white-space: nowrap;
`;

const TimelineContent = styled.div`
  flex: 1;
`;

const Role = styled.h3`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Company = styled.p`
  margin: 0.25rem 0 0.75rem 0;
  font-size: 0.95rem;
  font-style: italic;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Responsibilities = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  list-style-type: disc;
  color: ${({ theme }) => theme.colors.textSecondary};

  li {
    margin-bottom: 0.5rem;
    line-height: 1.6;
    font-size: 0.95rem;

    &:last-child {
      margin-bottom: 0;
    }
  }
`;