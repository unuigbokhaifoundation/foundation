// IconTile — 64×64 sky-blue tile with a navy stroke icon.
// icon: "target" | "funnel" | "document" | "chart" | "users" | "play" | "cursor" | <SVG JSX>
// shape: "square" (default) | "circle"

const ICON_PATHS = {
  target: (
    <g>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </g>
  ),
  funnel: (
    <path d="M3 4h18l-7 9v6l-4 2v-8z" />
  ),
  document: (
    <g>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </g>
  ),
  chart: (
    <path d="M3 3v18h18M7 14l4-4 3 3 5-6" />
  ),
  users: (
    <g>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M21 20c0-2.5-1.5-4.5-4-5" />
    </g>
  ),
  play: (
    <path d="M8 5l11 7-11 7z" />
  ),
  cursor: (
    <path d="M5 3l13 9-6 1-3 7z" />
  ),
};

function IconTile({
  icon = "target",
  size = 64,
  bg = "#5BC3F5",
  fg = "rgb(2,50,69)",
  radius = 8,
  shape = "square",
  style = {},
}) {
  const iconSize = Math.round(size * 0.5);
  const r = shape === "circle" ? "50%" : radius;

  return (
    <div style={{
      width: size,
      height: size,
      background: bg,
      borderRadius: r,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      ...style,
    }}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke={fg}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ color: fg }}
      >
        {typeof icon === "string" ? ICON_PATHS[icon] : icon}
      </svg>
    </div>
  );
}

window.IconTile = IconTile;
