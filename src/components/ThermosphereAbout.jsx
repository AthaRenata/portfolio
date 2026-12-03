import { useState } from 'react';

export function ThermosphereAbout({ profile, education, award }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="thermo" data-alt="120 km" data-name="Thermosphere">
      <div
        className="au"
        style={{ left: '-10%', top: '10%', width: '60%', height: '200px', background: '#00f5a0' }}
      />
      <div
        className="au"
        style={{
          left: '25%',
          top: '22%',
          width: '55%',
          height: '170px',
          background: '#00d9f5',
          animationDelay: '-5s',
        }}
      />
      <div
        className="au"
        style={{
          right: '-10%',
          top: '5%',
          width: '50%',
          height: '200px',
          background: '#6c5ce7',
          animationDelay: '-9s',
        }}
      />

      <svg className="sat" viewBox="0 0 160 100" aria-hidden="true">
        <defs>
          <linearGradient id="sp" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#60a5fa" />
            <stop offset="1" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="sb" x1="0" x2="1">
            <stop offset="0" stopColor="#cbd5e1" />
            <stop offset="1" stopColor="#64748b" />
          </linearGradient>
        </defs>
        <rect x="4" y="34" width="52" height="30" rx="3" fill="url(#sp)" />
        <rect x="104" y="34" width="52" height="30" rx="3" fill="url(#sp)" />
        <path
          d="M20 34v30M36 34v30M120 34v30M136 34v30M4 49h52M104 49h52"
          stroke="#bfdbfe"
          strokeOpacity=".5"
        />
        <rect x="56" y="38" width="48" height="22" rx="5" fill="url(#sb)" />
        <path d="M80 38V18M70 18q10-10 20 0" stroke="#e2e8f0" strokeWidth="2" fill="none" />
        <circle cx="80" cy="16" r="3" fill="#f87171">
          <animate attributeName="opacity" values="1;.1;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </svg>

      <div className="wrap two">
        <div className="photo">
          <span>{profile.initials}</span>
          {profile.photoUrl && !imgError && (
            <img
              src={profile.photoUrl}
              alt={`Portrait of ${profile.name}`}
              onError={() => setImgError(true)}
            />
          )}
        </div>

        <div>
          <span className="lab">About</span>
          <h2>{profile.aboutHeadline}</h2>
          <p className="about-copy">{profile.about}</p>

          <div className="edu glass">
            {education.map((item) => (
              <div className="edu-item" key={item.school}>
                <div>
                  <b>{item.school}</b>
                  <small>{item.degree}</small>
                </div>
                <div className="edu-meta">
                  <div>{item.period}</div>
                  {item.highlight && <span className="edu-gpa">{item.highlight}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="award glass">
            <span className="award-badge">{award.badge}</span>
            <b>{award.title}</b>
            <small>{award.meta}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
