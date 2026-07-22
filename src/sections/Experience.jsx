import React from "react";
import styled from "styled-components";

/**
 * Encapsulated experience dataset.
 * Isolated from component render loop to ensure pure functional execution.
 */
const experienceData = [
  {
    id: "exp-korelacja-l2-l3",
    role: "Implementation & Support Engineer (L2/L3)",
    company: "Korelacja - Systemy Informatyczne Sp. z o.o.",
    period: "08.2023 - Present",
    responsibilities: [
      "Architected, modified, and maintained enterprise business reports for HR and payroll modules using SQL (MS SQL Server, PostgreSQL) and Pascal scripting.",
      "Engineered complex aggregation queries, stored procedures, and database functions to extract and manipulate sensitive financial and payroll data securely.",
      "Installed, configured, and administered MS SQL Server environments across client infrastructure, ensuring high availability and optimal performance.",
      "Diagnosed and resolved network communication issues between application and database tiers, while debugging runtime exceptions in desktop environments.",
      "Executed functional and integration testing for desktop and web applications, verifying UI data integrity against real-time relational database states.",
      "Led end-to-end client implementations, technical onboarding, and high-level consulting regarding HR/payroll system configurations and business logic."
    ]
  }
];

/**
 * Experience component rendering a chronological timeline of professional engineering roles.
 */
const Experience = () => {
  return (
    <Section id="experience" aria-label="Work Experience">
      <SectionTitle>Experience</SectionTitle>
      <Timeline>
        {experienceData.map((exp) => (
          <TimelineItem key={exp.id}>
            <TimelinePeriod>{exp.period}</TimelinePeriod>
            <TimelineContent>
              <Role>{exp.role}</Role>
              <Company>{exp.company}</Company>
              <Responsibilities>
                {exp.responsibilities.map((item, index) => (
                  <li key={`${exp.id}-resp-${index}`}>{item}</li>
                ))}
              </Responsibilities>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
};

export default Experience;

/* ==========================================================================
   Styled Components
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

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  position: relative;
  max-width: 900px;
  margin: 0 auto;

  &::before {
    content: '';
    position: absolute;
    left: 10px;
    top: 0;
    width: 2px;
    height: 100%;
    background-color: ${({ theme }) => theme.colors.accent};
    opacity: 0.4;
  }
`;

const TimelineItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  position: relative;
  padding-left: 2.5rem;

  &::before {
    content: '';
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