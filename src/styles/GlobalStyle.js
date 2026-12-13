import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root, :root[data-theme="dark"] {
    --bg: #0B1120;
    --surface: #111827;
    --border: #263244;
    --text: #F1F5F9;
    --text-muted: #94A3B8;
    --accent: #38BDF8;
    --accent-2: #2DD4BF;
    --on-accent: #04121c;
    color-scheme: dark;
  }
  :root[data-theme="light"] {
    --bg: #F8FAFC;
    --surface: #FFFFFF;
    --border: #E2E8F0;
    --text: #0F172A;
    --text-muted: #64748B;
    --accent: #0369A1;
    --accent-2: #0F766E;
    --on-accent: #FFFFFF;
    color-scheme: light;
  }
  :root { --nav-h: 64px; }

  *, *::before, *::after { box-sizing: border-box; }

  html { scroll-behavior: smooth; }
  /* Lock page scroll while a modal dialog is open. */
  html:has(dialog[open]) { overflow: hidden; }

  body {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.main};
    background-color: var(--bg);
    color: var(--text);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  a { color: inherit; }
  h1, h2, h3, h4, p, ul, ol { margin: 0; }
  ul, ol { padding: 0; list-style: none; }
  button { font: inherit; color: inherit; }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
