import styled from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import Section from "../components/Section";
import { SourceBadge } from "../components/primitives";

const About = () => {
  const { t } = useLocale();
  return (
    <Section id="about" title={t(UI.about.title)}>
      <Layout>
        <Text>
          {UI.about.paragraphs.map((p) => (
            <p key={p.en}>{t(p)}</p>
          ))}
        </Text>
        <Cards>
          {UI.about.cards.map((c) => (
            <Card key={c.title.en}>
              <SourceBadge source={c.source} />
              <CardTitle>{t(c.title)}</CardTitle>
              <CardText>{t(c.text)}</CardText>
            </Card>
          ))}
        </Cards>
      </Layout>
    </Section>
  );
};

export default About;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  color: var(--text-muted);
  max-width: 68ch;
  /* first paragraph states the thesis of the page */
  p:first-child { color: var(--text); font-size: 1.15rem; font-weight: 500; }
`;

const Cards = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Card = styled.li`
  padding: 1.25rem 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
`;

const CardTitle = styled.h3`font-size: 1.05rem; font-weight: 700;`;
const CardText = styled.p`color: var(--text-muted); font-size: 0.93rem;`;
