import type { ReactNode } from "react";

// Small SVG kit for the work-sample diagrams (UML-style activity, ERD, mapping).
// Colours come from the theme tokens through Tailwind fill/stroke utilities.

export const LINE = 15;

type Tone = "green" | "dim" | "amber" | "muted";

const STROKE: Record<Tone, string> = {
  green: "stroke-green",
  dim: "stroke-green-dim",
  amber: "stroke-amber",
  muted: "stroke-muted",
};
const FILL: Record<Tone, string> = {
  green: "fill-green",
  dim: "fill-green-dim",
  amber: "fill-amber",
  muted: "fill-muted",
};

export function Diagram({
  id,
  title,
  desc,
  width,
  height,
  minWidth = 720,
  top = 0,
  children,
}: {
  id: string;
  title: string;
  desc: string;
  width: number;
  height: number;
  minWidth?: number;
  /** Crop this many units off the top of the drawing. */
  top?: number;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-2" data-work-sample-diagram={id}>
      <figcaption className="text-meta text-green-dim text-xs">{title}</figcaption>
      <div className="border-green-dim bg-bg overflow-x-auto border">
        <svg
          viewBox={`0 ${top} ${width} ${height - top}`}
          role="img"
          aria-labelledby={`${id}-t ${id}-d`}
          className="h-auto w-full font-mono"
          style={{ minWidth }}
        >
          <title id={`${id}-t`}>{title}</title>
          <desc id={`${id}-d`}>{desc}</desc>
          <defs>
            <marker
              id={`${id}-arrow`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" className="fill-green" />
            </marker>
            <marker
              id={`${id}-arrow-amber`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" className="fill-amber" />
            </marker>
          </defs>
          {children}
        </svg>
      </div>
    </figure>
  );
}

/** Centered multi-line label. */
export function Label({
  x,
  y,
  lines,
  tone = "muted",
  size = 12,
  anchor = "middle",
  weight,
}: {
  x: number;
  y: number;
  lines: readonly string[];
  tone?: Tone | "white";
  size?: number;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  const top = y - ((lines.length - 1) * LINE) / 2;
  return (
    <text
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      className={tone === "white" ? "fill-white" : FILL[tone]}
    >
      {lines.map((l, i) => (
        <tspan key={i} x={x} y={top + i * LINE} dominantBaseline="middle">
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** Rounded activity box centered on (x, y). */
export function Activity({
  x,
  y,
  w,
  h = 44,
  lines,
  tone = "green",
  dashed,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  lines: readonly string[];
  tone?: Tone;
  dashed?: boolean;
}) {
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={10}
        className={`fill-panel ${STROKE[tone]}`}
        strokeWidth={1.5}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      <Label x={x} y={y} lines={lines} tone="white" size={11.5} />
    </g>
  );
}

/** Decision diamond centered on (x, y). */
export function Decision({
  x,
  y,
  w = 120,
  h = 70,
  lines,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  lines: readonly string[];
}) {
  return (
    <g>
      <path
        d={`M${x},${y - h / 2} L${x + w / 2},${y} L${x},${y + h / 2} L${x - w / 2},${y} Z`}
        className="fill-panel stroke-amber"
        strokeWidth={1.5}
      />
      <Label x={x} y={y} lines={lines} tone="amber" size={11} />
    </g>
  );
}

export function Start({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={9} className="fill-green" />;
}

export function End({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} className="stroke-green fill-none" strokeWidth={1.5} />
      <circle cx={x} cy={y} r={6} className="fill-green" />
    </g>
  );
}

/** Orthogonal connector through the given points, arrow at the end. */
export function Edge({
  id,
  points,
  label,
  labelAt,
  dashed,
  amber,
}: {
  id: string;
  points: readonly (readonly [number, number])[];
  label?: string;
  labelAt?: readonly [number, number];
  dashed?: boolean;
  amber?: boolean;
}) {
  const d = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  return (
    <g>
      <path
        d={d}
        fill="none"
        className={amber ? "stroke-amber" : "stroke-green"}
        strokeWidth={1.4}
        strokeDasharray={dashed ? "5 4" : undefined}
        markerEnd={`url(#${id}-arrow${amber ? "-amber" : ""})`}
      />
      {label && labelAt ? (
        <Label
          x={labelAt[0]}
          y={labelAt[1]}
          lines={[label]}
          tone={amber ? "amber" : "green"}
          size={10.5}
        />
      ) : null}
    </g>
  );
}

/** Horizontal swimlanes with a label column on the left. */
export function Lanes({
  x = 0,
  y,
  width,
  labelWidth = 120,
  lanes,
}: {
  x?: number;
  y: number;
  width: number;
  labelWidth?: number;
  lanes: readonly { name: readonly string[]; height: number }[];
}) {
  const tops = lanes.map((_, i) => y + lanes.slice(0, i).reduce((sum, l) => sum + l.height, 0));
  return (
    <g>
      {lanes.map((lane, i) => {
        const laneTop = tops[i]!;
        return (
          <g key={i}>
            <rect
              x={x}
              y={laneTop}
              width={width}
              height={lane.height}
              className="stroke-green-dim fill-none"
              strokeWidth={1}
            />
            <rect
              x={x}
              y={laneTop}
              width={labelWidth}
              height={lane.height}
              className="fill-panel stroke-green-dim"
              strokeWidth={1}
            />
            <Label
              x={x + labelWidth / 2}
              y={laneTop + lane.height / 2}
              lines={lane.name}
              tone="green"
              size={11.5}
            />
          </g>
        );
      })}
    </g>
  );
}

/** UML use case (ellipse) centered on (x, y). */
export function UseCase({
  x,
  y,
  rx = 110,
  ry = 22,
  lines,
  highlight,
}: {
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  lines: readonly string[];
  highlight?: boolean;
}) {
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx={rx}
        ry={ry}
        className={`fill-panel ${highlight ? "stroke-amber" : "stroke-green"}`}
        strokeWidth={highlight ? 2 : 1.5}
      />
      <Label x={x} y={y} lines={lines} tone={highlight ? "amber" : "white"} size={11} />
    </g>
  );
}

/** UML stick-figure actor; (x, y) is the hip point, label below the feet. */
export function Actor({ x, y, name }: { x: number; y: number; name: readonly string[] }) {
  return (
    <g className="stroke-green" strokeWidth={1.5} fill="none">
      <circle cx={x} cy={y - 40} r={11} />
      <path
        d={`M${x},${y - 29} V${y} M${x - 18},${y - 18} H${x + 18} M${x},${y} L${x - 14},${y + 28} M${x},${y} L${x + 14},${y + 28}`}
      />
      <g stroke="none">
        <Label x={x} y={y + 44} lines={name} tone="green" size={11} />
      </g>
    </g>
  );
}

/** Plain association line (no arrow). */
export function Assoc({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-green-dim" strokeWidth={1.2} />;
}

/** System boundary box with its name. */
export function Boundary({
  x,
  y,
  w,
  h,
  name,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="stroke-green fill-none" strokeWidth={1.5} />
      <Label x={x + w - 12} y={y + 16} lines={[name]} tone="green" size={11} anchor="end" />
    </g>
  );
}
