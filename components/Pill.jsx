// Pill — fully rounded category / comparison label.
// kind: "automotive" | "healthcare" | "ecommerce" | "linear" | "ctv" | "ctv-cyan" | "cta"
// size: "sm" | "md" (default) | "lg"

const PILL_STYLES = {
  automotive: { bg: "#5BC3F5",          fg: "rgb(2,50,69)" },
  healthcare: { bg: "#42AC49",          fg: "#fff" },
  ecommerce:  { bg: "#F1B53D",          fg: "#000" },
  linear:     { bg: "#F1B53D",          fg: "#000" },
  ctv:        { bg: "#42AC49",          fg: "#fff" },
  "ctv-cyan": { bg: "#5BC3F5",          fg: "rgb(2,50,69)" },
  cta:        { bg: "#5BC3F5",          fg: "rgb(2,50,69)" },
};

function Pill({ kind = "ctv-cyan", children, size = "md", style = {} }) {
  const s = PILL_STYLES[kind] || PILL_STYLES["ctv-cyan"];
  const heights = { sm: 28, md: 36, lg: 42 };
  const pads   = { sm: 14, md: 22, lg: 26 };
  const fonts  = { sm: 13, md: 15, lg: 17 };

  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      height: heights[size],
      padding: `0 ${pads[size]}px`,
      borderRadius: 9999,
      background: s.bg,
      color: s.fg,
      fontFamily: "Lato, sans-serif",
      fontWeight: 700,
      fontSize: fonts[size],
      lineHeight: 1,
      whiteSpace: "nowrap",
      ...style,
    }}>
      {children}
    </span>
  );
}

window.Pill = Pill;
