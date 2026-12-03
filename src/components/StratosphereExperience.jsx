import { useCallback, useEffect, useRef, useState } from 'react';

export function StratosphereExperience({ experiences, reducedMotion, modalOpen }) {
  const count = experiences.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFlying, setIsFlying] = useState(false);
  const [jetX, setJetX] = useState(-20);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const dragStartRef = useRef(null);
  const flyTimerRef = useRef(null);

  const computeJetX = useCallback(
    (targetIdx) => {
      const track = trackRef.current;
      if (!track) return -20;
      const width = track.clientWidth;
      const ratio = count > 1 ? targetIdx / (count - 1) : 0;
      return 30 + (width - 60) * ratio - 50;
    },
    [count]
  );

  const goTo = useCallback(
    (nextIndex) => {
      const clamped = Math.max(0, Math.min(count - 1, nextIndex));
      if (clamped === index) return;

      const dir = clamped >= index ? 1 : -1;
      setDirection(dir);
      setIndex(clamped);
      setJetX(computeJetX(clamped));

      if (!reducedMotion) {
        setIsFlying(true);
        if (flyTimerRef.current) clearTimeout(flyTimerRef.current);
        flyTimerRef.current = setTimeout(() => setIsFlying(false), 750);
      }
    },
    [count, index, computeJetX, reducedMotion]
  );

  useEffect(() => {
    const syncPosition = () => setJetX(computeJetX(index));
    syncPosition();
    window.addEventListener('resize', syncPosition);
    return () => window.removeEventListener('resize', syncPosition);
  }, [index, computeJetX]);

  useEffect(() => {
    return () => {
      if (flyTimerRef.current) clearTimeout(flyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        modalOpen ||
        !/^Arrow(Left|Right)$/.test(e.key) ||
        /INPUT|TEXTAREA/.test(document.activeElement?.tagName ?? '')
      ) {
        return;
      }
      const rect = sectionRef.current?.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      if (rect && rect.top < mid && rect.bottom > mid) {
        goTo(index + (e.key === 'ArrowRight' ? 1 : -1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goTo, index, modalOpen]);

  const onPointerDown = (e) => {
    dragStartRef.current = e.clientX;
  };

  const onPointerUp = (e) => {
    if (dragStartRef.current !== null && Math.abs(e.clientX - dragStartRef.current) > 50) {
      goTo(index + (e.clientX < dragStartRef.current ? 1 : -1));
    }
    dragStartRef.current = null;
  };

  return (
    <section id="strato" ref={sectionRef} data-alt="30 km" data-name="Stratosphere">
      <div className="cir" style={{ left: '5%', top: '18%', width: '340px' }} />
      <div
        className="cir"
        style={{ right: '8%', top: '40%', width: '420px', animationDelay: '-8s' }}
      />
      <div className="hz" />

      <div className="wrap" id="exp">
        <span className="lab">Experience</span>
        <h2>Cruising altitude.</h2>

        <div className="track" ref={trackRef}>
          <div className="fp" />
          <div
            className={`jet${isFlying ? ' fly' : ''}`}
            style={{ transform: `translate3d(${jetX}px, 0, 0)` }}
          >
            <div
              className="fl"
              style={{
                transform: `scaleX(${direction}) rotate(${isFlying ? '-9deg' : '0deg'})`,
              }}
            >
              <div className="ct" />
              <div className="ab" />
              <svg viewBox="0 0 100 44" aria-hidden="true">
                <defs>
                  <linearGradient id="jb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="1" stopColor="#9fb4d6" />
                  </linearGradient>
                </defs>
                <path d="M30 22 8 6h14l24 14zM30 24 8 40h14l24-14z" fill="#7d93bb" />
                <path
                  d="M4 22C20 14 62 14 92 21c6 1 8 2 8 2s-2 1-8 2C62 32 20 30 4 22z"
                  fill="url(#jb)"
                />
                <path d="M70 19q14 1 22 3-8 1-22 1z" fill="#0ea5e9" />
                <path d="M40 20h18" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {experiences.map((exp, i) => (
            <button
              key={`${exp.title}-${exp.period}`}
              type="button"
              className={`wp${i === index ? ' on' : ''}`}
              aria-label={exp.title}
              style={{
                left: `calc(30px + (100% - 60px) * ${count > 1 ? i / (count - 1) : 0})`,
              }}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        <div
          className="vp2"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStartRef.current = null;
          }}
        >
          <div className="tr" style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}>
            {experiences.map((exp, i) => (
              <div className="sl" key={`${exp.title}-${exp.period}`} aria-hidden={i !== index}>
                <article className={`xc glass${exp.image ? ' has-img' : ''}`}>
                  <div className="xc-body">
                    <div className="xc-head">
                      <div>
                        <h3>{exp.title}</h3>
                        <p className="meta">
                          {exp.org} · {exp.period} · {exp.place}
                        </p>
                      </div>
                      {exp.tags?.length > 0 && (
                        <div>
                          {exp.tags.map((tag) => (
                            <span className="tag" key={tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <ul>
                      {exp.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  {exp.image && (
                    <div className="xc-media">
                      <img
                        src={exp.image}
                        alt={`${exp.title} — ${exp.org}`}
                        style={{ objectPosition: exp.imagePosition || 'center' }}
                      />
                    </div>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="ctrl">
          <button
            type="button"
            className="ar"
            aria-label="Previous experience"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            ←
          </button>
          <button
            type="button"
            className="ar"
            aria-label="Next experience"
            disabled={index === count - 1}
            onClick={() => goTo(index + 1)}
          >
            →
          </button>
          <span className="lab" style={{ margin: 0 }}>
            {index + 1} / {count}
          </span>
        </div>
      </div>
    </section>
  );
}
