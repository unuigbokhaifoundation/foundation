// GlassStat — translucent stat tile designed to sit on the brand gradient.

function GlassStat({ label, value, delta, deltaColor = "#42AC49", style = {} }) {
  return (
    <div style={{
      background: "rgba(0,0,0,0.56)",
      backdropFilter: "blur(26.6px)",
      WebkitBackdropFilter: "blur(26.6px)",
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.12)",
      padding: 16,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      fontFamily: "Lato, sans-serif",
      ...style,
    }}>
      <div style={{
        fontWeight: 700,
        fontSize: 11,
        lineHeight: 1.4,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.65)",
      }}>
        {label}
      </div>
      <div style={{ fontWeight: 700, fontSize: 30, lineHeight: 1, color: "#fff" }}>
        {value}
      </div>
      {delta && (
        <div style={{ fontWeight: 400, fontSize: 11, lineHeight: 1.4, color: deltaColor }}>
          ▲ {delta}
        </div>
      )}
    </div>
  );
}

window.GlassStat = GlassStat;
