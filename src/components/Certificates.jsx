import { useRef, useState } from "react";
import { certificatesData } from "../data/certificatesData";
import SectionHead from "./SectionHead";
import { formatDate } from "../utils/experienceHelper";

// Jumlah sertifikat per halaman. Lebih dari ini -> muncul Prev/Next + Show all.
const PER_PAGE = 4;

// Berlaku sampai akhir bulan end_date
function isExpired(end_date) {
  if (!end_date) return false;
  const [y, m] = end_date.split("-").map(Number);
  return new Date() >= new Date(y, m, 1);
}

function Certificates({ language }) {
  const data = certificatesData;
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(0);
  const [touched, setTouched] = useState(false); // sudah klik prev/next/show -> kartu baru pakai animasi pop
  const ref = useRef(null);

  if (!data.list.length) return null;

  const list = data.list
    .map((c) => ({ ...c, expired: isExpired(c.end_date) }))
    .sort((a, b) => {
      if (a.expired !== b.expired) return a.expired ? 1 : -1;
      const diff = (b.start_date || "").localeCompare(a.start_date || "");
      return diff !== 0 ? diff : (b.id || 0) - (a.id || 0);
    });

  const isID = language === "IND";
  const paged = list.length > PER_PAGE;
  const pages = Math.ceil(list.length / PER_PAGE);
  const cur = Math.min(page, pages - 1);
  const visible = showAll || !paged ? list : list.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);

  const goTo = (n) => { setTouched(true); setPage((n + pages) % pages); };
  const toggle = () => {
    setTouched(true);
    if (showAll) {
      setPage(0);
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setShowAll(!showAll);
  };

  return (
    <section id="certificates" className="section certificates alt" ref={ref}>
      <SectionHead label={data.label} title={data.title} language={language} />

      <div className="cert-grid" key={showAll ? "all" : `p${cur}`}>
        {visible.map((c, i) => {
          const Tag = c.link ? "a" : "div";
          const linkProps = c.link ? { href: c.link, target: "_blank", rel: "noopener noreferrer" } : {};
          const start = formatDate(c.start_date, language);
          const end = formatDate(c.end_date, language);
          return (
            <Tag key={c.id || c.name} className={`cert-card ${touched ? "cert-pop" : "reveal"}`} style={{ "--d": `${i * 70}ms` }} {...linkProps}>
              <div className="cert-img">
                {c.expired && <span className="cert-expired">{isID ? "Kadaluwarsa" : "Expired"}</span>}
                {c.img && <img src={c.img} alt={c.name} loading="lazy" />}
              </div>
              <h4>{c.name}</h4>
              {start && <span className="cert-date mono">{end ? `${start} — ${end}` : start}</span>}
            </Tag>
          );
        })}
      </div>

      {paged && (
        <div className="cert-nav">
          {!showAll && (
            <div className="cert-pager">
              <button type="button" className="pager-btn" onClick={() => goTo(cur - 1)} aria-label={isID ? "Sebelumnya" : "Previous"}>‹</button>
              <div className="pager-dots">
                {Array.from({ length: pages }, (_, n) => (
                  <button
                    key={n} type="button"
                    className={`pager-dot ${n === cur ? "active" : ""}`}
                    onClick={() => goTo(n)}
                    aria-label={`${isID ? "Halaman" : "Page"} ${n + 1}`}
                  />
                ))}
              </div>
              <span className="pager-count mono">{cur + 1} / {pages}</span>
              <button type="button" className="pager-btn" onClick={() => goTo(cur + 1)} aria-label={isID ? "Berikutnya" : "Next"}>›</button>
            </div>
          )}
          <button type="button" className="btn btn-outline" onClick={toggle}>
            {showAll
              ? (isID ? "Tampilkan Lebih Sedikit" : "Show Less")
              : (isID ? `Lihat Semua (${list.length})` : `Show All (${list.length})`)}
          </button>
        </div>
      )}
    </section>
  );
}

export default Certificates;
