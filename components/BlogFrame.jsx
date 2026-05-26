// BlogFrame — canvas wrapper for every Strategus blog/social graphic.
// variant: "gradient" (default) | "dark" | "light"
// logo:    "bottom-center" (default) | "top-left" | "bottom-right" | "none"

const VARIANT_BG = {
  gradient: "linear-gradient(#005F85 0%, rgb(2,50,69) 100%)",
  dark:     "rgb(24,22,20)",
  light:    "#ffffff",
};

function BlogFrame({
  width = 864,
  height = 392,
  variant = "gradient",
  logo = "bottom-center",
  bleedImage = null,
  bleedOpacity = 0.45,
  children,
  style = {},
}) {
  const isLight = variant === "light";

  const logoSize = Math.round(Math.min(width, height) * 0.04);

  const logoPos = {
    "bottom-center": { left: "50%", bottom: 24, transform: "translateX(-50%)" },
    "top-left":      { left: 32,    top: 28 },
    "bottom-right":  { right: 32,   bottom: 24 },
    "none":          null,
  }[logo];

  return (
    <div style={{
      position: "relative",
      width,
      height,
      overflow: "hidden",
      background: VARIANT_BG[variant],
      color: isLight ? "rgb(2,50,69)" : "#fff",
      fontFamily: "Lato, system-ui, sans-serif",
      borderRadius: 4,
      ...style,
    }}>
      {bleedImage && (
        <div style={{
          position: "absolute",
          inset: 0,
          background: `url(${bleedImage}) center / cover no-repeat`,
          opacity: bleedOpacity,
          pointerEvents: "none",
        }} />
      )}

      {children}

      {logoPos && (
        <img
          src="assets/logo-strategus-wordmark-white.png"
          alt="Strategus"
          style={{
            position: "absolute",
            height: logoSize,
            width: "auto",
            pointerEvents: "none",
            filter: isLight ? "invert(1) brightness(0.2)" : "none",
            ...logoPos,
          }}
        />
      )}
    </div>
  );
}

window.BlogFrame = BlogFrame;
