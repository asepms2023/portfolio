import { experienceData } from "../data/experienceData";
import {
  formatDate,
  calculateJobDuration,
  groupJobsByCompany
} from "../utils/experienceHelper";

function Experience({ language }) {

  const data = experienceData;

  // 🔥 SORTING
  const sortedJobs = [...data.jobs].sort((a, b) => {

    const aCurrent = !a.end_date;
    const bCurrent = !b.end_date;

    if (aCurrent && !bCurrent) return -1;
    if (!aCurrent && bCurrent) return 1;

    const dateA = a.start_date ? new Date(a.start_date + "-01") : new Date(0);
    const dateB = b.start_date ? new Date(b.start_date + "-01") : new Date(0);

    return dateB - dateA;
  });

  return (
    <section id="experience">

      <div className="section-label">
        {language === "IND" ? data.label.id : data.label.en}
      </div>

      <div className="section-title">
        {language === "IND" ? data.title.id : data.title.en}
      </div>

      <div className="divider-line"></div>

      <div className="timeline">

        {groupJobsByCompany(sortedJobs).map((group) => {

          const presentLabel = language === "IND" ? "Sekarang" : "Present";

          const renderPeriod = (item) => {
            const start = formatDate(item.start_date, language);
            const end = item.end_date
              ? formatDate(item.end_date, language)
              : presentLabel;
            return `${start} - ${end}`;
          };

          // 1 jabatan: tampilan lama
          if (group.roles.length === 1) {
            const job = group.roles[0];
            return (
              <div className="timeline-item" key={job.id}>
                <div className="exp-role">{job.role}</div>
                <div className="exp-company">{job.company}</div>
                <span className="exp-year">{renderPeriod(job)}</span>
                <div className="exp-duration">
                  {calculateJobDuration(job, language)}
                </div>
              </div>
            );
          }

          // >1 jabatan di perusahaan yang sama: digabung
          return (
            <div className="timeline-item" key={group.company}>
              <div className="exp-company exp-company-head">{group.company}</div>
              <div className="exp-duration">
                {calculateJobDuration(group, language)}
              </div>

              <div className="exp-roles">
                {group.roles.map((job) => (
                  <div className="exp-role-item" key={job.id}>
                    <div className="exp-role">{job.role}</div>
                    <span className="exp-year">{renderPeriod(job)}</span>
                    <div className="exp-duration">
                      {calculateJobDuration(job, language)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );

        })}

      </div>

    </section>
  );
}

export default Experience;