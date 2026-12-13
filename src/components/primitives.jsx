import styled, { css } from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

export const Tag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  padding: 0.2rem 0.55rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--text-muted);
  background: var(--bg);
  white-space: nowrap;
`;

const buttonCss = css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.25rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid var(--accent);
  transition: background-color 0.2s, color 0.2s;
  ${({ $variant }) =>
    $variant === "secondary"
      ? css`
          background: transparent;
          color: var(--accent);
          &:hover { background: color-mix(in srgb, var(--accent) 12%, transparent); }
        `
      : css`
          background: var(--accent);
          color: var(--on-accent);
          &:hover { background: color-mix(in srgb, var(--accent) 85%, var(--text)); }
        `}
`;

export const ButtonLink = styled.a`${buttonCss}`;
export const Button = styled.button`${buttonCss}`;

const BADGES = {
  commercial: css`background: var(--accent); color: var(--on-accent); border: 1px solid var(--accent);`,
  academic: css`color: var(--accent-2); border: 1px solid var(--accent-2);`,
  personal: css`color: var(--accent); border: 1px solid var(--accent);`,
  learning: css`color: var(--text-muted); border: 1px dashed var(--text-muted);`,
};

const BadgeBase = styled.span`
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  white-space: nowrap;
  ${({ $source }) => BADGES[$source]}
`;

export const SourceBadge = ({ source }) => {
  const { t } = useLocale();
  return <BadgeBase $source={source}>{t(UI.source[source])}</BadgeBase>;
};
