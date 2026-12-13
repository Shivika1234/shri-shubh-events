// Custom, hand-drawn line icons — elegant, cohesive and theme-coloured.
// Every icon inherits `currentColor`, so the container decides the colour
// (gold on light sections, gold-light on maroon sections).

const paths = {
  // ---- Occasions ---------------------------------------------------------
  rings: (
    <>
      <circle cx="8.5" cy="14.5" r="5" />
      <circle cx="15.5" cy="14.5" r="5" />
      <path d="M13 5l2 2.2L17 5l-2-1.8L13 5z" />
    </>
  ),
  goblet: (
    <>
      <path d="M7 3h10" />
      <path d="M8 3l.7 6.2a3.4 3.4 0 0 0 6.6 0L16 3" />
      <path d="M12 15.5V20" />
      <path d="M8.5 20h7" />
    </>
  ),
  cake: (
    <>
      <path d="M4 21h16" />
      <path d="M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7" />
      <path d="M5 16.5h14" />
      <path d="M12 9V6" />
      <circle cx="12" cy="4.6" r=".7" />
    </>
  ),
  heart: (
    <path d="M12 20s-6.8-4.3-6.8-9.2A3.3 3.3 0 0 1 12 7.4a3.3 3.3 0 0 1 6.8 3.4C18.8 15.7 12 20 12 20z" />
  ),
  cap: (
    <>
      <path d="M12 4 2 9l10 5 10-5-10-5z" />
      <path d="M6 11v4.5c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5V11" />
      <path d="M22 9v5" />
    </>
  ),
  diya: (
    <>
      <path d="M4 13.5c1.7 2 4.7 3 8 3s6.3-1 8-3" />
      <path d="M5 13c1.5-.9 4-1.3 7-1.3s5.5.4 7 1.3" />
      <path d="M12 11.6c-1-1-1-2.3 0-3.3.4 1 1 1.2 1 2.2a1 1 0 0 1-1 1.1z" />
    </>
  ),

  // ---- Services ----------------------------------------------------------
  leaf: (
    <>
      <path d="M4 20c0-8 6-14.5 16-16 0 10-6 16-16 16z" />
      <path d="M4 20c4-6 8.5-8.5 12.5-9.5" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 1 18c1 0 1.4-1.1 1-2-.4-1 .5-2 1.5-2H18a3 3 0 0 0 3-3c0-5.5-4.3-8-9-8z" />
      <circle cx="7.5" cy="12" r="1" />
      <circle cx="10" cy="7.8" r="1" />
      <circle cx="14.5" cy="8" r="1" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21" />
      <path d="M12 7.5l1.6 2.9L16.5 12l-2.9 1.6L12 16.5l-1.6-2.9L7.5 12l2.9-1.6L12 7.5z" />
    </>
  ),
  cloche: (
    <>
      <path d="M4 16a8 8 0 0 1 16 0" />
      <path d="M3 16h18" />
      <path d="M12 8V6" />
      <circle cx="12" cy="5" r=".6" />
    </>
  ),
  chair: (
    <>
      <path d="M6 11V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
      <path d="M5 11h14a0 0 0 0 1 0 0l-1 4H6l-1-4z" />
      <path d="M6.5 15v4M17.5 15v4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4.5" />
    </>
  ),

  // ---- Values / general --------------------------------------------------
  crown: (
    <>
      <path d="M4 8l3.2 4L12 6l4.8 6L20 8v9H4V8z" />
      <path d="M4 17h16" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  people: (
    <>
      <circle cx="8.5" cy="8.5" r="3" />
      <circle cx="16" cy="9" r="2.6" />
      <path d="M3 19a5.5 5.5 0 0 1 11 0" />
      <path d="M13.5 19a5.2 5.2 0 0 1 7.5-4.7" />
    </>
  ),

  // ---- Rajwada / decor ---------------------------------------------------
  arch: (
    <>
      <path d="M5 21V10.5a7 7 0 0 1 14 0V21" />
      <path d="M3 21h18" />
      <path d="M9 21v-7a3 3 0 0 1 6 0v7" />
    </>
  ),
  drum: (
    <>
      <path d="M4 9c0-1.5 3.6-2.6 8-2.6S20 7.5 20 9v6c0 1.5-3.6 2.6-8 2.6S4 16.5 4 15V9z" />
      <path d="M4 9.2l16 5.6M4 14.8l16-5.6" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="6.6" r="2.4" />
      <circle cx="17.2" cy="10.3" r="2.4" />
      <circle cx="15.2" cy="16.3" r="2.4" />
      <circle cx="8.8" cy="16.3" r="2.4" />
      <circle cx="6.8" cy="10.3" r="2.4" />
      <circle cx="12" cy="12" r="2.1" />
    </>
  ),
  chandelier: (
    <>
      <path d="M12 3v4" />
      <path d="M5 9h14" />
      <path d="M12 7c-1.2.6-2 1.4-2 2h4c0-.6-.8-1.4-2-2z" />
      <path d="M5 9c-1 1.8-1 3 .2 4.2M19 9c1 1.8 1 3-.2 4.2" />
      <path d="M4 13.5h2.4M17.6 13.5H20" />
    </>
  ),
  bell: (
    <>
      <path d="M12 3.5a5 5 0 0 1 5 5c0 4.5 2 5.5 2 6.5H5c0-1 2-2 2-6.5a5 5 0 0 1 5-5z" />
      <path d="M10 18.5a2 2 0 0 0 4 0" />
      <path d="M12 3.5V2" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </>
  ),
  puppet: (
    <>
      <path d="M4 4h16" />
      <path d="M8 4v2.5M16 4v2.5" />
      <circle cx="12" cy="9" r="2.3" />
      <path d="M12 11.3V16" />
      <path d="M8 7.5l4 3.8 4-3.8" />
      <path d="M9.5 20l2.5-4 2.5 4" />
    </>
  ),
  dancer: (
    <>
      <circle cx="13.5" cy="5" r="2" />
      <path d="M13.5 7c-1.2 1.8-3.2 2.8-5.5 2.8" />
      <path d="M13.5 7c1.3 1 1.6 3 .6 5" />
      <path d="M14.1 12l-2.6 4.5M14.1 12l2.2 5" />
      <path d="M8.2 9.6l-2 1.4" />
    </>
  ),
  flame: (
    <path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2.2 1-3.3 2.2-4.4.5 1.6 1.6 2.1 2.1 2.1-1.1-2.1 0-4.3.7-6.7z" />
  ),
  diamond: (
    <>
      <path d="M12 3l5.5 6-5.5 12-5.5-12L12 3z" />
      <path d="M6.5 9h11" />
      <path d="M12 3l-2.7 6M12 3l2.7 6" />
    </>
  ),
  feather: (
    <>
      <path d="M12 21c-4-2-6.2-5-6.2-9a6.2 6.2 0 0 1 12.4 0c0 4-2.2 7-6.2 9z" />
      <ellipse cx="12" cy="9.5" rx="2.1" ry="2.6" />
      <circle cx="12" cy="9.5" r=".7" />
    </>
  ),
  vase: (
    <>
      <path d="M8.5 4h7" />
      <path d="M9.5 4c0 2.2-3.5 3-3.5 8.2A6 6 0 0 0 18 12.2c0-5.2-3.5-6-3.5-8.2" />
    </>
  ),
  lantern: (
    <>
      <path d="M12 3v2" />
      <path d="M8.5 5h7" />
      <path d="M8.5 5c-1.2 3.2-1.2 8 0 11h7c1.2-3 1.2-7.8 0-11" />
      <path d="M10.5 6.5v8M13.5 6.5v8" />
      <path d="M10 19h4" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="9" width="16" height="12" rx="1" />
      <path d="M4 13h16" />
      <path d="M12 9v12" />
      <path d="M12 9S10.3 4.4 8.3 5.2 9.6 9 12 9z" />
      <path d="M12 9s1.7-4.6 3.7-3.8S14.4 9 12 9z" />
    </>
  ),

  // ---- Decorations extras ------------------------------------------------
  door: (
    <>
      <path d="M5 21V5.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V21" />
      <path d="M3 21h18" />
      <circle cx="15.2" cy="12.2" r="1" />
    </>
  ),
  bulb: (
    <>
      <path d="M12 3a6 6 0 0 0-3.8 10.6c.8.7 1.3 1.5 1.3 2.4h5c0-.9.5-1.7 1.3-2.4A6 6 0 0 0 12 3z" />
      <path d="M9.5 19h5" />
      <path d="M10.5 21.5h3" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8.5 7l1.3-2h4.4l1.3 2" />
      <circle cx="12" cy="13.5" r="3.4" />
    </>
  ),

  // ---- Contact / footer --------------------------------------------------
  phone: (
    <path d="M5 4h3.6l1.7 4.3-2.1 1.3a11 11 0 0 0 5 5l1.3-2.1L22 18.4V22a0 0 0 0 1 0 0A18 18 0 0 1 2 4a0 0 0 0 1 0 0h3z" />
  ),
  chat: (
    <path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9.5L5 20.5V16H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5s-7-6.3-7-11.5a7 7 0 0 1 14 0c0 5.2-7 11.5-7 11.5z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
};

export default function Icon({ name, size = 28, className = "", style }) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.sparkle}
    </svg>
  );
}
