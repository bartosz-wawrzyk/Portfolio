import styled from "styled-components";
import { LocaleProvider } from "./context/LocaleProvider";
import { useLocale } from "./context/locale";
import { UI } from "./content/ui";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";

const SkipLinkText = () => {
  const { t } = useLocale();
  return <SkipLink href="#main">{t(UI.a11y.skip)}</SkipLink>;
};

const App = () => (
  <LocaleProvider>
    <SkipLinkText />
    <Navbar />
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
    <Footer />
  </LocaleProvider>
);

export default App;

// Visible only on keyboard focus.
const SkipLink = styled.a`
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 200;
  padding: 0.6rem 1rem;
  background: var(--accent);
  color: var(--on-accent);
  border-radius: 6px;
  font-weight: 600;
  &:focus { top: 1rem; }
`;
