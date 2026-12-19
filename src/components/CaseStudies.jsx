import { useEffect, useRef, useState } from "react";
import { caseStudiesData } from "../data/caseStudiesData";
import { t } from "../utils/i18n";
import Icon from "./Icon";
import SectionHead from "./SectionHead";
import Typewriter from "./Typewriter";

// Diagram alur: node menyala bergantian seperti data yang sedang mengalir
function Flow({ steps, language }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 1100);
    return () => clearInterval(id);
  }, [steps.length]);

  return (
    <div className="flow">
      {steps.map((s, i) => (
        <div className="flow-step" key={i} style={{ "--i": i }}>
          <span className={`flow-node ${i === active ? "on" : ""} ${i < active ? "passed" : ""}`}>
            <span className="flow-num mono">{i + 1}</span>
            {t(s, language)}
          </span>
          {i < steps.length - 1 && (
            <span className={`flow-link ${i < active ? "lit" : ""}`}><span className="flow-packet" style={{ animationDelay: `${i * 0.35}s` }} /></span>
          )}
        </div>
      ))}
    </div>
  );
}

function CaseStudies({ language }) {
  const data = caseStudiesData;
  const L = data.labels;
  const [activeId, setActiveId] = useState(data.list[0].id);
  const detailRef = useRef(null);
  const cs = data.list.find((c) => c.id === activeId);

  const open = (id) => {
    setActiveId(id);
    // di layar kecil, gulir ke detail
    if (window.innerWidth < 1100) {
      setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }
  };

  return (
    <section id="work" className="section work">
      <SectionHead label={data.label} title={data.title} lead={data.intro} language={language} />

      <div className={`work-grid ${cs ? "" : "closed"}`}>
        <div className="case-tabs reveal" role="tablist" aria-label={t(data.title, language)}>
          {data.list.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === activeId}
              className={`case-tab ${c.id === activeId ? "on" : ""}`}
              onClick={() => (c.id === activeId ? setActiveId(null) : open(c.id))}
            >
              <span className="case-index mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="case-tab-text">
                <small>{t(c.tag, language)}</small>
                <strong>{t(c.title, language)}</strong>
              </span>
              <span className="case-chevron" aria-hidden="true">›</span>
            </button>
          ))}
        </div>

        {cs && (
          <article className="case-detail" key={cs.id + language} role="tabpanel" ref={detailRef}>
            <button type="button" className="case-close" onClick={() => setActiveId(null)} aria-label={t(L.close, language)}>
              <span aria-hidden="true">×</span> {t(L.close, language)}
            </button>

            <div className="case-top">
              <span className={`badge ${cs.confidential ? "nda" : "own"}`}>
                <Icon name={cs.confidential ? "lock" : "user"} />
                {t(cs.confidential ? L.nda : L.personal, language)}
              </span>
              <span className="case-tag">{t(cs.tag, language)}</span>
            </div>

            <Typewriter as="h3" className="case-title" text={t(cs.title, language)} speed={22} />

            <div className="case-block">
              <h4>{t(L.context, language)}</h4>
              <Typewriter as="p" className="case-context" text={t(cs.context, language)} speed={9} delay={500} />
            </div>

            <div className="case-block">
              <h4>{t(L.flow, language)}</h4>
              <Flow steps={cs.flow} language={language} />
            </div>

            <div className="case-block">
              <h4>{t(L.approach, language)}</h4>
              <ul className="case-list">
                {cs.approach.map((a, i) => (
                  <li key={i} style={{ "--i": i }}>{t(a, language)}</li>
                ))}
              </ul>
            </div>

            <div className="case-block">
              <h4>{t(L.scope, language)}</h4>
              <div className="scope">
                {cs.scope.map((s, i) => (
                  <div className="scope-item" key={i} style={{ "--i": i }}>
                    <strong className="mono">{s.value}</strong>
                    <span>{t(s, language)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="case-foot">
              <div>
                <h4>{t(L.role, language)}</h4>
                <p>{t(cs.role, language)}</p>
              </div>
              <div>
                <h4>{t(L.stack, language)}</h4>
                <div className="chips">
                  {cs.stack.map((s, i) => <span key={s} className="chip" style={{ "--i": i }}>{s}</span>)}
                </div>
              </div>
            </div>

            {cs.link?.url && (
              <a href={cs.link.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline case-link">
                {t(cs.link.label, language)} <Icon name="external" />
              </a>
            )}
          </article>
        )}
      </div>
    </section>
  );
}

export default CaseStudies;
