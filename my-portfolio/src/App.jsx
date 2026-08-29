import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import HowIWork from "./components/HowIWork";
import Certifications from "./components/Certifications";
import Changelog from "./components/Changelog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useReveal from "./hooks/useReveal";

function App() {
  useReveal();
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <HowIWork />
      <Certifications />
      <Changelog />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
