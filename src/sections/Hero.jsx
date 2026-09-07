import React from "react";
import styled from "styled-components";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const HERO_CONTENT = {
  headline: "Implementation Specialist & SQL Engineer",
  subHeadline: (
    <>
      I bridge the gap between enterprise software implementation and deep relational database engineering. 
      With 3 years of hands on experience in MS SQL Server, PostgreSQL, and system integration combined 
      with an MSc in Data Science. I specialize in building robust SQL logic and transforming enterprise data 
      into reliable analytical insights.
    </>
  ),
  ctaText: "View My Projects",
};

const SOCIAL_LINKS = [
  {
    id: "github",
    url: "https://github.com/bartosz-wawrzyk",
    ariaLabel: "GitHub Profile",
    icon: <FaGithub size={24} />,
  },
  {
    id: "linkedin",
    url: "https://linkedin.com/in/bartosz-wawrzyk",
    ariaLabel: "LinkedIn Profile",
    icon: <FaLinkedin size={24} />,
  },
];

const scrollToSection = (id) => {
  try {
    const el = document.getElementById(id);
    if (!el) {
      console.warn(`[Scroll Utility] Target element with ID '${id}' not found in DOM.`);
      return;
    }
    const NAV_HEIGHT = 64;
    window.scrollTo({
      top: el.offsetTop - NAV_HEIGHT,
      behavior: "smooth",
    });
  } catch (error) {
    console.error("[Scroll Utility] Execution failed:", error);
  }
};

const Hero = () => {
  const handleCTAClick = () => scrollToSection("projects");

  return (
    <Section id="hero">
      <Content>
        <Headline>{HERO_CONTENT.headline}</Headline>
        
        <SubHeadline>
          {HERO_CONTENT.subHeadline}
        </SubHeadline>
        
        <CTAContainer>
          <CTAButton onClick={handleCTAClick} aria-label="Navigate to projects section">
            {HERO_CONTENT.ctaText}
          </CTAButton>
          
          <Icons>
            {SOCIAL_LINKS.map(({ id, url, ariaLabel, icon }) => (
              <a
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel}
              >
                {icon}
              </a>
            ))}
          </Icons>
        </CTAContainer>
      </Content>
    </Section>
  );
};

export default Hero;

/* =========================
   Styled Components
   ========================= */

const Section = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 2rem;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Content = styled.div`
  max-width: 900px;
  text-align: center;
`;

const Headline = styled.h1`
  font-size: clamp(1.8rem, 2.2vw, 2.3rem);
  font-weight: 700;
  margin-bottom: 1rem;
  font-family: ${({ theme }) => theme.fonts.main};
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;

  @media (max-width: 768px) {
    white-space: normal;
    font-size: 1.6rem;
  }
`;

const SubHeadline = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  strong {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-weight: 600;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const CTAContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
`;

const CTAButton = styled.button`
  background-color: ${({ theme }) => theme.colors.accent};
  border: none;
  padding: 0.75rem 1.5rem;
  color: #0d1117;
  font-weight: 600;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.2s ease-in-out;

  &:hover {
    background-color: #3b78d8;
  }
  
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.textPrimary};
    outline-offset: 2px;
  }
`;

const Icons = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: ${({ theme }) => theme.colors.textPrimary};
    transition: color 0.2s ease-in-out, transform 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      color: ${({ theme }) => theme.colors.accent};
      transform: scale(1.1);
    }
    
    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.accent};
      outline-offset: 4px;
      border-radius: 4px;
    }
  }
`;