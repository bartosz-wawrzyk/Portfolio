import { useEffect, useRef } from "react";
import styled from "styled-components";
import { FaTimes } from "react-icons/fa";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { Tag } from "./primitives";

/** Native <dialog>: focus trap, Escape and focus restore come from the browser. */
const CaseStudyDialog = ({ project, onClose }) => {
  const ref = useRef(null);
  const { t } = useLocale();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const { caseStudy } = project;
  const titleId = `cs-${project.id}`;

  return (
    <Dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      // A click on the backdrop targets the <dialog> itself, never its inner content.
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
    >
      <Inner>
        <Header>
          <Heading id={titleId}>{t(project.title)}</Heading>
          <CloseBtn type="button" onClick={() => ref.current.close()} aria-label={t(UI.projects.close)}>
            <FaTimes />
          </CloseBtn>
        </Header>

        {UI.projects.caseSections.map(([key, label]) =>
          caseStudy[key] ? (
            <div key={key}>
              <H4>{t(label)}</H4>
              <P>{t(caseStudy[key])}</P>
            </div>
          ) : null
        )}

        <div>
          <H4>{t(UI.projects.stack)}</H4>
          <TagList>
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagList>
        </div>

        {(project.github || project.demo) && (
          <div>
            <H4>{t(UI.projects.repo)}</H4>
            <Links>
              {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{t(UI.projects.github)}</a>}
              {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">{t(UI.projects.demo)}</a>}
            </Links>
          </div>
        )}
      </Inner>
    </Dialog>
  );
};

export default CaseStudyDialog;

const Dialog = styled.dialog`
  width: min(720px, calc(100% - 2rem));
  max-height: 85vh;
  padding: 0;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 12px;

  &::backdrop { background: rgba(0, 0, 0, 0.6); }
`;

const Inner = styled.div`
  padding: 1.5rem 1.75rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
`;

const Heading = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
`;

const CloseBtn = styled.button`
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  &:hover { border-color: var(--accent); }
`;

const H4 = styled.h4`
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 0.35rem;
`;

const P = styled.p`
  color: var(--text-muted);
  max-width: 68ch;
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const Links = styled.div`
  display: flex;
  gap: 1.25rem;
  a { color: var(--accent); font-weight: 600; }
`;
