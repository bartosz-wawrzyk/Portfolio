import styled from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { skillGroups } from "../content/skills";
import Section from "../components/Section";
import { Tag } from "../components/primitives";

const Skills = () => {
  const { t } = useLocale();
  return (
    <Section id="skills" title={t(UI.skills.title)}>
      <Note>{t(UI.skills.note)}</Note>
      <Grid>
        {skillGroups.map((group) => (
          <Group key={group.id} $source={group.source}>
            <GroupTitle>{t(UI.source[group.source])}</GroupTitle>
            <Items>
              {group.items.map((item) => (
                <li key={item}><Tag>{item}</Tag></li>
              ))}
            </Items>
          </Group>
        ))}
      </Grid>
    </Section>
  );
};

export default Skills;

const BORDER_BY_SOURCE = {
  commercial: "solid var(--accent)",
  academic: "solid var(--accent-2)",
  personal: "solid var(--border)",
  learning: "dashed var(--text-muted)",
};

const Note = styled.p`
  color: var(--text-muted);
  max-width: 68ch;
  margin: -1.25rem 0 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 1.25rem;
`;

const Group = styled.section`
  padding: 1.25rem 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 3px ${({ $source }) => BORDER_BY_SOURCE[$source]};
  border-radius: 12px;
`;

const GroupTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const Items = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;
