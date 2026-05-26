// Templates — composed hero graphics and social carousel card.

function WhyCTVHero({
  title = "Why CTV Is a Powerful Performance Advertising Channel",
  pillars = [
    { icon: "target",   label: "Precise targeting" },
    { icon: "funnel",   label: "Full-funnel retargeting" },
    { icon: "document", label: "Robust attribution\nand measurement" },
  ],
}) {
  return (
    <BlogFrame width={864} height={392}>
      <div style={{
        position: "absolute", left: 51, top: 32, right: 51,
        fontWeight: 700, fontSize: 30, lineHeight: 1.4, textAlign: "center",
      }}>
        {title}
      </div>
      <div style={{
        position: "absolute", left: 51, top: 130, right: 51,
        display: "flex", gap: 18,
      }}>
        {pillars.map((p, i) => (
          <div key={i} style={{
            flex: 1, height: 200, borderRadius: 8,
            background: "rgba(0,0,0,0.18)",
            border: "1px solid rgba(255,255,255,0.08)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            padding: 16, gap: 16,
          }}>
            <IconTile icon={p.icon} size={64} shape="circle" />
            <div style={{
              fontWeight: 700, fontSize: 16, lineHeight: 1.4,
              textAlign: "center", color: "#fff", whiteSpace: "pre-line",
            }}>
              {p.label}
            </div>
          </div>
        ))}
      </div>
    </BlogFrame>
  );
}

function SixStepsHero({
  title = "Build a Performance CTV Campaign in 6 Practical Steps",
  subtitle = "From goal setting to CPA validation",
  steps = [
    { title: "1. Define outcomes and KPIs",       items: ["Set the primary business goal", "Define conversion events", "Establish 30, 60, and 90-day targets"] },
    { title: "2. Build your audience strategy",   items: ["Activate first-party data", "Layer lookalikes and in-market segments", "Apply location or ACR targeting"] },
    { title: "3. Position CTV in the funnel",     items: ["Use CTV to drive awareness", "Plan cross-device retargeting", "Sequence messages by stage"] },
    { title: "4. Set budget, reach, and frequency", items: ["Start with a test budget", "Target 50k to 100k households", "Control weekly frequency"] },
    { title: "5. Develop and test creative",      items: ["Lead with a clear offer", "Launch multiple variants", "Refresh before fatigue"] },
    { title: "6. Launch and validate CPA",        items: ["Confirm attribution early", "Optimize delivery and waste", "Scale once CPA stabilizes"] },
  ],
}) {
  return (
    <BlogFrame width={864} height={829}>
      <div style={{ position: "absolute", left: 57, right: 57, top: 32, textAlign: "center" }}>
        <div style={{ fontWeight: 700, fontSize: 30, lineHeight: 1.4 }}>{title}</div>
        <div style={{ fontWeight: 400, fontSize: 22, lineHeight: 1.4, marginTop: 4 }}>{subtitle}</div>
      </div>
      <div style={{
        position: "absolute", left: 57, right: 57, top: 130, bottom: 100,
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18,
      }}>
        {steps.map((s, i) => <NumberedStep key={i} {...s} headerFont={20} />)}
      </div>
    </BlogFrame>
  );
}

function DiagonalLabel({ label = "OTT", strokeColor = "#5BC3F5" }) {
  return (
    <BlogFrame width={1200} height={619} variant="light" logo="top-left">
      <svg style={{ position: "absolute", right: 0, top: 0, height: "100%", width: "30%" }}
        viewBox="0 0 360 619" preserveAspectRatio="none">
        <line x1="280" y1="40" x2="120" y2="580"
          stroke={strokeColor} strokeWidth="14" strokeLinecap="square" />
      </svg>
      <div style={{
        position: "absolute", left: "11%", top: "50%", transform: "translateY(-50%)",
        fontWeight: 900, fontSize: 320, lineHeight: 1, letterSpacing: "-0.04em",
        color: strokeColor,
      }}>
        {label}
      </div>
    </BlogFrame>
  );
}

function CaseStudyCard({
  industry = "automotive",
  industryLabel = "Automotive",
  title = "Keeping a Dealership Top of Mind",
  body = "CTV ads to in-market shoppers, paired with cross-device follow-ups during the research phase, lifted dealership website traffic by 250% and brought an average of 1,788 monthly visitors.",
  stats = [
    { label: "Website traffic", value: "250%", delta: "5× above" },
    { label: "Monthly visitors", value: "1,788" },
  ],
}) {
  return (
    <BlogFrame width={520} height={620} logo="bottom-center">
      <div style={{
        position: "absolute", left: 32, top: 32, right: 32,
        display: "flex", flexDirection: "column", gap: 14,
      }}>
        <Pill kind={industry} size="md">{industryLabel}</Pill>
        <div style={{ fontWeight: 700, fontSize: 26, lineHeight: 1.25 }}>{title}</div>
        <div style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.55, color: "rgba(255,255,255,0.88)" }}>{body}</div>
      </div>
      <div style={{
        position: "absolute", left: 32, right: 32, bottom: 86,
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14,
      }}>
        {stats.map((s, i) => <GlassStat key={i} {...s} />)}
      </div>
    </BlogFrame>
  );
}

// Native social size is 1080×1350 (4:5 portrait).
// `scale` lets the gallery preview at a smaller size while authoring at native scale.
function CarouselCard({
  index = 1,
  total = 6,
  eyebrow = "",
  title,
  body,
  cta,
  variant = "dark",
  scale = 1,
}) {
  const W = 1080, H = 1350;
  return (
    <div style={{ width: W * scale, height: H * scale, overflow: "hidden" }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: W, height: H }}>
        <BlogFrame width={W} height={H} variant={variant} logo="top-left">
          <div style={{
            position: "absolute", left: 80, top: 200, right: 80,
            display: "flex", flexDirection: "column", gap: 32,
          }}>
            {eyebrow && (
              <div style={{
                fontWeight: 700, fontSize: 28, letterSpacing: "0.1em",
                textTransform: "uppercase", color: "#5BC3F5",
              }}>
                {eyebrow}
              </div>
            )}
            <div style={{ fontWeight: 700, fontSize: 64, lineHeight: 1.15, whiteSpace: "pre-line" }}>
              {title}
            </div>
            {body && (
              <div style={{
                fontWeight: 400, fontSize: 32, lineHeight: 1.5,
                color: "rgba(255,255,255,0.78)", whiteSpace: "pre-line",
              }}>
                {body}
              </div>
            )}
          </div>
          {cta && (
            <div style={{ position: "absolute", left: 80, right: 80, bottom: 180 }}>
              <Pill kind="cta" size="lg" style={{ fontSize: 32, height: 84, padding: "0 44px" }}>
                {cta}
              </Pill>
            </div>
          )}
          <div style={{
            position: "absolute", right: 64, bottom: 60,
            fontFamily: "Lato", fontWeight: 700, fontSize: 24,
            color: "rgba(255,255,255,0.6)", letterSpacing: "0.06em",
          }}>
            {index}/{total} →
          </div>
        </BlogFrame>
      </div>
    </div>
  );
}

window.WhyCTVHero   = WhyCTVHero;
window.SixStepsHero = SixStepsHero;
window.DiagonalLabel  = DiagonalLabel;
window.CaseStudyCard  = CaseStudyCard;
window.CarouselCard   = CarouselCard;
