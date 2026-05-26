// NumberedStep — two-tier card: sky-blue header band + pale-blue body with orange-square bullets.

function NumberedStep({ title, items = [], style = {}, headerFont = 16 }) {
  return (
    <div style={{
      borderRadius: 8,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      fontFamily: "Lato, sans-serif",
      boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
      ...style,
    }}>
      <div style={{
        background: "#5BC3F5",
        color: "rgb(2,50,69)",
        padding: "14px 18px",
        fontWeight: 700,
        fontSize: headerFont,
        lineHeight: 1.2,
      }}>
        {title}
      </div>
      <div style={{
        background: "rgb(205,240,254)",
        padding: "14px 18px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}>
        {items.map((t, i) => (
          <div key={i} style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            color: "rgb(2,50,69)",
            fontSize: 13,
            lineHeight: 1.4,
          }}>
            <span style={{
              width: 11,
              height: 11,
              background: "rgb(200,68,26)",
              flexShrink: 0,
              marginTop: 4,
            }} />
            <span>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

window.NumberedStep = NumberedStep;
