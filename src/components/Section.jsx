import styled from "styled-components";
import { Container } from "./primitives";

const Wrap = styled.section`
  padding: clamp(4rem, 9vw, 6.5rem) 0;
  border-top: 1px solid var(--border);
  scroll-margin-top: var(--nav-h);
`;

const Title = styled.h2`
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 2.5rem;
`;

/** Shared section shell: landmark, heading and anchor offset for the sticky navbar. */
const Section = ({ id, title, children }) => (
  <Wrap id={id} aria-labelledby={`${id}-title`}>
    <Container>
      <Title id={`${id}-title`}>{title}</Title>
      {children}
    </Container>
  </Wrap>
);

export default Section;
