export function StackIcon({ icon, size = 24 }) {
  if (!icon) return null;

  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    className: 'stack-ic',
    'aria-hidden': 'true',
  };

  switch (icon) {
    case 'nextjs':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10.5" fill="#0b0f1a" stroke="#f4f7ff" strokeWidth="1.4" />
          <path
            d="M8.5 16.5V7.5l8.4 10.6"
            fill="none"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.5 7.5v5.3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'react':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.1" fill="#61dafb" />
          <g fill="none" stroke="#61dafb" strokeWidth="1.35">
            <ellipse cx="12" cy="12" rx="10" ry="4.1" />
            <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'laravel':
      return (
        <svg {...props} fill="none" stroke="#ff2d20" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M4 6.5 8 4.2l4 2.3v6.8l4 2.3 4-2.3V8.7l-4-2.2-4 2.2" />
          <path d="M4 6.5v9.1l8 4.6 8-4.6v-2.3" />
          <path d="M8 8.8v6.8l4 2.3m0-4.6v6.9" />
          <path d="M4 6.5 8 8.8l4-2.3" />
        </svg>
      );

    case 'php':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="12" rx="11" ry="6.8" fill="#777bb4" stroke="#c7cbe8" strokeWidth="1" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#fff"
            fontSize="7.4"
            fontWeight="700"
            fontStyle="italic"
            fontFamily="var(--d)"
          >
            php
          </text>
        </svg>
      );

    case 'javascript':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#f7df1e" />
          <text
            x="17.8"
            y="18.2"
            textAnchor="end"
            fill="#111827"
            fontSize="10.2"
            fontWeight="800"
            fontFamily="var(--d)"
          >
            JS
          </text>
        </svg>
      );

    case 'express':
      return (
        <svg {...props}>
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="4"
            fill="rgba(255,255,255,0.12)"
            stroke="#e2e8f0"
            strokeWidth="1.3"
          />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fill="#fff"
            fontSize="9.4"
            fontWeight="600"
            fontFamily="var(--m)"
          >
            ex
          </text>
        </svg>
      );

    case 'mysql':
      return (
        <svg {...props} fill="none">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" fill="#4479a1" stroke="#93c5fd" strokeWidth="1.2" />
          <path
            d="M4.5 6.2v11.2c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V6.2"
            fill="#4479a1"
            fillOpacity=".35"
            stroke="#93c5fd"
            strokeWidth="1.2"
          />
          <path d="M4.5 11.8c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" stroke="#f29111" strokeWidth="1.4" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...props} fill="none">
          <path
            d="M7 5.5c-2.5 1-3.5 3.6-2.8 6.5.5 2.2 1.8 4.4 3.4 4.8 1.2.3 1.9-.6 2.3-1.4v3.8c0 1.2 1 2 2.2 2s2.2-.8 2.2-2v-1.2c2.5-.5 4.9-2.8 5.2-6.1.3-3.2-1.4-6-4.5-6.8-1.4-.4-2.8-.2-3.9.4-1.2-.5-2.7-.6-4.1 0Z"
            fill="#336791"
            stroke="#a5c8f0"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="9.5" r="1.1" fill="#fff" />
          <path d="M12.2 14.5c1.1.3 2 .1 2.7-.4" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'prisma':
      return (
        <svg {...props} fill="none">
          <path
            d="M11.6 2.8 4.4 15.6c-.4.7-.1 1.6.6 2l5.7 3.2c.6.3 1.4.4 2 .1l6.4-2.4c.8-.3 1.2-1.2.9-2L13.5 2.9c-.4-.8-1.5-.8-1.9-.1Z"
            fill="#5a67d8"
            fillOpacity=".32"
            stroke="#a5b4fc"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M12.5 3.4 10.6 20.5" stroke="#e0e7ff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'sql':
      return (
        <svg {...props} fill="none">
          <ellipse cx="12" cy="5.8" rx="7.5" ry="2.7" stroke="#22d3ee" strokeWidth="1.4" />
          <path
            d="M4.5 5.8v12.4c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7V5.8"
            stroke="#22d3ee"
            strokeWidth="1.4"
          />
          <path d="M4.5 10c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7" stroke="#22d3ee" strokeWidth="1.2" opacity=".8" />
          <path d="M4.5 14.2c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7" stroke="#22d3ee" strokeWidth="1.2" opacity=".8" />
        </svg>
      );

    case 'git':
      return (
        <svg {...props}>
          <rect
            x="4.2"
            y="4.2"
            width="15.6"
            height="15.6"
            rx="2.6"
            transform="rotate(45 12 12)"
            fill="#f05032"
          />
          <path
            d="M9.5 6.8 12 9.3m0 0v6.2m0-6.2 3.2 3.2"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="9.3" r="1.5" fill="#fff" />
          <circle cx="12" cy="15.6" r="1.5" fill="#fff" />
          <circle cx="15.3" cy="12.5" r="1.5" fill="#fff" />
        </svg>
      );

    case 'figma':
      return (
        <svg {...props}>
          <path d="M9.3 3h2.7v6H9.3a3 3 0 1 1 0-6Z" fill="#f24e1e" />
          <path d="M12 3h2.7a3 3 0 1 1 0 6H12V3Z" fill="#ff7262" />
          <path d="M9.3 9H12v6H9.3a3 3 0 1 1 0-6Z" fill="#a259ff" />
          <circle cx="15" cy="12" r="3" fill="#1abcfe" />
          <path d="M9.3 15H12v3a3 3 0 1 1-2.7-3Z" fill="#0acf83" />
        </svg>
      );

    case 'postman':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.8" fill="#ff6c37" />
          <path
            d="M7.8 15.2 15.4 8.2m0 0h-4.6m4.6 0v4.6"
            fill="none"
            stroke="#fff"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10.8" cy="12.5" r="1.5" fill="#fff" />
        </svg>
      );

    case 'vscode':
      return (
        <svg {...props}>
          <path d="M16.8 2.8 21 4.8v14.4l-4.2 2-9.5-7.4-3.1 2.4-1.7-1.1v-6.2l1.7-1.1 3.1 2.4 9.5-7.4Z" fill="#007acc" />
          <path d="M16.8 2.8v18.4l4.2-2V4.8l-4.2-2Z" fill="#1f9cf0" />
          <path d="M16.8 7.5 10.6 12l6.2 4.5v-9Z" fill="#0b1936" />
        </svg>
      );

    default:
      return null;
  }
}
