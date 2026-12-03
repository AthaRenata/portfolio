import { useEffect, useRef } from 'react';

export function ExosphereHero({ profile, reducedMotion }) {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const pointerRef = useRef({ mx: 0, my: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let shooter = null;
    let visible = true;
    let frameId = 0;
    let time = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.max(40, Math.round((width * height) / 5500)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.2,
        z: Math.random() * 0.9 + 0.1,
        p: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      if (!visible) return;
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      const { mx, my } = pointerRef.current;

      for (const s of stars) {
        const alpha = 0.45 + 0.55 * Math.sin(time * (reducedMotion ? 0 : 1) * s.z * 2 + s.p);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.z > 0.7 ? '#cfe0ff' : '#ffffff';
        ctx.beginPath();
        ctx.arc(
          (s.x - mx * 30 * s.z + width) % width,
          (s.y - my * 20 * s.z + height) % height,
          s.r,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      if (!reducedMotion) {
        if (!shooter && Math.random() < 0.004) {
          shooter = {
            x: Math.random() * width * 0.8 + width * 0.2,
            y: Math.random() * height * 0.4,
            l: 0,
          };
        }
        if (shooter) {
          shooter.l += 0.03;
          ctx.globalAlpha = Math.max(0, 1 - shooter.l);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shooter.x - shooter.l * 400, shooter.y + shooter.l * 220);
          ctx.lineTo(shooter.x - shooter.l * 400 + 90, shooter.y + shooter.l * 220 - 50);
          ctx.stroke();
          if (shooter.l >= 1) shooter = null;
        }
      }

      frameId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) {
        cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(draw);
      }
    });
    observer.observe(canvas);

    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e) => {
    pointerRef.current = {
      mx: e.clientX / window.innerWidth - 0.5,
      my: e.clientY / window.innerHeight - 0.5,
    };
  };

  return (
    <section
      id="exo"
      ref={sectionRef}
      data-alt="600 km"
      data-name="Exosphere"
      onPointerMove={handlePointerMove}
    >
      <canvas id="stars" ref={canvasRef} aria-hidden="true" />
      <svg className="planet" viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <radialGradient id="pg" cx=".35" cy=".3" r=".85">
            <stop offset="0" stopColor="#5b6fe0" />
            <stop offset=".5" stopColor="#2a2f8a" />
            <stop offset="1" stopColor="#0c0f33" />
          </radialGradient>
          <radialGradient id="ps" cx=".25" cy=".25" r=".95">
            <stop offset=".45" stopColor="#02040a" stopOpacity="0" />
            <stop offset=".7" stopColor="#02040a" stopOpacity=".92" />
            <stop offset="1" stopColor="#02040a" />
          </radialGradient>
          <linearGradient id="pr" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8fb4ff" />
            <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="300" cy="300" r="280" fill="url(#pg)" />
        <path
          d="M60 330Q300 250 540 330M80 410Q300 340 520 420"
          stroke="#8fa0ff"
          strokeOpacity=".12"
          strokeWidth="14"
          fill="none"
        />
        <circle cx="300" cy="300" r="280" fill="url(#ps)" />
        <circle cx="300" cy="300" r="279" fill="none" stroke="url(#pr)" strokeWidth="2.5" />
      </svg>

      <div className="wrap">
        <div className="pill glass">
          <i />
          <span>{profile.status}</span>
        </div>
        <h1 className="hero-title">
          <span className="hero-hi">Hi</span>, I&apos;m{' '}
          <span className="hero-name">{profile.name}</span>
        </h1>
        <p className="role">{profile.role}</p>

        <div className="metrics glass">
          {profile.metrics.map((item) => (
            <div key={item.label}>
              <b>{item.value}</b>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="cta">
          <a className="btn p" href="#tropo">
            Explore Work ↓
          </a>
          <a className="btn" href="#thermo">
            Start Descent
          </a>
          <a className="btn" href="#under">
            Say Hi
          </a>
        </div>
      </div>
    </section>
  );
}
