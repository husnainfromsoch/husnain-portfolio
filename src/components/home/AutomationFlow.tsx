"use client";

import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

import { useId } from "react";
import { about } from "@/content/site";

/* Animated n8n-style workflow: trigger -> process -> 3 outputs.
   Pure SVG + SMIL animation (no JS loop), loops forever.
   Text comes from `about.automation` in src/content/site.ts. */

const DUR = "5s";
const W = 600;
const H = 400;

type Box = { x: number; y: number; w: number; h: number };

const TRIGGER: Box = { x: 28, y: 172, w: 124, h: 56 };
const PROCESS: Box = { x: 206, y: 172, w: 126, h: 56 };
const OUTPUTS: Box[] = [
  { x: 418, y: 82, w: 158, h: 52 },
  { x: 418, y: 174, w: 158, h: 52 },
  { x: 418, y: 266, w: 158, h: 52 },
];

const midY = (b: Box) => b.y + b.h / 2;
const PATH_IN = `M${TRIGGER.x + TRIGGER.w} ${midY(TRIGGER)} H${PROCESS.x}`;
const PATHS_OUT = OUTPUTS.map((o) => {
  const sx = PROCESS.x + PROCESS.w;
  const sy = midY(PROCESS);
  const ex = o.x;
  const ey = midY(o);
  const cx = (sx + ex) / 2;
  return `M${sx} ${sy} C${cx} ${sy} ${cx} ${ey} ${ex} ${ey}`;
});

/* Timeline (fractions of DUR) */
const T = {
  trigger: [0.01, 0.24],
  packetIn: [0.06, 0.28],
  process: [0.27, 0.5],
  outStart: [0.42, 0.46, 0.5],
  outLen: 0.2,
  end: 0.9,
};

const k = (...n: number[]) => n.map((v) => +v.toFixed(3)).join(";");

/** Opacity that fades in at `a` and out at `b`. */
function Pulse({ a, b }: { a: number; b: number }) {
  return (
    <animate
      attributeName="opacity"
      dur={DUR}
      repeatCount="indefinite"
      values="0;0;1;1;0;0"
      keyTimes={k(0, a, a + 0.02, b, Math.min(b + 0.04, 0.999), 1)}
    />
  );
}

function Packet({ path, start, end }: { path: string; start: number; end: number }) {
  return (
    <circle r="5" style={{ fill: "var(--accent)" }} opacity="0">
      <animateMotion
        dur={DUR}
        repeatCount="indefinite"
        path={path}
        calcMode="linear"
        keyPoints="0;0;1;1"
        keyTimes={k(0, start, end, 1)}
      />
      <animate
        attributeName="opacity"
        dur={DUR}
        repeatCount="indefinite"
        values="0;0;1;1;0;0"
        keyTimes={k(0, start, start + 0.01, end, end + 0.01, 1)}
      />
    </circle>
  );
}

function Node({
  box,
  title,
  app,
  badge,
  glow,
  check,
  animate,
}: {
  box: Box;
  title: string;
  app: string;
  badge: string;
  glow?: [number, number];
  check?: [number, number];
  animate: boolean;
}) {
  const { x, y, w, h } = box;
  const badgeSize = 28;
  const by = y + (h - badgeSize) / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="12"
        fill="#132A2F"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      {glow && (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="12"
          fill="none"
          strokeWidth="2"
          style={{ stroke: "var(--accent)" }}
          opacity="0"
        >
          {animate && <Pulse a={glow[0]} b={glow[1]} />}
        </rect>
      )}
      <rect
        x={x + 10}
        y={by}
        width={badgeSize}
        height={badgeSize}
        rx="7"
        style={{ fill: "var(--accent)" }}
      />
      <text
        x={x + 10 + badgeSize / 2}
        y={by + badgeSize / 2 + 3.5}
        textAnchor="middle"
        fontSize={badge.length > 1 ? 8.5 : 12}
        fontWeight="700"
        style={{ fill: "var(--on-accent)" }}
      >
        {badge}
      </text>
      <text x={x + 46} y={y + h / 2 - 3} fontSize="12" fontWeight="600" fill="#fff">
        {title}
      </text>
      <text x={x + 46} y={y + h / 2 + 13} fontSize="9.5" fill="rgba(255,255,255,0.55)">
        {app}
      </text>

      {check && (
        <g opacity={animate ? 0 : 1}>
          <circle cx={x + w - 4} cy={y + 4} r="9" fill="#fff" />
          <path
            d={`M${x + w - 8} ${y + 4} l3 3 l5 -6`}
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: "var(--ink)" }}
          />
          {animate && <Pulse a={check[0]} b={check[1]} />}
        </g>
      )}
    </g>
  );
}

export default function AutomationFlow() {
  const reduced = useReducedMotionAfterMount();
  const animate = !reduced;
  const gridId = useId().replace(/:/g, "");
  const a = about.automation;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={a.label}
      className="h-full w-full font-sans"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.09)" />
        </pattern>
      </defs>
      <rect width={W} height={H} style={{ fill: "var(--black)" }} />
      <rect width={W} height={H} fill={`url(#${gridId})`} />

      {/* Top bar */}
      <text x="28" y="40" fontSize="13" fontWeight="600" fill="#fff">
        {a.title}
      </text>
      <g>
        <rect x={W - 108} y="22" width="80" height="26" rx="13" fill="rgba(255,255,255,0.08)" />
        <circle cx={W - 92} cy="35" r="4" style={{ fill: "var(--accent)" }}>
          {animate && (
            <animate
              attributeName="opacity"
              values="1;0.3;1"
              dur="1.6s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <text x={W - 82} y="39" fontSize="11" fontWeight="500" fill="#fff">
          {a.status}
        </text>
      </g>

      {/* Connectors */}
      {[PATH_IN, ...PATHS_OUT].map((d) => (
        <path key={d} d={d} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
      ))}
      {/* Connection dots */}
      <circle cx={TRIGGER.x + TRIGGER.w} cy={midY(TRIGGER)} r="4" fill="#fff" />
      <circle cx={PROCESS.x} cy={midY(PROCESS)} r="4" fill="#fff" />
      <circle cx={PROCESS.x + PROCESS.w} cy={midY(PROCESS)} r="4" fill="#fff" />
      {OUTPUTS.map((o) => (
        <circle key={o.y} cx={o.x} cy={midY(o)} r="4" fill="#fff" />
      ))}

      {/* Moving data */}
      {animate && (
        <>
          <Packet path={PATH_IN} start={T.packetIn[0]} end={T.packetIn[1]} />
          {PATHS_OUT.map((d, i) => (
            <Packet key={d} path={d} start={T.outStart[i]} end={T.outStart[i] + T.outLen} />
          ))}
        </>
      )}

      {/* Nodes */}
      <Node box={TRIGGER} {...a.trigger} glow={[T.trigger[0], T.trigger[1]]} animate={animate} />
      <Node box={PROCESS} {...a.process} glow={[T.process[0], T.process[1]]} animate={animate} />
      {a.outputs.map((o, i) => {
        const done = T.outStart[i] + T.outLen;
        return (
          <Node
            key={o.title}
            box={OUTPUTS[i]}
            {...o}
            glow={[done, T.end]}
            check={[done + 0.01, T.end]}
            animate={animate}
          />
        );
      })}

      {/* Footer */}
      <text x="28" y={H - 26} fontSize="11" fill="rgba(255,255,255,0.55)">
        {a.footer}
      </text>
    </svg>
  );
}
