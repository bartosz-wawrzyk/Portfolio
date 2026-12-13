// All colors are CSS variables (defined in GlobalStyle) so light/dark switching needs no re-render of styled-components.
export const theme = {
  colors: {
    background: "var(--bg)",
    surface: "var(--surface)",
    border: "var(--border)",
    textPrimary: "var(--text)",
    textSecondary: "var(--text-muted)",
    accent: "var(--accent)",
    accent2: "var(--accent-2)",
    onAccent: "var(--on-accent)",
  },
  fonts: {
    main: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace",
  },
};
