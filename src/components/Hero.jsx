import { useEffect, useState } from "react";
import { heroData } from "../data/heroData";
import { profileData } from "../data/profileData";
import { experienceData } from "../data/experienceData";
import { calculateExperience } from "../utils/experienceHelper";
import { t } from "../utils/i18n";
import { getSocials } from "../utils/socials";
import Icon from "./Icon";

// Kartu dekoratif: ilustrasi tampilan cube TM1 (baris = akun, kolom = periode).
// Nilainya acak dan berganti otomatis — bukan data asli.
function ModelCard({ language }) {
  const card = heroData.modelCard;
  const cols = 6;
  const make = () => card.rows.map(() => Array.from({ length: cols }, () => 30 + Math.random() * 70));
  const [bars, setBars] = useState(make);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setBars(make()), 1800);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="model-card" aria-hidden="true">
      <div className="model-head">
        <span className="model-dots"><i /><i /><i /></span>
        <span>{t(card.title, language)}</span>
      </div>
      <div className="model-grid">
        {card.rows.map((r, ri) => (
          <div className="model-row" key={r}>
            <span className="model-label">{r}</span>
            {bars[ri].map((h, ci) => (
              <span className="model-cell" key={ci}>
                <span className="model-bar" style={{ width: `${h}%`, transitionDelay: `${(ri * cols + ci) * 25}ms` }} />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="model-foot"><span className="ok-dot" /> {t(card.status, language)}</div>
    </div>
  );
}

function Hero({ language }) {
  const data = heroData;
  const { expValue } = calculateExperience(experienceData.jobs);
  const socials = getSocials(["email", "github", "linkedin", "whatsapp"]);
  const cv = t(profileData.cv, language);

  // Nama dipecah per kata untuk animasi muncul
  const nameParts = [
    { text: data.name.prefix, cls: "" },
    ...data.name.highlight.split(" ").map((w) => ({ text: w, cls: "name-highlight" })),
    ...data.name.rest.split(" ").map((w) => ({ text: w, cls: "" }))
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-glow2" aria-hidden="true" />
      <div className="grid-bg" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-text">
          <p className="greeting reveal">{t(data.greeting, language)}</p>

          <h1 className="hero-name" aria-label={`${data.name.prefix} ${data.name.highlight} ${data.name.rest}`}>
            {nameParts.map((p, i) => (
              <span key={i}>
                <span className="word" aria-hidden="true">
                  <span className={`word-inner ${p.cls}`} style={{ "--i": i }}>{p.text}</span>
                </span>{" "}
              </span>
            ))}
          </h1>

          <p className="subtitle reveal" style={{ "--d": "450ms" }}>
            {t(data.subtitle.first, language)}
            <br />
            {t(data.subtitle.second, language)}
          </p>

          <div className="hero-btns reveal" style={{ "--d": "600ms" }}>
            <a href="#contact" className="btn btn-primary">
              {t(data.buttons.contact, language)}
            </a>
            <a href="#work" className="btn btn-outline">
              {t(data.buttons.work, language)} <Icon name="arrow" />
            </a>
            {cv && (
              <a href={cv} className="btn btn-outline" download>
                <Icon name="download" /> {t(data.buttons.cv, language)}
              </a>
            )}
          </div>

          <div className="social-row reveal" style={{ "--d": "750ms" }}>
            {socials.map((s) => (
              <a key={s.type} href={s.href} target={s.type === "email" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={s.label} className="social-icon">
                <Icon name={s.type} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-photo reveal" style={{ "--d": "250ms" }}>
          <div className="photo-wrapper">
            <div className="photo-bg-shape" />
            <div className="photo-placeholder">
              <img src={profileData.photos.main} alt={profileData.name} className="profile-photo profile-main" />
              {profileData.photos.hover && (
                <img src={profileData.photos.hover} alt="" aria-hidden="true" className="profile-photo profile-hover" />
              )}
            </div>

            <div className="badge-floating">
              <span className="badge-num">{expValue}</span>
              <span>{t(data.exp, language)}</span>
            </div>

            <ModelCard language={language} />
          </div>
        </div>
      </div>

      <div className="pipeline reveal" style={{ "--d": "900ms" }} aria-hidden="true">
        {data.pipeline.map((step, i) => (
          <div className="pipe-step" key={step}>
            <span className="pipe-node">{step}</span>
            {i < data.pipeline.length - 1 && (
              <span className="pipe-link"><span className="pipe-packet" style={{ animationDelay: `${i * 0.45}s` }} /></span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
