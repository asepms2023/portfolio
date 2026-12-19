import { contactData } from "../data/contactData";
import { profileData } from "../data/profileData";
import { t } from "../utils/i18n";
import { getSocials } from "../utils/socials";
import Icon from "./Icon";
import SectionHead from "./SectionHead";

function Contact({ language }) {
  const data = contactData;
  const socials = getSocials(["email", "linkedin", "whatsapp"]);
  const cv = t(profileData.cv, language);

  return (
    <section id="contact" className="section contact">
      <SectionHead label={data.label} title={data.title} language={language} center />

      <div className="contact-box">
        <p className="reveal">{t(data.description, language)}</p>

        <div className="contact-links">
          {socials.map((s, i) => (
            <a
              key={s.type}
              href={s.href}
              target={s.type === "email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`contact-link reveal type-${s.type}`}
              style={{ "--d": `${i * 90}ms` }}
            >
              <span className="contact-icon"><Icon name={s.type} /></span>
              <span className="contact-info">
                <span className="contact-type">{s.label}</span>
                <span className="contact-val">{s.text}</span>
              </span>
              <Icon name="external" className="contact-arrow" />
            </a>
          ))}
        </div>

        {cv && (
          <a href={cv} className="btn btn-primary" download>
            <Icon name="download" /> {language === "IND" ? "Unduh CV" : "Download CV"}
          </a>
        )}
      </div>
    </section>
  );
}

export default Contact;
