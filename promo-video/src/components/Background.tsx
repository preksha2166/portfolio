import { AbsoluteFill, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";

/** Neural-network particle field, like the site's hero canvas, but deterministic per frame. */
const Network: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const N = 54;
  const nodes = Array.from({ length: N }, (_, i) => {
    const bx = random(`x${i}`) * width;
    const by = random(`y${i}`) * height;
    const sp = 0.004 + random(`s${i}`) * 0.006;
    const r = 40 + random(`r${i}`) * 70;
    const ph = random(`p${i}`) * Math.PI * 2;
    return {
      x: bx + Math.cos(f * sp + ph) * r,
      y: by + Math.sin(f * sp * 1.3 + ph) * r * 0.7,
      c: [C.a1, C.a2, C.a3][i % 3],
      big: random(`b${i}`) > 0.85,
    };
  });
  const max = Math.min(width, height) * 0.2;
  const lines: React.ReactNode[] = [];
  for (let i = 0; i < N; i++)
    for (let j = i + 1; j < N; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < max)
        lines.push(
          <line key={`${i}-${j}`} x1={nodes[i].x} y1={nodes[i].y} x2={nodes[j].x} y2={nodes[j].y} stroke="#a78bfa" strokeOpacity={(1 - d / max) * 0.16} strokeWidth={1} />,
        );
    }
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {lines}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.big ? 2.6 : 1.5} fill={n.c} fillOpacity={n.big ? 0.8 : 0.45} />
      ))}
    </svg>
  );
};

const Blob: React.FC<{ color: string; x: number; y: number; size: number; drift: number; alpha: number }> = ({ color, x, y, size, drift, alpha }) => {
  const f = useCurrentFrame();
  const dx = Math.sin(f / 90 + drift) * 60;
  const dy = Math.cos(f / 110 + drift) * 40;
  return (
    <div
      style={{
        position: "absolute",
        left: `calc(${x}% - ${size / 2}px)`,
        top: `calc(${y}% - ${size / 2}px)`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(closest-side, ${color}, transparent)`,
        opacity: alpha,
        transform: `translate(${dx}px, ${dy}px)`,
      }}
    />
  );
};

export const Background: React.FC = () => {
  const { width, height } = useVideoConfig();
  const s = Math.max(width, height);
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <Blob color="rgba(167,139,250,0.30)" x={50} y={0} size={s * 0.8} drift={0} alpha={1} />
      <Blob color="rgba(251,113,133,0.20)" x={100} y={45} size={s * 0.5} drift={2} alpha={1} />
      <Blob color="rgba(34,211,238,0.16)" x={0} y={100} size={s * 0.5} drift={4} alpha={1} />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
        }}
      />
      <Network />
    </AbsoluteFill>
  );
};

/** Film grain + vignette on top of everything */
export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 85% at 50% 50%, transparent 55%, rgba(0,0,0,0.55))" }} />
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("grain.png")})`,
          backgroundPosition: `${(f * 37) % 256}px ${(f * 91) % 256}px`,
          opacity: 0.05,
          mixBlendMode: "overlay",
        }}
      />
    </AbsoluteFill>
  );
};
