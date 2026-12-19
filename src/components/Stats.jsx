import { statsData } from "../data/statsData";
import { experienceData } from "../data/experienceData";
import { calculateExperience } from "../utils/experienceHelper";
import { useCountUp } from "../hooks/useCountUp";
import { t } from "../utils/i18n";

function Stat({ value, suffix, label, delay }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat reveal" ref={ref} style={{ "--d": delay }}>
      <strong className="mono">{n}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

function Stats({ language }) {
  const { expValue } = calculateExperience(experienceData.jobs);
  const years = parseInt(expValue, 10) || 0;

  return (
    <section className="stats-band" aria-label="Highlights">
      {statsData.map((s, i) => (
        <Stat
          key={i}
          value={s.value === "auto" ? years : s.value}
          suffix={s.suffix}
          label={t(s, language)}
          delay={`${i * 90}ms`}
        />
      ))}
    </section>
  );
}

export default Stats;
