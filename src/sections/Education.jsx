import styled from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { education, thesis } from "../content/education";
import Section from "../components/Section";
import { Tag } from "../components/primitives";

const Education = () => {
  const { t, lang } = useLocale();
  const otherLang = lang === "en" ? "pl" : "en";

  return (
    <Section id="education" title={t(UI.education.title)}>
      <Grid>
        {education.map((e) => (
          <Card key={e.id}>
            <Period>{e.period}</Period>
            <h3>{t(e.degree)}</h3>
            <Muted>{e.institution}</Muted>
            {e.topics.length > 0 && (
              <Topics>
                {e.topics.map((topic) => (
                  <Tag key={topic.en}>{t(topic)}</Tag>
                ))}
              </Topics>
            )}
          </Card>
        ))}

        <Thesis>
          <Period>{t(UI.education.thesis)}</Period>
          <h3>{t(thesis.title)}</h3>
          <Muted>{t(thesis.description)}</Muted>

          <Original lang={otherLang}>{thesis.title[otherLang]}</Original>
        </Thesis>
      </Grid>
    </Section>
  );
};

export default Education;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 1.25rem;
`;

const Card = styled.article`
  padding: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  h3 { font-size: 1.1rem; font-weight: 700; }
`;

const Thesis = styled(Card)`
  grid-column: 1 / -1;
  border-left: 3px solid var(--accent-2);
`;

const Period = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.85rem;
  color: var(--accent);
`;

const Muted = styled.p`color: var(--text-muted);`;
const Original = styled.p`font-size: 0.85rem; font-style: italic; color: var(--text-muted);`;

const Topics = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.5rem;
`;
