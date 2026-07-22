import React from "react";
import styled from "styled-components";

/**
 * Encapsulated repository of engineering projects.
 * Kept outside of the component render lifecycle to preserve memory allocation efficiency.
 */
const projectsData = [
  {
    id: "project-domator",
    title: "Domator – Home Financial Engine & API",
    description:
      "A modular household management application centered on a deterministic calculation engine and transactional data integrity, built with a React frontend and FastAPI backend.",
    challenge:
      "Architected a layered backend enforcing ACID-compliant financial transactions, role-based access control (JWT), and absolute data access layer isolation using SQLModel.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "SQLModel", "Docker"],
    github: "https://github.com/bartosz-wawrzyk/Domator",
  },
  {
    id: "project-thesis",
    title: "Master's Thesis – Object Detection Performance Analysis",
    description:
      "A comparative engineering evaluation of computer vision architectures (YOLO, SSD, Faster R-CNN) assessing their viability for real-time production deployment.",
    challenge:
      "Executed rigorous performance profiling evaluating trade-offs between mean Average Precision (mAP), inference latency (FPS), and hardware consumption (CPU/GPU) across diverse conditions.",
    stack: ["Python", "PyTorch", "Jupyter", "Pandas", "Matplotlib"],
    github: null,
  },
  {
    id: "project-wedding-planner",
    title: "Wedding Planner – Multi-Tenant Event & Financial Ledger Engine",
    description:
      "A full-stack event management platform providing multi-tenant isolation, guest CRM lifecycle tracking, and a real-time financial ledger engine.",
    challenge:
      "Prevented multi-tenant enumeration attacks via query-layer security, resolved N+1 query overhead using PostgreSQL Views, and implemented an isolated financial engine executing on integer currency units to eliminate floating-point rounding errors.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "SQLModel", "Docker"],
    github: "https://github.com/bartosz-wawrzyk/wedding-planner",
  },
];

/**
 * Projects component rendering technical project cards with stacked metadata,
 * engineering challenges, and conditional outbound links.
 */
const Projects = () => {
  return (
    <Section id="projects" aria-label="Selected Engineering Projects">
      <SectionTitle>Projects</SectionTitle>
      <CardsContainer>
        {projectsData.map((proj) => (
          <Card key={proj.id}>
            <CardContent>
              <CardTitle>{proj.title}</CardTitle>
              <CardDescription>{proj.description}</CardDescription>
              <CardChallengeBox>
                <ChallengeLabel>Engineering Challenge:</ChallengeLabel>
                <CardChallenge>{proj.challenge}</CardChallenge>
              </CardChallengeBox>
              <Stack aria-label="Technologies used">
                {proj.stack.map((tech) => (
                  <Tech key={`${proj.id}-${tech}`}>{tech}</Tech>
                ))}
              </Stack>
              {/* Conditional rendering prevents rendering broken anchor tags when github link is null */}
              {proj.github && (
                <Links>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${proj.title} repository on GitHub`}
                  >
                    GitHub Repository
                  </a>
                </Links>
              )}
            </CardContent>
          </Card>
        ))}
      </CardsContainer>
    </Section>
  );
};

export default Projects;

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

const CardsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Card = styled.article`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 8px;
  overflow: hidden;
  width: 360px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  }
`;

const CardContent = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
`;

const CardTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const CardDescription = styled.p`
  font-size: 0.95rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

const CardChallengeBox = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: 0.75rem;
  border-left: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 0 4px 4px 0;
`;

const ChallengeLabel = styled.span`
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 0.25rem;
`;

const CardChallenge = styled.p`
  font-size: 0.85rem;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

const Stack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.5rem;
`;

const Tech = styled.span`
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.accent};
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const Links = styled.div`
  display: flex;
  gap: 1rem;
  padding-top: 0.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.surface};

  a {
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
    font-size: 0.9rem;
    text-decoration: none;
    transition: color 0.2s ease-in-out;

    &:hover {
      color: ${({ theme }) => theme.colors.textPrimary};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.accent};
      outline-offset: 2px;
      border-radius: 2px;
    }
  }
`;