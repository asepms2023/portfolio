import { useRef } from "react";
import { techstackData } from "../data/techstackData";
import { SiPython } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbFileDescription, TbChartInfographic, TbPresentation, TbDatabase, TbSitemap } from "react-icons/tb";

// Ikon bawaan untuk skill yang tidak punya gambar (kunci = "icon" di techstackData)
const SKILL_ICONS = {
  doc: { Icon: TbFileDescription, color: "#0ea5e9" },
  epm: { Icon: TbChartInfographic, color: "#7c3aed" },
  training: { Icon: TbPresentation, color: "#f59e0b" },
  tm1py: { Icon: SiPython, color: "#3776ab" },
  plsql: { Icon: TbDatabase, color: "#c74634" },
  visio: { Icon: TbSitemap, color: "#3955a3" },
  vscode: { Icon: VscVscode, color: "#007acc" }
};
import { t } from "../utils/i18n";
import SectionHead from "./SectionHead";

function SkillIcon({ item, name }) {
  if (item.img) return <img src={item.img} alt="" loading="lazy" />;
  const ic = SKILL_ICONS[item.icon];
  if (ic) return <span className="skill-icon" style={{ color: ic.color }}><ic.Icon /></span>;
  return <span className="skill-mono">{name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}</span>;
}

// Kartu skill: saat kursor MASUK, chip berantakan lalu tersusun kembali (sekali saja).
// Bergantian: "pecah" (terlempar acak) dan "menumpuk" (berkumpul di tengah).
// Setelah tersusun animasi berhenti total; kursor keluar = tidak ada animasi.
function SkillCard({ cat, ci, language }) {
  const ref = useRef(null);
  const busy = useRef(false);
  const mode = useRef("stack");

  const play = () => {
    const card = ref.current;
    if (!card || busy.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    busy.current = true;
    card.classList.add("ready");
    mode.current = mode.current === "scatter" ? "stack" : "scatter";

    const chips = [...card.querySelectorAll(".skill")];
    const cr = card.getBoundingClientRect();

    chips.forEach((el) => {
      const r = el.getBoundingClientRect();
      let dx, dy, rot, op;
      if (mode.current === "stack") {
        dx = cr.left + cr.width / 2 - (r.left + r.width / 2) + (Math.random() - 0.5) * 24;
        dy = cr.top + cr.height * 0.6 - (r.top + r.height / 2) + (Math.random() - 0.5) * 16;
        rot = (Math.random() - 0.5) * 30;
        op = 1;
      } else {
        dx = (Math.random() - 0.5) * cr.width * 0.7;
        dy = (Math.random() - 0.5) * 140;
        rot = (Math.random() - 0.5) * 120;
        op = 0.3;
      }
      el.style.transition = "none";
      el.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(.85)`;
      el.style.opacity = op;
    });

    void card.offsetHeight; // paksa browser menerapkan posisi awal

    chips.forEach((el, i) => {
      const d = i * 45;
      el.style.transition = `transform .75s cubic-bezier(.34, 1.56, .64, 1) ${d}ms, opacity .5s ease ${d}ms`;
      el.style.transform = "";
      el.style.opacity = "";
    });

    setTimeout(() => {
      chips.forEach((el) => { el.style.transition = ""; });
      busy.current = false;
    }, 800 + chips.length * 45);
  };

  return (
    <div ref={ref} className="skill-card reveal" style={{ "--d": `${ci * 120}ms` }} onMouseEnter={play}>
      <h3><span className="mono">0{ci + 1}</span> {t(cat.title, language)}</h3>
      <div className="skill-items">
        {cat.items.map((item, i) => {
          const name = t(item.name, language);
          return (
            <span key={i} className="skill pop" style={{ "--d": `${250 + ci * 120 + i * 70}ms` }}>
              <SkillIcon item={item} name={name} />
              {name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function Skills({ language }) {
  const data = techstackData;
  // Semua item untuk pita berjalan (marquee)
  const all = data.categories.flatMap((c) => c.items).filter((i) => i.img || i.icon);

  return (
    <section id="skills" className="section skills">
      <SectionHead label={data.label} title={data.title} language={language} />

      <div className="skill-marquee reveal" aria-hidden="true">
        <div className="skill-track">
          {[0, 1].map((k) => (
            <div className="skill-track-group" key={k}>
              {all.map((item, i) => (
                <span className="marquee-pill" key={`${k}-${i}`}>
                  <SkillIcon item={item} name={t(item.name, language)} />
                  {t(item.name, language)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="skill-grid">
        {data.categories.map((cat, ci) => (
          <SkillCard key={ci} cat={cat} ci={ci} language={language} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
