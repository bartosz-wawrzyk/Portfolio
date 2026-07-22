import styled from "styled-components";

/**
 * AboutMe component showcasing background, core engineering domain, 
 * technical stack, and education.
 */
const AboutMe = () => {
  return (
    <Section id="about">
      <SectionTitle>About Me</SectionTitle>
      <Content>
        <Paragraph>
          I am a Data and Backend Engineer who bridges the gap between maintaining mission-critical enterprise systems and implementing modern data engineering solutions. My professional journey began in complex HR and payroll environments, where data consistency and transactional integrity were non-negotiable priorities.
        </Paragraph>

        <Paragraph>
          In my daily engineering role, I focus on advanced relational database optimization (MS SQL, PostgreSQL), query execution plan analysis, and Tier 3 (L3) performance troubleshooting. Working with legacy systems in C++ and Pascal gave me a deep, fundamental understanding of technical debt and how to architect systems built to withstand software aging.
        </Paragraph>

        <Paragraph>
          Currently, I architect scalable ETL/ELT data pipelines and robust backend services using Python (FastAPI, SQLModel). Combining a pragmatic engineering approach with an academic background in Data Science (MSc), I integrate vector databases and Large Language Model (LLM) solutions into production-ready architectures.
        </Paragraph>

        <EducationSection>
          <IntroText>
            My academic foundation reinforces my hands-on data and backend engineering skill set:
          </IntroText>

          <EducationList>
            <li>
              <strong>Master of Science (MSc):</strong> Cracow University of Technology, Field: Data Science (2023–2025)
            </li>
            <li>
              <strong>Bachelor of Engineering (BEng):</strong> Kielce University of Technology, Field: Computer Science, Specialization: Information Systems (2019–2023)
            </li>
          </EducationList>
        </EducationSection>

        <Paragraph>
          Across all my professional engagements, I prioritize clean architecture, predictable data flows, and long-term system stability over short-lived technology trends. My goal is always to deliver software that is robust, scalable, and tailored to real business challenges.
        </Paragraph>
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