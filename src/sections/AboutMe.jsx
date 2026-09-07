import React from "react";
import styled from "styled-components";

const educationHistory = [
  {
    id: "msc-data-science",
    degree: "Master of Science (MSc)",
    institution: "Cracow University of Technology",
    field: "Data Science",
    period: "2023–2025",
  },
  {
    id: "beng-computer-science",
    degree: "Bachelor of Engineering (BEng)",
    institution: "Kielce University of Technology",
    field: "Computer Science",
    period: "2019–2023",
  },
];

const AboutMe = () => {
  return (
    <Section id="about">
      <SectionTitle>About Me</SectionTitle>
      
      <Content>
        <Paragraph>
          I am an Implementation Engineer specializing in relational databases and data engineering. 
          My daily work revolves around HR and payroll systems, where maintaining strict transactional 
          integrity and data consistency across client environments is essential.
        </Paragraph>

        <Paragraph>
          Through my experience with client implementations, technical support, and software testing, 
          I gained a deep practical understanding of how real-world enterprise applications interact 
          with database backends. My main technical drive lies in writing complex SQL logic, stored 
          procedures, and optimizing queries in MS SQL Server and PostgreSQL.
        </Paragraph>

        <Paragraph>
          Holding a Master of Science degree in Data Science, I am focused on shifting my career fully 
          towards dedicated Database Development and Business Intelligence (Power BI), leveraging my 
          backend SQL background to deliver high-value data analytics.
        </Paragraph>

        <EducationSection>
          <IntroText>Academic Background:</IntroText>
          <EducationList>
            {educationHistory.map(({ id, degree, institution, field, period }) => (
              <li key={id}>
                <strong>{degree}:</strong> {institution}, Field: {field} ({period})
              </li>
            ))}
          </EducationList>
        </EducationSection>
      </Content>
    </Section>
  );
};

export default AboutMe;

/* =========================
   Styled Components
   ========================= */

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

const Content = styled.div`
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const Paragraph = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;

  strong {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-weight: 600;
  }
`;

const EducationSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0.5rem 0;
`;

const IntroText = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
  font-weight: 500;
`;

const EducationList = styled.ul`
  margin: 0.25rem 0 0 1.5rem;
  padding: 0;
  list-style-type: disc;
  color: ${({ theme }) => theme.colors.textSecondary};

  li {
    margin-bottom: 0.5rem;
    line-height: 1.6;

    strong {
      color: ${({ theme }) => theme.colors.textPrimary};
    }

    &:last-child {
      margin-bottom: 0;
    }
  }
`;