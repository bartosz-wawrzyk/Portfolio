import styled, { keyframes } from "styled-components";
import { useLocale } from "../context/locale";
import { UI } from "../content/ui";
import { dataFlow } from "../content/profile";
import { SourceBadge } from "./primitives";

const SOURCES = ["commercial", "academic", "personal", "learning"];

const DataFlowDiagram = () => {
  const { t } = useLocale();
  return (
    <Figure>
      <Steps aria-label={t(UI.a11y.flow)}>
        {dataFlow.map((step) => (
          <Step key={step.id}>
            <StepLabel>{t(step.label)}</StepLabel>
            <Badges>
              {step.sources.map((s) => (
                <SourceBadge key={s} source={s} />
              ))}
            </Badges>
          </Step>
        ))}
      </Steps>
      <Legend>
        <span>{t(UI.hero.flowLegend)}</span>
        {SOURCES.map((s) => (
          <SourceBadge key={s} source={s} />
        ))}
      </Legend>
    </Figure>
  );
};

export default DataFlowDiagram;

const flow = keyframes`
  from { background-position: 0 -200%; }
  to   { background-position: 0 200%; }
`;

const Figure = styled.figure`
  margin: 0;
  padding: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
`;

const Steps = styled.ol`
  display: flex;
  flex-direction: column;
`;

const Step = styled.li`
  position: relative;
  padding: 0.85rem 1rem;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  &:not(:last-child) { margin-bottom: 1.5rem; }

  /* Connector between stages; the moving gradient is the only ambient motion on the page. */
  &:not(:last-child)::after {
    content: "";
    position: absolute;
    left: 1.5rem;
    top: 100%;
    width: 2px;
    height: 1.5rem;
    background: linear-gradient(to bottom, var(--border) 0%, var(--accent) 50%, var(--border) 100%);
    background-size: 100% 200%;
    animation: ${flow} 3s linear infinite;
  }
`;

const StepLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.9rem;
  font-weight: 500;
`;

const Badges = styled.span`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`;

const Legend = styled.figcaption`
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--text-muted);
`;
