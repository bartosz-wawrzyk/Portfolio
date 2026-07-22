import styled from "styled-components";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <Section id="hero">
      <Content>
        <Headline>Data &amp; Backend Engineer | AI Integration Specialist</Headline>
        <SubHeadline>
          I specialize in data engineering, relational database optimization (PostgreSQL, MS SQL), 
          and building high-performance data pipelines in Python. Leveraging my background in Data Science, 
          I integrate <strong>LLM models</strong> and architect robust <strong>Retrieval-Augmented Generation (RAG)</strong> systems.
        </SubHeadline>
        <CTAContainer>
          <CTAButton onClick={() => scrollToSection("projects")}>
            View My Projects
          </CTAButton>
          <Icons>
            <a
              href="https://github.com/bartosz-wawrzyk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://linkedin.com/in/bartosz-wawrzyk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={24} />
            </a>
          </Icons>
        </CTAContainer>
      </Content>
    </Section>
  );
};

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const NAV_HEIGHT = 64;
  window.scrollTo({
    top: el.offsetTop - NAV_HEIGHT,
    behavior: "smooth",
  });
};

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
  /* Poszerzenie kontenera, aby dać odpowiedni bufor dla jednoliniowego tekstu */
  max-width: 900px;
  text-align: center;
`;

const Headline = styled.h1`
  /* Clamp zapewnia płynne skalowanie fontu: min 1.8rem, preferowane 2.2vw, max 2.3rem */
  font-size: clamp(1.8rem, 2.2vw, 2.3rem);
  font-weight: 700;
  margin-bottom: 1rem;
  font-family: ${({ theme }) => theme.fonts.main};
  color: ${({ theme }) => theme.colors.textPrimary};
  
  /* Wymuszenie braku zawijania tekstu na ekranach desktopowych */
  white-space: nowrap;

  @media (max-width: 768px) {
    /* Przywrócenie domyślnego zawijania na urządzeniach mobilnych z uwagi na czytelność (a11y) */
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
  transition: background 0.2s;

  &:hover {
    background-color: #3b78d8;
  }
`;

const Icons = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: ${({ theme }) => theme.colors.textPrimary};
    transition: color 0.2s;

    &:hover {
      color: ${({ theme }) => theme.colors.accent};
    }
  }
`;

export default Hero;