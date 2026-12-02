export default function MacbookArtwork() {
  return (
    <svg
      aria-labelledby="macbook-art-title"
      className="text-foreground mx-auto block h-auto w-full max-w-5xl"
      fill="none"
      role="img"
      viewBox="0 0 1200 720"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="macbook-art-title">Open MacBook with an abstract screen illustration</title>
      <defs>
        <linearGradient id="device-metal" x1="180" x2="1020" y1="70" y2="650">
          <stop stopColor="var(--color-device-highlight)" />
          <stop offset="0.52" stopColor="var(--color-device-metal)" />
          <stop offset="1" stopColor="var(--color-device-highlight)" />
        </linearGradient>
        <linearGradient id="screen-wallpaper" x1="300" x2="920" y1="100" y2="540">
          <stop stopColor="var(--color-device-screen)" />
          <stop offset="0.55" stopColor="var(--color-secondary)" />
          <stop offset="1" stopColor="var(--color-accent)" />
        </linearGradient>
        <radialGradient
          id="screen-light"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(720 270) rotate(90) scale(250 340)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--color-accent)" stopOpacity="0.65" />
          <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="600" cy="642" fill="var(--color-foreground)" opacity="0.1" rx="420" ry="24" />
      <rect
        x="255"
        y="72"
        width="690"
        height="488"
        rx="30"
        fill="url(#device-metal)"
        stroke="var(--color-device-shadow)"
        strokeWidth="2"
      />
      <rect x="275" y="92" width="650" height="448" rx="18" fill="var(--color-device-screen)" />
      <rect x="287" y="104" width="626" height="424" rx="12" fill="url(#screen-wallpaper)" />
      <rect x="287" y="104" width="626" height="424" rx="12" fill="url(#screen-light)" />
      <path
        d="M287 417c115-106 196-106 292-30 80 63 145 52 222-34 42-47 77-77 112-90v265H287V417Z"
        fill="var(--color-card)"
        opacity="0.18"
      />
      <path
        d="M287 461c113-65 201-57 287-5 96 58 201 34 339-73v145H287v-67Z"
        fill="var(--color-device-highlight)"
        opacity="0.16"
      />
      <circle cx="600" cy="82" r="3" fill="var(--color-device-shadow)" />
      <path
        d="M129 558c-7 0-11 7-7 13l34 47c7 9 18 14 30 14h828c12 0 23-5 30-14l34-47c4-6 0-13-7-13H129Z"
        fill="url(#device-metal)"
        stroke="var(--color-device-shadow)"
        strokeWidth="2"
      />
      <path d="M517 568h166l-12 18H529l-12-18Z" fill="var(--color-device-shadow)" opacity="0.45" />
      <path
        d="M156 579h888"
        stroke="var(--color-device-highlight)"
        strokeOpacity="0.8"
        strokeWidth="2"
      />
    </svg>
  );
}
