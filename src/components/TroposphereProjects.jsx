import { useCallback, useEffect, useRef, useState } from 'react';

const PHASES = [
  { key: 'morning', label: 'Dawn' },
  { key: 'noon', label: 'Noon' },
  { key: 'sunset', label: 'Dusk' },
  { key: 'night', label: 'Night' },
];

const NIGHT_STARS = Array.from({ length: 34 }, (_, i) => ({
  cx: (i * 379) % 1200,
  cy: (i * 211) % 520,
  r: 1 + (i % 3) * 0.6,
  opacity: 0.35 + (i % 4) * 0.15,
}));

function ProjectPreview({ theme }) {
  if (theme === 'mobile') {
    return (
      <svg viewBox="0 0 220 140" aria-hidden="true">
        <rect x="10" y="12" width="132" height="116" rx="10" fill="rgba(255,255,255,.18)" />
        <circle cx="24" cy="24" r="3" fill="#fff" />
        <circle cx="34" cy="24" r="3" fill="#fff" opacity=".65" />
        <rect x="22" y="38" width="108" height="14" rx="5" fill="rgba(255,255,255,.45)" />
        <rect x="22" y="60" width="50" height="54" rx="6" fill="rgba(255,255,255,.26)" />
        <rect x="80" y="60" width="50" height="54" rx="6" fill="rgba(255,255,255,.2)" />
        <rect x="154" y="20" width="56" height="108" rx="12" fill="rgba(255,255,255,.25)" />
        <rect x="174" y="27" width="16" height="3" rx="1.5" fill="#fff" opacity=".7" />
        <rect x="162" y="38" width="40" height="24" rx="5" fill="rgba(255,255,255,.48)" />
        <rect x="162" y="68" width="40" height="18" rx="4" fill="rgba(255,255,255,.28)" />
        <rect x="162" y="92" width="40" height="24" rx="5" fill="rgba(255,255,255,.22)" />
      </svg>
    );
  }

  if (theme === 'voting') {
    return (
      <svg viewBox="0 0 220 140" aria-hidden="true">
        <rect x="14" y="12" width="192" height="116" rx="12" fill="rgba(255,255,255,.18)" />
        <rect x="28" y="26" width="90" height="12" rx="5" fill="rgba(255,255,255,.55)" />
        <rect x="28" y="48" width="48" height="64" rx="8" fill="rgba(255,255,255,.32)" />
        <rect x="86" y="48" width="48" height="64" rx="8" fill="rgba(255,255,255,.22)" />
        <rect x="144" y="48" width="48" height="64" rx="8" fill="rgba(255,255,255,.26)" />
        <circle cx="52" cy="70" r="10" fill="#fff" opacity=".6" />
        <circle cx="110" cy="70" r="10" fill="#fff" opacity=".4" />
        <circle cx="168" cy="70" r="10" fill="#fff" opacity=".4" />
        <rect x="38" y="92" width="28" height="8" rx="4" fill="#fff" opacity=".8" />
        <rect x="96" y="92" width="28" height="8" rx="4" fill="#fff" opacity=".45" />
        <rect x="154" y="92" width="28" height="8" rx="4" fill="#fff" opacity=".45" />
      </svg>
    );
  }

  if (theme === 'suite') {
    return (
      <svg viewBox="0 0 220 140" aria-hidden="true">
        <rect x="12" y="14" width="94" height="112" rx="10" fill="rgba(255,255,255,.22)" />
        <rect x="22" y="26" width="52" height="10" rx="4" fill="rgba(255,255,255,.55)" />
        <rect x="22" y="46" width="74" height="20" rx="5" fill="rgba(255,255,255,.32)" />
        <rect x="22" y="74" width="74" height="14" rx="4" fill="rgba(255,255,255,.24)" />
        <rect x="22" y="96" width="48" height="14" rx="4" fill="rgba(255,255,255,.2)" />
        <rect x="116" y="14" width="92" height="112" rx="10" fill="rgba(255,255,255,.16)" />
        <rect x="126" y="26" width="48" height="10" rx="4" fill="rgba(255,255,255,.5)" />
        <rect x="126" y="46" width="32" height="64" rx="5" fill="rgba(255,255,255,.28)" />
        <rect x="166" y="46" width="32" height="28" rx="5" fill="rgba(255,255,255,.36)" />
        <rect x="166" y="82" width="32" height="28" rx="5" fill="rgba(255,255,255,.22)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect x="10" y="10" width="200" height="120" rx="10" fill="rgba(255,255,255,.18)" />
      <circle cx="24" cy="22" r="3" fill="#fff" />
      <circle cx="34" cy="22" r="3" fill="#fff" opacity=".7" />
      <rect x="22" y="38" width="54" height="80" rx="6" fill="rgba(255,255,255,.28)" />
      <rect x="84" y="38" width="114" height="14" rx="5" fill="rgba(255,255,255,.5)" />
      <rect x="84" y="60" width="53" height="58" rx="6" fill="rgba(255,255,255,.28)" />
      <rect x="145" y="60" width="53" height="58" rx="6" fill="rgba(255,255,255,.2)" />
    </svg>
  );
}

function SkyLayers({ activePhase }) {
  return (
    <div id="skies" aria-hidden="true">
      <div className={`sky${activePhase === 'morning' ? ' on' : ''}`} data-t="morning">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="sm">
              <stop offset="0" stopColor="#fff6d6" />
              <stop offset=".4" stopColor="#ffd27a" />
              <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="170" cy="560" r="230" fill="url(#sm)" />
          <circle cx="170" cy="560" r="62" fill="#fff0b8" />
          <use href="#cloud" className="cl" x="520" y="120" width="300" fill="#fff" opacity=".9" />
          <use
            href="#cloud"
            className="cl"
            x="900"
            y="260"
            width="240"
            fill="#fff4ea"
            opacity=".85"
          />
          <use href="#cloud" className="cl" x="80" y="300" width="200" fill="#fff" opacity=".8" />
        </svg>
      </div>

      <div className={`sky${activePhase === 'noon' ? ' on' : ''}`} data-t="noon">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="sn">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".35" stopColor="#fff7b0" />
              <stop offset="1" stopColor="#fff7b0" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="600" cy="110" r="250" fill="url(#sn)" />
          <circle cx="600" cy="110" r="50" fill="#fffbe0" />
          <use href="#cloud" className="cl" x="120" y="200" width="280" fill="#fff" opacity=".95" />
          <use href="#cloud" className="cl" x="820" y="150" width="320" fill="#fff" opacity=".95" />
          <use href="#cloud" className="cl" x="480" y="360" width="220" fill="#fff" opacity=".8" />
        </svg>
      </div>

      <div className={`sky${activePhase === 'sunset' ? ' on' : ''}`} data-t="sunset">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ss">
              <stop offset="0" stopColor="#fff1c2" />
              <stop offset=".35" stopColor="#ff9d3c" />
              <stop offset="1" stopColor="#ff5a36" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="1000" cy="520" r="280" fill="url(#ss)" />
          <circle cx="1000" cy="520" r="64" fill="#ffd27a" />
          <use
            href="#cloud"
            className="cl"
            x="100"
            y="260"
            width="320"
            fill="#7a2a2f"
            opacity=".8"
          />
          <use
            href="#cloud"
            className="cl"
            x="620"
            y="160"
            width="280"
            fill="#5b2347"
            opacity=".85"
          />
          <use
            href="#cloud"
            className="cl"
            x="760"
            y="400"
            width="260"
            fill="#8c3a2c"
            opacity=".8"
          />
        </svg>
      </div>

      <div className={`sky${activePhase === 'night' ? ' on' : ''}`} data-t="night">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="mg">
              <stop offset="0" stopColor="#e6edff" stopOpacity=".5" />
              <stop offset="1" stopColor="#e6edff" stopOpacity="0" />
            </radialGradient>
            <mask id="mm">
              <rect width="1200" height="700" fill="#fff" />
              <circle cx="875" cy="140" r="52" fill="#000" />
            </mask>
          </defs>
          <circle cx="850" cy="150" r="170" fill="url(#mg)" />
          <circle cx="830" cy="150" r="52" fill="#f1f5ff" mask="url(#mm)" />
          {NIGHT_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#fff"
              opacity={star.opacity}
            />
          ))}
          <use
            href="#cloud"
            className="cl"
            x="150"
            y="300"
            width="300"
            fill="#0b1330"
            opacity=".9"
          />
          <use
            href="#cloud"
            className="cl"
            x="700"
            y="250"
            width="320"
            fill="#0a1029"
            opacity=".9"
          />
        </svg>
      </div>
    </div>
  );
}

export function TroposphereProjects({ projects, onNotify, onModalChange }) {
  const count = projects.length;
  const [index, setIndex] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [shotIndices, setShotIndices] = useState({});
  const [modalShotIdx, setModalShotIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState({});

  const sectionRef = useRef(null);
  const dialogRef = useRef(null);
  const dragStartRef = useRef(null);

  const phaseIndex = index % PHASES.length;
  const currentPhase = PHASES[phaseIndex].key;

  const goTo = useCallback(
    (nextIndex) => {
      setIndex(Math.max(0, Math.min(count - 1, nextIndex)));
    },
    [count]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject) {
      if (!dialog.open) dialog.showModal();
      onModalChange?.(true);
    } else {
      if (dialog.open) dialog.close();
      onModalChange?.(false);
    }
  }, [activeProject, onModalChange]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        activeProject ||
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
  }, [activeProject, goTo, index]);

  const handleLinkClick = (e, url, label) => {
    if (!url || url === '#') {
      e.preventDefault();
      onNotify?.(`${label} link coming soon`);
    }
  };

  return (
    <>
      <section
        id="tropo"
        ref={sectionRef}
        data-alt="8 km"
        data-name="Troposphere"
        data-time={currentPhase}
      >
        <SkyLayers activePhase={currentPhase} />

        <div className="wrap" id="prj">
          <span className="lab">Selected Work</span>
          <h2>Shipped, from dawn to dusk.</h2>

          <div className="pills" role="tablist" aria-label="Time of day project switcher">
            {PHASES.map((phase, i) => (
              <button
                key={phase.key}
                type="button"
                role="tab"
                aria-selected={phaseIndex === i}
                className={phaseIndex === i ? 'on' : ''}
                onClick={() => i < count && goTo(i)}
              >
                {phase.label}
              </button>
            ))}
          </div>

          <div
            className="vp2"
            onPointerDown={(e) => {
              dragStartRef.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (dragStartRef.current !== null && Math.abs(e.clientX - dragStartRef.current) > 50) {
                goTo(index + (e.clientX < dragStartRef.current ? 1 : -1));
              }
              dragStartRef.current = null;
            }}
            onPointerCancel={() => {
              dragStartRef.current = null;
            }}
          >
            <div className="tr" style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}>
              {projects.map((project, i) => {
                const gallery =
                  project.images?.length > 0
                    ? project.images
                    : project.image
                      ? [{ src: project.image, label: 'Preview' }]
                      : [];
                const activeShotIdx = shotIndices[project.title] ?? 0;
                const currentShot = gallery[activeShotIdx] ?? gallery[0];
                const shotKey = currentShot?.src ?? `${project.title}-${activeShotIdx}`;
                const hasImage = currentShot && !brokenImages[shotKey];

                return (
                  <div className="sl" key={project.title} aria-hidden={i !== index}>
                    <article className="pc glass">
                      <div className={`th${hasImage ? ' has-shot' : ''}`}>
                        {hasImage ? (
                          <img
                            src={currentShot.src}
                            alt={`${project.title} — ${currentShot.label}`}
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [shotKey]: true }))
                            }
                          />
                        ) : (
                          <ProjectPreview theme={project.theme} />
                        )}

                        <div className="th-bar">
                          {project.stat && <span className="th-stat">{project.stat}</span>}
                          {gallery.length > 1 && (
                            <div
                              className="th-switch"
                              onPointerDown={(e) => e.stopPropagation()}
                              onPointerUp={(e) => e.stopPropagation()}
                            >
                              {gallery.map((shot, sIdx) => (
                                <button
                                  key={shot.label}
                                  type="button"
                                  className={sIdx === activeShotIdx ? 'on' : ''}
                                  onClick={() =>
                                    setShotIndices((prev) => ({
                                      ...prev,
                                      [project.title]: sIdx,
                                    }))
                                  }
                                >
                                  {shot.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pb">
                        <span className="pb-sub">{project.subtitle}</span>
                        <h3>{project.title}</h3>
                        <p className="meta">
                          {project.role} · {project.year}
                        </p>
                        <p className="summary">{project.summary}</p>
                        <div>
                          {project.stack.map((tech) => (
                            <span className="tag" key={tech}>
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="pb-actions">
                          <button
                            type="button"
                            className="btn"
                            onClick={() => {
                              setModalShotIdx(activeShotIdx);
                              setActiveProject(project);
                            }}
                          >
                            Highlights
                          </button>
                          <a
                            className="btn"
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => handleLinkClick(e, project.demo, 'Live demo')}
                          >
                            Demo
                          </a>
                          <a
                            className="btn"
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => handleLinkClick(e, project.repo, 'Repository')}
                          >
                            Repo
                          </a>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="ctrl">
            <button
              type="button"
              className="ar"
              aria-label="Previous project"
              style={{ color: 'var(--fg)' }}
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
            >
              ←
            </button>
            <button
              type="button"
              className="ar"
              aria-label="Next project"
              style={{ color: 'var(--fg)' }}
              disabled={index === count - 1}
              onClick={() => goTo(index + 1)}
            >
              →
            </button>
            <span className="lab" style={{ margin: 0, color: 'var(--fg)' }}>
              {index + 1} / {count}
            </span>
          </div>
        </div>

        <svg className="hill" viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 90C140 30 280 40 420 80S700 130 880 70 1200 20 1440 80V170H0z"
            fill="#231c17"
          />
        </svg>
      </section>

      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setActiveProject(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveProject(null);
        }}
      >
        {activeProject && (() => {
          const modalGallery =
            activeProject.images?.length > 0
              ? activeProject.images
              : activeProject.image
                ? [{ src: activeProject.image, label: 'Preview' }]
                : [];
          const activeModalShot = modalGallery[modalShotIdx] ?? modalGallery[0];

          return (
            <>
              <h3>
                {activeProject.title} — {activeProject.subtitle}
              </h3>
              <p className="dlg-meta">
                {activeProject.role} · {activeProject.year}
                {activeProject.stat ? ` · ${activeProject.stat}` : ''}
              </p>

              {activeModalShot && (
                <div className="dlg-gallery">
                  <div className="dlg-shot">
                    <img
                      src={activeModalShot.src}
                      alt={`${activeProject.title} — ${activeModalShot.label}`}
                    />
                  </div>
                  {modalGallery.length > 1 && (
                    <div className="dlg-thumbs">
                      {modalGallery.map((shot, sIdx) => (
                        <button
                          key={shot.label}
                          type="button"
                          className={sIdx === modalShotIdx ? 'on' : ''}
                          onClick={() => setModalShotIdx(sIdx)}
                        >
                          {shot.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <ul>
                {activeProject.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div>
                {activeProject.stack.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="dlg-foot">
                <button type="button" className="btn" onClick={() => setActiveProject(null)}>
                  Close
                </button>
              </div>
            </>
          );
        })()}
      </dialog>
    </>
  );
}
