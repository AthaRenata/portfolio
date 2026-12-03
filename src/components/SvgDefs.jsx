export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <radialGradient id="rk" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#8b94a8" />
          <stop offset=".55" stopColor="#4a5266" />
          <stop offset="1" stopColor="#1c2030" />
        </radialGradient>
        <symbol id="cloud" viewBox="0 0 200 70">
          <path d="M20 62a22 22 0 0 1 4-43 30 30 0 0 1 56-8 28 28 0 0 1 50 12 24 24 0 0 1 48 16 20 20 0 0 1-8 23z" />
        </symbol>
      </defs>
    </svg>
  );
}
