import { useEffect, useRef, useState } from "react";

// Teks "diketik" huruf demi huruf saat terlihat di layar.
// Ruangnya sudah dipesan dari awal (teks bayangan), jadi layout tidak loncat.
// Untuk mengulang ketikan saat teks berubah, beri prop key={text} dari parent.
function Typewriter({ text, as, speed = 28, delay = 0, className = "" }) {
  const Tag = as || "span";
  const ref = useRef(null);
  const [count, setCount] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? text.length
      : 0
  );
  const done = count >= text.length;

  useEffect(() => {
    const el = ref.current;
    if (!el || done) return;
    let timer;
    let interval;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = setTimeout(() => {
        interval = setInterval(() => {
          setCount((c) => {
            if (c + 1 >= text.length) clearInterval(interval);
            return c + 1;
          });
        }, speed);
      }, delay);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <Tag ref={ref} className={`tw ${className} ${done ? "tw-done" : ""}`} aria-label={text}>
      <span className="tw-ghost" aria-hidden="true">{text}</span>
      <span className="tw-live" aria-hidden="true">
        {text.slice(0, count)}
        <span className="tw-caret" />
      </span>
    </Tag>
  );
}

export default Typewriter;
