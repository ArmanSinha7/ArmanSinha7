import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { PALETTE } from '../tokens';

interface Node3D {
  x: number;
  y: number;
  z: number;
  phase: number;
  group: number;
}

export const NeuralCanvas: React.FC<{
  opacity?: number;
  driftSpike?: number;
  highlightGroup?: number | null;
}> = ({ opacity = 1, driftSpike = 0, highlightGroup = null }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;

  const { nodes, edges } = useMemo(() => {
    const pts: Node3D[] = [];
    for (let i = 0; i < 48; i++) {
      const a = i * 2.3999632; // golden angle
      const r = 180 + ((i * 73) % 340);
      pts.push({
        x: Math.cos(a) * r,
        y: Math.sin(a * 1.15) * (r * 0.58),
        z: ((i * 97) % 420) - 210,
        phase: i * 0.45,
        group: i % 4,
      });
    }
    const links: [number, number][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dz = pts[i].z - pts[j].z;
        if (Math.hypot(dx, dy, dz) < 205) links.push([i, j]);
      }
    }
    return { nodes: pts, edges: links };
  }, []);

  const rotY = t * 0.14;
  const rotX = Math.sin(t * 0.19) * 0.12;
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);

  const proj = nodes.map((n) => {
    const x1 = n.x * cosY - n.z * sinY;
    const z1 = n.x * sinY + n.z * cosY;
    const y2 = n.y * cosX - z1 * sinX;
    const z2 = n.y * sinX + z1 * cosX;
    const scale = 680 / (680 + z2 + 260);
    return {
      sx: width * 0.5 + x1 * scale,
      sy: height * 0.5 + y2 * scale,
      scale,
      phase: n.phase,
      group: n.group,
    };
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: 'absolute', inset: 0, opacity }}
    >
      {edges.map(([i, j], idx) => {
        const a = proj[i];
        const b = proj[j];
        const focused =
          highlightGroup !== null &&
          a.group === highlightGroup &&
          b.group === highlightGroup;
        const color = focused
          ? PALETTE.cyan
          : driftSpike > 0.5 && idx % 5 === 0
            ? PALETTE.violet
            : PALETTE.blue;
        return (
          <line
            key={idx}
            x1={a.sx}
            y1={a.sy}
            x2={b.sx}
            y2={b.sy}
            stroke={color}
            strokeWidth={focused ? 1.8 : 0.9}
            strokeOpacity={focused ? 0.65 : 0.18 + driftSpike * 0.12}
          />
        );
      })}
      {proj.map((p, i) => {
        const pulse = 0.65 + 0.35 * Math.sin(t * 2.2 + p.phase);
        const focused = highlightGroup === null || p.group === highlightGroup;
        const fill =
          p.group === 2 && driftSpike > 0.3
            ? PALETTE.violet
            : i % 3 === 0
              ? PALETTE.cyan
              : PALETTE.blue;
        return (
          <circle
            key={i}
            cx={p.sx}
            cy={p.sy}
            r={(focused ? 3.8 : 2.1) * p.scale * (0.9 + 0.25 * pulse)}
            fill={fill}
            opacity={focused ? 0.45 + 0.55 * pulse : 0.16}
          />
        );
      })}
    </svg>
  );
};