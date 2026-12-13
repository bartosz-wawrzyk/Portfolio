import styled from "styled-components";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { profile } from "../content/profile";
import Section from "../components/Section";
import { ButtonLink } from "../components/primitives";

const Contact = () => {
  const { t } = useLocale();
  return (
    <Section id="contact" title={t(UI.contact.title)}>
      <Desc>{t(UI.contact.desc)}</Desc>
      <Actions>
        <ButtonLink href={`mailto:${profile.email}`} $variant="primary"><FaEnvelope aria-hidden="true" /> {profile.email}</ButtonLink>
        <ButtonLink href={profile.github} target="_blank" rel="noopener noreferrer" $variant="secondary"><FaGithub aria-hidden="true" /> GitHub</ButtonLink>
        {profile.linkedin && (
          <ButtonLink href={profile.linkedin} target="_blank" rel="noopener noreferrer" $variant="secondary"><FaLinkedin aria-hidden="true" /> LinkedIn</ButtonLink>
        )}
      </Actions>
      <Details>
        <dt>{t(UI.contact.location)}</dt>
        <dd>{profile.location}</dd>
        <dt>{t(UI.contact.workModel)}</dt>
        <dd>{t(UI.contact.workModelValue)}</dd>
      </Details>
    </Section>
  );
};

export default Contact;

const Desc = styled.p`
  max-width: 62ch;
  color: var(--text-muted);
  font-size: 1.05rem;
`;

const Actions = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const Details = styled.dl`
  margin: 2.5rem 0 0;
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.5rem 1.5rem;
  dt { color: var(--text-muted); }
  dd { margin: 0; font-weight: 500; }
`;
