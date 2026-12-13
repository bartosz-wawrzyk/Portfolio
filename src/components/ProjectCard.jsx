import styled from "styled-components";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { SourceBadge, Tag, Button } from "./primitives";

const ProjectCard = ({ project, onOpenCaseStudy }) => {
  const { t } = useLocale();
  const title = t(project.title);

  return (
    <Card>
      <Meta>
        <Category>{t(UI.projects.categories[project.category])}</Category>
        <Status>{t(UI.projects.status[project.status])}</Status>
      </Meta>
      <Title>{title}</Title>
      <SourceBadge source={project.source} />
      <Description>{t(project.description)}</Description>
      <Tags aria-label={t(UI.projects.stack)}>
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </Tags>
      {(project.github || project.demo || project.caseStudy) && (
        <Links>
          {project.caseStudy && (
            <Button type="button" $variant="secondary" onClick={() => onOpenCaseStudy(project.id)} aria-label={`${t(UI.projects.caseStudy)}: ${title}`}>
              {t(UI.projects.caseStudy)}
            </Button>
          )}
          {project.github && (
            <IconLink href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${t(UI.projects.github)}: ${title}`}>
              <FaGithub aria-hidden="true" /> {t(UI.projects.github)}
            </IconLink>
          )}
          {project.demo && (
            <IconLink href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${t(UI.projects.demo)}: ${title}`}>
              <FaExternalLinkAlt aria-hidden="true" /> {t(UI.projects.demo)}
            </IconLink>
          )}
        </Links>
      )}
    </Card>
  );
};

export default ProjectCard;

const Card = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
  padding: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
`;

const Meta = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 1rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  color: var(--text-muted);
`;

const Category = styled.span`color: var(--accent);`;
const Status = styled.span``;

const Title = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.3;
`;

const Description = styled.p`
  color: var(--text-muted);
  font-size: 0.95rem;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const Links = styled.div`
  margin-top: auto;
  padding-top: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
`;

const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;
