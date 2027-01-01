export const PALETTE = {
  void: '#02050d',
  navy: '#060f22',
  surface: 'rgba(11, 21, 42, 0.78)',
  border: 'rgba(30, 58, 95, 0.85)',
  blue: '#38bdf8',
  cyan: '#22d3ee',
  violet: '#818cf8',
  ink: '#f8fafc',
  inkSoft: '#cbd5e1',
  inkMuted: '#94a3b8',
} as const;

export const FONTS = {
  display: "'SF Pro Display', 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
  mono: "'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace",
} as const;

export const FILM = {
  width: 1920,
  height: 1080,
  fps: 60,
  durationInFrames: 4800, // 80s
} as const;

export const SCENES = {
  future: { from: 0, dur: 540 },        // 00:00 - 00:09
  beginning: { from: 540, dur: 600 },   // 00:09 - 00:19
  foundation: { from: 1140, dur: 720 }, // 00:19 - 00:31
  builder: { from: 1860, dur: 1140 },   // 00:31 - 00:50
  researcher: { from: 3000, dur: 720 }, // 00:50 - 01:02
  present: { from: 3720, dur: 480 },    // 01:02 - 01:10
  nextChapter: { from: 4200, dur: 600 },// 01:10 - 01:20
} as const;