import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubSection from "./components/GitHubSection";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import { useDarkMode } from "./hooks/useDarkMode";

export default function App() {
  const { isDark, toggle } = useDarkMode();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-[#1B262C]" : "bg-[#BBE1FA]"
      }`}
    >
      <ScrollProgress isDark={isDark} />
      <Navbar isDark={isDark} toggleDark={toggle} />
      <main>
        <Hero isDark={isDark} />
        <About isDark={isDark} />
        <Skills isDark={isDark} />
        <Projects isDark={isDark} />
        <GitHubSection isDark={isDark} />
        <Education isDark={isDark} />
        <Certifications isDark={isDark} />
        <Contact isDark={isDark} />
      </main>
      <Footer isDark={isDark} />
      <BackToTop isDark={isDark} />
    </div>
  );
}
