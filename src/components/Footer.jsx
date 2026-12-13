import styled from "styled-components";
import { profile } from "../content/profile";
import { Container } from "./primitives";

const Footer = () => {
  const links = [
    ["GitHub", profile.github],
    profile.linkedin && ["LinkedIn", profile.linkedin],
    ["Email", `mailto:${profile.email}`],
  ].filter(Boolean);

  return (
    <Wrap>
      <Inner>
        <div>
          <Name>{profile.name}</Name>
          <Muted>{profile.title}</Muted>
          <Muted>© {new Date().getFullYear()} {profile.name}</Muted>
        </div>
        <Links aria-label="Footer links">
          {links.map(([label, href]) => (
            <li key={label}>
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</a>
            </li>
          ))}
        </Links>
      </Inner>
    </Wrap>
  );
};

export default Footer;

const Wrap = styled.footer`
  border-top: 1px solid var(--border);
  padding: 2rem 0;
`;

const Inner = styled(Container)`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem;
`;

const Name = styled.p`font-weight: 700;`;
const Muted = styled.p`font-size: 0.85rem; color: var(--text-muted);`;

const Links = styled.ul`
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  a { color: var(--text-muted); text-decoration: none; &:hover { color: var(--accent); } }
`;
