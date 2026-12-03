import { useMemo, useState } from 'react';
import { StackIcon } from './StackIcon';

function buildRockGeometry(seed) {
  const sides = 9;
  const points = [];
  for (let k = 0; k < sides; k++) {
    const angle = (k / sides) * Math.PI * 2;
    const radius = 28 + (Math.sin(seed * 9.7 + k * 2.3) + 1) * 8;
    points.push([50 + Math.cos(angle) * radius * 1.1, 50 + Math.sin(angle) * radius]);
  }
  const format = (arr) => arr.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  return {
    outer: format(points),
    light: `${format(points.slice(0, 4))} 50,50`,
    dark: `${format([...points.slice(5), points[0]])} 50,50`,
    crater1X: 38 + ((seed * 9) % 12),
    crater2Y: 34 + ((seed * 7) % 10),
  };
}

export function MesosphereStack({ tabs, skills }) {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedName, setSelectedName] = useState(skills[0]?.name ?? null);

  const rockGeometries = useMemo(
    () => skills.map((_, idx) => buildRockGeometry(idx + 1)),
    [skills]
  );

  const visibleSkills = useMemo(
    () =>
      skills
        .map((skill, idx) => ({ ...skill, originalIndex: idx }))
        .filter((skill) => activeTab === 'all' || skill.category === activeTab),
    [skills, activeTab]
  );

  const selectedSkill =
    visibleSkills.find((s) => s.name === selectedName) ?? visibleSkills[0] ?? null;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    const firstMatch = skills.find((s) => tabId === 'all' || s.category === tabId);
    if (firstMatch) setSelectedName(firstMatch.name);
  };

  return (
    <section id="meso" data-alt="65 km" data-name="Mesosphere">
      <div className="wrap">
        <span className="lab">Stack &amp; Credentials</span>
        <h2>Forged on the way down.</h2>
        <p className="sub-copy">Hover or tap a meteor to inspect.</p>

        <div className="tabs" role="tablist" aria-label="Skill categories">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={activeTab === tab.id ? 'on' : ''}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="field">
          {visibleSkills.map((skill) => {
            const idx = skill.originalIndex;
            const rock = rockGeometries[idx];
            const width = skill.category === 'cert' ? 168 : 126 + ((idx * 37) % 30);
            const isSelected = selectedSkill?.name === skill.name;

            return (
              <button
                key={skill.name}
                type="button"
                className={`met${isSelected ? ' on' : ''}`}
                style={{
                  '--w': `${width}px`,
                  '--t': `${5 + (idx % 5)}s`,
                  '--dl': `-${idx % 4}s`,
                }}
                onClick={() => setSelectedName(skill.name)}
                onMouseEnter={() => setSelectedName(skill.name)}
                onFocus={() => setSelectedName(skill.name)}
              >
                <svg className="rock-svg" viewBox="0 0 100 100" aria-hidden="true">
                  <polygon points={rock.outer} fill="url(#rk)" stroke="#2b3248" strokeWidth="1" />
                  <polygon points={rock.light} fill="#fff" opacity=".12" />
                  <polygon points={rock.dark} fill="#000" opacity=".28" />
                  <circle cx={rock.crater1X} cy="62" r="5" fill="#000" opacity=".2" />
                  <circle cx="64" cy={rock.crater2Y} r="3.5" fill="#000" opacity=".2" />
                </svg>
                <span className="met-label">
                  {skill.icon && <StackIcon icon={skill.icon} size={24} />}
                  <span>{skill.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="glass" id="info" aria-live="polite">
          {selectedSkill ? (
            <>
              <div className="info-head">
                {selectedSkill.icon && <StackIcon icon={selectedSkill.icon} size={22} />}
                <b>{selectedSkill.name}</b>
              </div>
              <p>{selectedSkill.desc}</p>
              {selectedSkill.credentialId && (
                <span className="tag cred-id">ID: {selectedSkill.credentialId}</span>
              )}
            </>
          ) : (
            <>
              <b>Pick a meteor</b>
              <p>Skills, tools, and certifications appear here.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
