import { useState } from "react";
import { experienceData } from "../data/experienceData";
import { t } from "../utils/i18n";
import SectionHead from "./SectionHead";
import Typewriter from "./Typewriter";
import { formatDate, calculateJobDuration, sortJobs, groupJobsByCompany } from "../utils/experienceHelper";

// Jumlah poin yang tampil sebelum tombol "Show more".
const VISIBLE_POINTS = 3;

function Period({ item, language }) {
  const start = formatDate(item.start_date, language);
  const end = item.end_date ? formatDate(item.end_date, language) : (language === "IND" ? "Sekarang" : "Present");
  return <span className="exp-period mono">{start} — {end}</span>;
}

// Daftar poin: tampil 3 dulu, sisanya lewat tombol Show more / Show less.
function Points({ points, language }) {
  const [all, setAll] = useState(false);
  const extra = points.length - VISIBLE_POINTS;
  const shown = all || extra <= 0 ? points : points.slice(0, VISIBLE_POINTS);
  const isID = language === "IND";

  return (
    <>
      <ul>
        {shown.map((p, i) => (
          <li key={i} className={i >= VISIBLE_POINTS ? "point-extra" : ""} style={{ "--i": i, "--j": i - VISIBLE_POINTS }}>
            {t(p, language)}
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button type="button" className="points-toggle mono" onClick={() => setAll((v) => !v)} aria-expanded={all}>
          {all
            ? (isID ? "Tampilkan lebih sedikit ↑" : "Show less ↑")
            : (isID ? `Tampilkan lagi (+${extra}) ↓` : `Show more (+${extra}) ↓`)}
        </button>
      )}
    </>
  );
}

// defaultOpen: hanya pengalaman PALING ATAS (terbaru) yang terbuka saat halaman dimuat.
function ExpItem({ g, gi, language, defaultOpen }) {
  const current = !g.end_date;
  const multi = g.roles.length > 1;
  const hasPoints = g.roles.some((r) => r.points?.length > 0);
  const [open, setOpen] = useState(defaultOpen && hasPoints);
  const domainRole = g.roles.find((r) => r.domain);
  const isID = language === "IND";

  return (
    // className tidak boleh diubah lewat state (bisa menghapus is-visible) -> pakai data-open
    <article className={`exp-item reveal ${current ? "current" : ""}`} data-open={open} style={{ "--d": `${gi * 100}ms` }}>
      <div className="exp-side">
        <span className="exp-dot" />
        <span className="exp-duration mono">{calculateJobDuration(g, language)}</span>
      </div>
      <div className="exp-body">
        <button
          type="button"
          className="exp-head"
          onClick={() => setOpen((v) => !v)}
          disabled={!hasPoints}
          aria-expanded={open}
          title={hasPoints ? (open ? (isID ? "Tutup deskripsi" : "Hide description") : (isID ? "Lihat deskripsi" : "Show description")) : undefined}
        >
          <span className="exp-head-text">
            <span className="exp-company">{g.company}</span>
            {g.roles[0].location && <span className="exp-location">{g.roles[0].location}</span>}
            {domainRole && <span className="exp-domain">{t(domainRole.domain, language)}</span>}
          </span>
          {hasPoints && <span className="exp-chevron" aria-hidden="true">▾</span>}
        </button>

        {g.roles.map((job) => (
          <div key={job.id} className={`exp-role ${multi ? "multi" : ""}`}>
            <div className="exp-role-head">
              <Typewriter key={t(job.role, language)} as="h4" text={t(job.role, language)} delay={250} speed={40} />
              {!job.end_date && <span className="now">{isID ? "Sekarang" : "Present"}</span>}
            </div>
            <Period item={job} language={language} />
            {job.points?.length > 0 && (
              <div className="exp-points">
                <div className="exp-points-inner">
                  <Points points={job.points} language={language} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </article>
  );
}

function Experience({ language }) {
  const data = experienceData;
  const groups = groupJobsByCompany(sortJobs(data.jobs));

  return (
    <section id="experience" className="section experience alt">
      <SectionHead label={data.label} title={data.title} language={language} />
      <div className="timeline">
        {groups.map((g, gi) => (
          <ExpItem key={g.company} g={g} gi={gi} language={language} defaultOpen={gi === 0} />
        ))}
      </div>
    </section>
  );
}

export default Experience;
