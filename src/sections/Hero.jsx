import styled from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { profile, yearsOfExperience, yearsLabel } from "../content/profile";
import { ButtonLink, Container } from "../components/primitives";
import DataFlowDiagram from "../components/DataFlowDiagram";

const Hero = () => {
  const { t, lang } = useLocale();
  const description = t(UI.hero.desc).replace("{years}", yearsLabel(yearsOfExperience(), lang));

  return (
    <Wrap id="hero" aria-labelledby="hero-title">
      <Container>
        <Grid>
          <div>
            <Eyebrow>{UI.hero.eyebrow}</Eyebrow>
            <Name id="hero-title">{profile.name}</Name>
            <Subtitle>{profile.title}</Subtitle>
            <Tagline>{t(UI.hero.tagline)}</Tagline>
            <Description>{description}</Description>
            <Actions>
              <ButtonLink href="#projects" $variant="primary">{t(UI.hero.ctaProjects)}</ButtonLink>
              <ButtonLink href="#contact" $variant="secondary">{t(UI.hero.ctaContact)}</ButtonLink>
            </Actions>
          </div>
          <DataFlowDiagram />
        </Grid>

        <Stats>
          {UI.stats.map((s) => (
            <Stat key={s.label.en}>
              <StatLabel>{t(s.label)}</StatLabel>
              <StatValue>{t(s.value)}</StatValue>
            </Stat>
          ))}
        </Stats>
      </Container>
    </Wrap>
  );
};

export default Hero;

const Wrap = styled.section`
  padding: clamp(3rem, 8vw, 6rem) 0 clamp(3rem, 6vw, 4.5rem);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Eyebrow = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  color: var(--accent);
  margin-bottom: 1rem;
`;

const Name = styled.h1`
  font-size: clamp(2.4rem, 6vw, 4rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
`;

const Subtitle = styled.p`
  margin-top: 0.75rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(0.9rem, 1.6vw, 1.05rem);
  color: var(--accent-2);
`;

const Tagline = styled.p`
  margin-top: 1.5rem;
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.35;
  max-width: 34ch;
`;

const Description = styled.p`
  margin-top: 1rem;
  color: var(--text-muted);
  max-width: 62ch;
`;

const Actions = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const Stats = styled.ul`
  margin-top: clamp(3rem, 6vw, 4.5rem);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Stat = styled.li`
  padding: 1.1rem 1.25rem;
  border-right: 1px solid var(--border);

  &:last-child { border-right: none; }

  @media (max-width: 900px) {
    &:nth-child(2n) { border-right: none; }
    &:nth-child(-n + 2) { border-bottom: 1px solid var(--border); }
  }
`;

const StatLabel = styled.p`
  font-size: 0.8rem;
  color: var(--text-muted);
`;

const StatValue = styled.p`
  font-weight: 600;
  font-size: 1.05rem;
`;
