import styled from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { experience } from "../content/experience";
import Section from "../components/Section";
import { SourceBadge } from "../components/primitives";

const Experience = () => {
  const { t } = useLocale();
  return (
    <Section id="experience" title={t(UI.experience.title)}>
      <Timeline>
        {experience.map((job) => (
          <Job key={job.id}>
            <Head>
              <div>
                <Role>{t(job.role)}</Role>
                <Company>{job.company}</Company>
              </div>
              <Right>
                <Period>{t(job.period)}</Period>
                <SourceBadge source="commercial" />
              </Right>
            </Head>
            <Areas>
              {job.areas.map((area) => (
                <Area key={area.id}>
                  <AreaTitle>{t(area.title)}</AreaTitle>
                  <Items>
                    {area.items.map((item) => (
                      <li key={item.en}>{t(item)}</li>
                    ))}
                  </Items>
                </Area>
              ))}
            </Areas>
          </Job>
        ))}
      </Timeline>
    </Section>
  );
};

export default Experience;

const Timeline = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  /* the vertical line marks a timeline: it only reads as one when more roles are added */
  border-left: 2px solid var(--accent);
  padding-left: clamp(1rem, 3vw, 2rem);
`;

const Job = styled.li`
  position: relative;
  &::before {
    content: "";
    position: absolute;
    left: calc(-1 * clamp(1rem, 3vw, 2rem) - 7px);
    top: 0.5rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--accent);
    border: 2px solid var(--bg);
    box-sizing: content-box;
  }
`;

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  margin-bottom: 1.5rem;
`;

const Role = styled.h3`font-size: 1.35rem; font-weight: 700;`;
const Company = styled.p`color: var(--text-muted);`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const Period = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.9rem;
  color: var(--accent);
`;

const Areas = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 1rem;
`;

const Area = styled.div`
  padding: 1.25rem 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
`;

const AreaTitle = styled.h4`
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
`;

const Items = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: var(--text-muted);
  font-size: 0.93rem;
  padding-left: 1.1rem;
  list-style: disc;
`;
