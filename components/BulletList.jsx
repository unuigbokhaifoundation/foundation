// BulletList — orange-square bullet list. The only list marker the brand uses.

function BulletList({
  items = [],
  color = "rgb(2,50,69)",
  size = 15,
  gap = 8,
  bulletSize = 12,
  style = {},
}) {
  return (
    <ul style={{
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap,
      fontFamily: "Lato, sans-serif",
      fontWeight: 400,
      fontSize: size,
      lineHeight: 1.45,
      color,
      ...style,
    }}>
      {items.map((t, i) => (
        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <span style={{
            width: bulletSize,
            height: bulletSize,
            background: "rgb(200,68,26)",
            flexShrink: 0,
            marginTop: Math.round(size * 0.35),
          }} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

window.BulletList = BulletList;
