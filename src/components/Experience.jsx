import { experienceData } from "../data/experienceData";
import { t } from "../utils/i18n";
import SectionHead from "./SectionHead";
import Typewriter from "./Typewriter";
import { formatDate, calculateJobDuration, sortJobs, groupJobsByCompany } from "../utils/experienceHelper";

function Period({ item, language }) {
  const start = formatDate(item.start_date, language);
  const end = item.end_date ? formatDate(item.end_date, language) : (language === "IND" ? "Sekarang" : "Present");
  return <span className="exp-period mono">{start} — {end}</span>;
}

function Experience({ language }) {
  const data = experienceData;
  const groups = groupJobsByCompany(sortJobs(data.jobs));

  return (
    <section id="experience" className="section experience alt">
      <SectionHead label={data.label} title={data.title} language={language} />

      <div className="timeline">
        {groups.map((g, gi) => {
          const current = !g.end_date;
          const multi = g.roles.length > 1;
          return (
            <article key={g.company} className={`exp-item reveal ${current ? "current" : ""}`} style={{ "--d": `${gi * 100}ms` }}>
              <div className="exp-side">
                <span className="exp-dot" />
                <span className="exp-duration mono">{calculateJobDuration(g, language)}</span>
              </div>
              <div className="exp-body">
                <h3 className="exp-company">{g.company}</h3>
                {g.roles[0].location && <span className="exp-location">{g.roles[0].location}</span>}
                {g.roles.find((r) => r.domain) && (
                  <span className="exp-domain">{t(g.roles.find((r) => r.domain).domain, language)}</span>
                )}

                {g.roles.map((job) => (
                  <div key={job.id} className={`exp-role ${multi ? "multi" : ""}`}>
                    <div className="exp-role-head">
                      <Typewriter key={t(job.role, language)} as="h4" text={t(job.role, language)} delay={250} speed={40} />
                      {!job.end_date && <span className="now">{language === "IND" ? "Sekarang" : "Present"}</span>}
                    </div>
                    <Period item={job} language={language} />
                    {job.points?.length > 0 && (
                      <ul>{job.points.map((p, i) => <li key={i} style={{ "--i": i }}>{t(p, language)}</li>)}</ul>
                    )}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;
