import { aboutData } from "../data/aboutData";
import { t } from "../utils/i18n";
import SectionHead from "./SectionHead";
import Typewriter from "./Typewriter";

function About({ language }) {
  const data = aboutData;

  return (
    <section id="about" className="section about alt">
      <div className="about-grid">
        <SectionHead label={data.label} title={data.title} language={language} />
        <div className="about-text">
          {data.paragraphs.map((p, i) => (
            <p key={i} className="reveal" style={{ "--d": `${i * 120}ms` }}>{t(p, language)}</p>
          ))}
        </div>
      </div>

      <h3 className="subhead reveal">{t(data.processLabel, language)}</h3>
      <ol className="process">
        {data.process.map((p, i) => (
          <li key={i} className="process-step reveal" style={{ "--d": `${i * 110}ms` }}>
            <span className="process-index mono">0{i + 1}</span>
            <Typewriter key={t(p, language)} as="h4" text={t(p, language)} delay={300 + i * 250} speed={45} />
            <p>{language === "IND" ? p.descId : p.descEn}</p>
            <span className="process-progress" />
          </li>
        ))}
      </ol>
    </section>
  );
}

export default About;
