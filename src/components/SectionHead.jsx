import { t } from "../utils/i18n";

// Judul section gaya lama: label kecil, judul, garis pendek di bawahnya
function SectionHead({ label, title, lead, language, center = false }) {
  return (
    <div className={`section-head ${center ? "center-head" : ""}`}>
      <div className="label reveal">{t(label, language)}</div>
      <h2 className="title reveal">{t(title, language)}</h2>
      <div className="divider-line reveal" />
      {lead && <p className="lead reveal">{t(lead, language)}</p>}
    </div>
  );
}

export default SectionHead;
