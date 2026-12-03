import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, as: Tag = "div", delay = 0, className = "", once = true, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Browsers without IntersectionObserver: show immediately.
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight - 40 && r.bottom > 0;
    };

    // Reveal whatever is already on screen (covers a tab that was hidden on load).
    if (inView()) setShown(true);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            if (once) io.unobserve(entry.target);
          } else if (!once) {
            setShown(false);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);

    // A hidden page never delivers intersections; re-check when it wakes up.
    const onVisible = () => {
      if (document.visibilityState === "visible" && inView()) setShown(true);
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [once]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
