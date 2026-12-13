import { useEffect, useState } from "react";
import styled from "styled-components";
import { FaBars, FaTimes, FaGithub, FaSun, FaMoon } from "react-icons/fa";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { useTheme } from "../hooks/useTheme";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { profile } from "../content/profile";
import { Container } from "./primitives";

const NAV_HEIGHT = 64;
export const SECTION_IDS = ["hero", "about", "experience", "projects", "skills", "education", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLocale();
  const { theme, toggle } = useTheme();
  const active = useScrollSpy(SECTION_IDS, NAV_HEIGHT);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <Header>
      <Bar>
        <Brand href="#hero" onClick={() => setIsOpen(false)}>[B.W]</Brand>

        <Nav aria-label={t(UI.a11y.mainNav)}>
          <List id="main-menu" $open={isOpen}>
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <NavLink href={`#${id}`} $active={active === id} aria-current={active === id ? "true" : undefined} onClick={() => setIsOpen(false)}>
                  {t(UI.nav[id])}
                </NavLink>
              </li>
            ))}
          </List>
        </Nav>

        <Actions>
          <IconBtn as="a" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={t(UI.a11y.github)}>
            <FaGithub />
          </IconBtn>
          <TextBtn type="button" onClick={() => setLang(lang === "en" ? "pl" : "en")} aria-label={t(UI.a11y.switchLang)} lang={lang === "en" ? "pl" : "en"}>
            {lang === "en" ? "PL" : "EN"}
          </TextBtn>
          <IconBtn type="button" onClick={toggle} aria-label={t(UI.a11y.switchTheme)}>
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </IconBtn>
          <Hamburger type="button" onClick={() => setIsOpen((o) => !o)} aria-expanded={isOpen} aria-controls="main-menu" aria-label={t(UI.a11y.menu)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </Hamburger>
        </Actions>
      </Bar>
    </Header>
  );
};

export default Navbar;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--nav-h);
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
`;

const Bar = styled(Container)`
  height: 100%;
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const Brand = styled.a`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-weight: 700;
  text-decoration: none;
  color: var(--accent);
`;

const Nav = styled.nav`
  margin-left: auto;
`;

const List = styled.ul`
  display: flex;
  gap: 0.25rem;

  @media (max-width: 860px) {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    padding: 0.5rem 1.5rem 1rem;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    /* visibility removes closed menu items from the tab order */
    visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    transition: opacity 0.2s, visibility 0.2s;
  }
`;

const NavLink = styled.a`
  display: block;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.92rem;
  font-weight: 500;
  text-decoration: none;
  color: ${({ $active }) => ($active ? "var(--accent)" : "var(--text-muted)")};
  transition: color 0.2s;

  &:hover { color: var(--text); }

  @media (max-width: 860px) {
    padding: 0.85rem 0;
    font-size: 1rem;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  @media (max-width: 860px) {
    margin-left: auto;
  }
`;

const iconBtnBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  height: 40px;
  padding: 0 0.5rem;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--text-muted);
  cursor: pointer;
  text-decoration: none;
  transition: color 0.2s;
  &:hover { color: var(--text); }
`;

const IconBtn = styled.button`
  ${iconBtnBase}
  font-size: 1.1rem;
`;

const TextBtn = styled.button`
  ${iconBtnBase}
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.85rem;
  font-weight: 600;
`;

const Hamburger = styled(IconBtn)`
  display: none;
  @media (max-width: 860px) {
    display: inline-flex;
  }
`;
