import { useEffect, useRef, useState } from "react";

export function UndergroundContact({
  profileName,
  contact,
  reducedMotion,
  onCopyEmail,
}) {
  const sectionRef = useRef(null);
  const darkRef = useRef(null);
  const rafRef = useRef(0);
  const coordsRef = useRef({ x: 0, y: 0 });
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    coordsRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        if (darkRef.current) {
          darkRef.current.style.setProperty("--mx", `${coordsRef.current.x}px`);
          darkRef.current.style.setProperty("--my", `${coordsRef.current.y}px`);
        }
      });
    }
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    const notify = () => onCopyEmail?.("Email copied!");
    const fallback = () => {
      const textarea = document.createElement("textarea");
      textarea.value = contact.email;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore clipboard fallback error
      }
      textarea.remove();
      notify();
    };

    if (navigator.clipboard) {
      navigator.clipboard.writeText(contact.email).then(notify, fallback);
    } else {
      fallback();
    }
  };

  const handleLaunchTop = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    setTimeout(() => setLaunching(false), 1600);
  };

  const cards = [
    {
      label: "Email · click to copy",
      value: contact.email,
      href: `mailto:${contact.email}`,
      isCopy: true,
    },
    {
      label: "Instagram",
      value: contact.instagram
        .replace("https://www.", "")
        .replace("https://", ""),
      href: contact.instagram,
    },
    {
      label: "LinkedIn",
      value: contact.linkedin
        .replace("https://www.", "")
        .replace("https://", ""),
      href: contact.linkedin,
    },
    {
      label: "GitHub",
      value: contact.github.replace("https://", ""),
      href: contact.github,
    },
  ];

  return (
    <section
      id="under"
      ref={sectionRef}
      data-alt="-20 m"
      data-name="Underground"
      onPointerMove={handlePointerMove}
    >
      <div className="st" style={{ top: "12%" }} />
      <div
        className="st"
        style={{ top: "30%", background: "rgba(80,55,35,.12)", height: "14%" }}
      />
      <div
        className="st"
        style={{ top: "58%", height: "12%", background: "rgba(30,22,16,.35)" }}
      />
      <div className="st" style={{ top: "80%" }} />

      <svg
        className="fo"
        style={{ left: "6%", top: "38%", width: "110px" }}
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <path d="M50 50c4-5 10-3 10 3s-9 11-18 5-6-23 8-27 33 4 33 24-18 36-42 32S4 62 8 40" />
      </svg>
      <svg
        className="fo"
        style={{
          right: "8%",
          top: "30%",
          width: "130px",
          transform: "rotate(18deg)",
        }}
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <path d="M50 95C48 60 52 30 50 5M50 80l-22-14M50 80l22-14M50 62l-20-14M50 62l20-14M50 44l-16-12M50 44l16-12M50 28l-10-9M50 28l10-9" />
      </svg>
      <svg
        className="fo"
        style={{ left: "40%", top: "64%", width: "140px" }}
        viewBox="0 0 100 70"
        aria-hidden="true"
      >
        <ellipse cx="50" cy="35" rx="40" ry="28" />
        <path d="M50 7v56M32 11q-4 24 0 48M68 11q4 24 0 48M18 22q-2 14 0 26M82 22q2 14 0 26" />
      </svg>
      <svg
        className="fo"
        style={{
          right: "12%",
          top: "76%",
          width: "150px",
          transform: "rotate(-22deg)",
        }}
        viewBox="0 0 120 40"
        aria-hidden="true"
      >
        <path d="M22 14a9 9 0 1 0-10 8 9 9 0 1 0 10 6M98 14a9 9 0 1 1 10 8 9 9 0 1 1-10 6M22 20h76v8H22z" />
      </svg>

      <div className="dk" ref={darkRef} />

      <div className="wrap">
        <span className="lab">Contact</span>
        <h2>{contact.headline}</h2>
        <p className="sub-copy" style={{ maxWidth: "520px" }}>
          {contact.subtitle}
        </p>

        <div className="cg">
          {cards.map((card) =>
            card.href ? (
              <a
                key={card.label}
                className="cd glass"
                href={card.href}
                target={card.isCopy ? undefined : "_blank"}
                rel={card.isCopy ? undefined : "noopener noreferrer"}
                onClick={card.isCopy ? handleCopyEmail : undefined}
              >
                <small>{card.label}</small>
                <b>{card.value}</b>
              </a>
            ) : (
              <div key={card.label} className="cd glass">
                <small>{card.label}</small>
                <b>{card.value}</b>
              </div>
            ),
          )}
        </div>

        <div className="bar">
          <span>© 2026 {profileName}</span>
          <button
            type="button"
            className={`btn${launching ? " go" : ""}`}
            onClick={handleLaunchTop}
          >
            <span className="rk">🚀</span> Launch Back to the Top ↑
          </button>
        </div>
      </div>
    </section>
  );
}
