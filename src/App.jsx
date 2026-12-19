import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

function App() {
  // Default: English & dark mode
  const [language, setLanguage] = useState("ENG");
  const [theme, setTheme] = useState("dark");
  const [fading, setFading] = useState(false);

  useReveal([language]);

  const changeLanguage = (lang) => {
    if (lang === language) return;
    setFading(true);
    setTimeout(() => {
      setLanguage(lang);
      document.documentElement.lang = lang === "IND" ? "id" : "en";
      setFading(false);
    }, 180);
  };

  return (
    <div className={`app ${fading ? "lang-fade" : ""}`} data-theme={theme}>
      <Navbar language={language} setLanguage={changeLanguage} theme={theme} setTheme={setTheme} />
      <main>
        <Hero language={language} />
        <Stats language={language} />
        <About language={language} />
        <CaseStudies language={language} />
        <Experience language={language} />
        <Skills language={language} />
        <Certificates language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}

export default App;
