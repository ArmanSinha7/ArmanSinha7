import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  Easing,
} from 'remotion';
import { FONTS, PALETTE, SCENES } from './tokens';
import { NeuralCanvas } from './components/NeuralCanvas';
import stats from './liveStats.json';

const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

const fadeWindow = (frame: number, start: number, end: number, pad = 28) =>
  interpolate(frame, [start, start + pad, end - pad, end], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });

const BaseFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 72% 38%, ${PALETTE.navy} 0%, ${PALETTE.void} 62%)`,
      fontFamily: FONTS.display,
      color: PALETTE.ink,
      overflow: 'hidden',
    }}
  >
    {children}
  </AbsoluteFill>
);

const SceneFuture: React.FC = () => {
  const f = useCurrentFrame();
  const netOpacity = interpolate(f, [30, 180], [0, 0.85], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line1 = fadeWindow(f, 100, 320, 32);
  const line2 = fadeWindow(f, 320, 525, 32);
  return (
    <BaseFrame>
      <NeuralCanvas opacity={netOpacity} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'absolute', opacity: line1, fontSize: 54, letterSpacing: '0.18em', fontWeight: 500 }}>
          THE FUTURE IS BEING WRITTEN.
        </div>
        <div style={{ position: 'absolute', opacity: line2, fontSize: 54, letterSpacing: '0.16em', fontWeight: 600, color: PALETTE.blue }}>
          AND I&apos;M HERE TO UNDERSTAND IT.
        </div>
      </AbsoluteFill>
    </BaseFrame>
  );
};

const SceneBeginning: React.FC = () => {
  const f = useCurrentFrame();
  const op = fadeWindow(f, 0, SCENES.beginning.dur, 42);
  const rise = interpolate(f, [0, 120], [28, 0], { extrapolateRight: 'clamp', easing: easeOut });
  return (
    <BaseFrame>
      <NeuralCanvas opacity={0.28} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 140, opacity: op, transform: `translateY(${rise}px)` }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.26em', color: PALETTE.cyan, marginBottom: 20 }}>
          θ ← θ − η ∇J(θ)  ·  C++  ·  PYTHON  ·  SYSTEMS
        </div>
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: '-0.03em' }}>ARMAN SINHA</div>
        <div style={{ fontSize: 34, color: PALETTE.inkSoft, marginTop: 14 }}>Computer Science Engineer in the Making.</div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 20, letterSpacing: '0.22em', color: PALETTE.inkMuted, marginTop: 28 }}>
          VIT VELLORE &nbsp;|&nbsp; 2025–2029 &nbsp;|&nbsp; IIT MANDI AI &amp; DS MINOR
        </div>
      </AbsoluteFill>
    </BaseFrame>
  );
};

const FOUNDATION_STAGES = [
  { label: '01 / PROGRAMMING', detail: 'C · C++ · Python · Java · JS · TS · Dart · R · SQL' },
  { label: '02 / ALGORITHMS', detail: 'Arrays · Trees · Graphs · Recursion · Dynamic Programming' },
  { label: '03 / MATHEMATICS', detail: 'Linear Algebra · Probability · Calculus · Optimization' },
  { label: '04 / DATA', detail: 'NumPy · Pandas · Feature Engineering · Pipelines' },
  { label: '05 / MACHINE LEARNING', detail: 'Classifiers · Clustering · Backpropagation · Neural Networks' },
];

const SceneFoundation: React.FC = () => {
  const f = useCurrentFrame();
  const stageLen = SCENES.foundation.dur / FOUNDATION_STAGES.length;
  const idx = Math.min(FOUNDATION_STAGES.length - 1, Math.floor(f / stageLen));
  const local = f % stageLen;
  const op = fadeWindow(local, 0, stageLen, 20);
  const stage = FOUNDATION_STAGES[idx];
  return (
    <BaseFrame>
      <NeuralCanvas opacity={0.42} highlightGroup={idx % 4} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: op }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, letterSpacing: '0.32em', color: PALETTE.cyan, marginBottom: 18 }}>
          {stage.label}
        </div>
        <div style={{ fontSize: 40, color: PALETTE.inkSoft, letterSpacing: '0.02em' }}>{stage.detail}</div>
      </AbsoluteFill>
    </BaseFrame>
  );
};

const PROJECTS = [
  { title: 'TRUXIFY', tag: 'OPEN-SOURCE FORK · LOGISTICS', tech: 'Flutter · Node.js · FastAPI · Polygon', slot: 'public/screenshots/truxify-clip.mp4 (optional)' },
  { title: 'NUTRIGHAR', tag: 'OFFLINE-FIRST INDIAN NUTRITION', tech: 'Flutter · Dart · SQLite · Gemma 3 4B · Ollama', slot: 'public/screenshots/nutrighar-real.png' },
  { title: 'RUNRANGER', tag: 'AI OUTDOOR RUNNING COMPANION', tech: 'Python · FastAPI · TypeScript · Gemma 3 · Ollama', slot: 'public/screenshots/runranger-real.png' },
  { title: 'PHANTOM ROOM', tag: 'ESP32 ENVIRONMENTAL INTELLIGENCE', tech: 'ESP32 · React · TypeScript · FastAPI · Ollama', slot: 'public/screenshots/phantom-room-real.png' },
  { title: 'DSA & ML-LEARNING', tag: `${stats.dsaCppFiles} .CPP · ${stats.mlNotebooks} NOTEBOOKS`, tech: 'C++ · LeetCode · Python · Scikit-learn', slot: 'public/screenshots/dsa-real.png' },
];

const SceneBuilder: React.FC = () => {
  const f = useCurrentFrame();
  const slotDur = SCENES.builder.dur / PROJECTS.length;
  const idx = Math.min(PROJECTS.length - 1, Math.floor(f / slotDur));
  const local = f % slotDur;
  const op = fadeWindow(local, 0, slotDur, 22);
  const p = PROJECTS[idx];
  return (
    <BaseFrame>
      <NeuralCanvas opacity={0.22} />
      <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', padding: '0 120px', gap: 72, opacity: op }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.24em', color: PALETTE.cyan }}>{p.tag}</div>
          <div style={{ fontSize: 82, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 14 }}>{p.title}</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: PALETTE.inkMuted, marginTop: 22 }}>{p.tech}</div>
        </div>
        <div
          style={{
            width: 780,
            height: 460,
            borderRadius: 18,
            border: `1px solid ${PALETTE.border}`,
            background: PALETTE.surface,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 36,
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, letterSpacing: '0.2em', color: PALETTE.blue }}>
            REPLACE WITH REAL CAPTURE — DO NOT FAKE
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: PALETTE.inkSoft, marginTop: 12 }}>{p.slot}</div>
        </div>
      </AbsoluteFill>
    </BaseFrame>
  );
};

const SceneResearcher: React.FC = () => {
  const f = useCurrentFrame();
  const isLab = f > 420;
  const spike = interpolate(f, [120, 220, 380], [0, 1, 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const op = fadeWindow(f, 0, SCENES.researcher.dur, 32);
  return (
    <BaseFrame>
      <NeuralCanvas opacity={isLab ? 0.2 : 0.78} driftSpike={spike} highlightGroup={isLab ? null : 2} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 140px', opacity: op, textAlign: 'center' }}>
        {!isLab ? (
          <>
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.28em', color: PALETTE.violet, marginBottom: 24 }}>
              GNNTEMPORAL (CONCEPTUAL ONLY) · GATv2 → DRIFT → SUBGRAPH → ADAPTIVE GRU
            </div>
            <div style={{ fontSize: 48, fontWeight: 500, letterSpacing: '0.06em', lineHeight: 1.45 }}>
              THE QUESTION IS NEVER JUST WHETHER A MODEL WORKS.
              <br />
              <span style={{ color: PALETTE.blue }}>IT&apos;S WHY IT WORKS. HOW IT LEARNS. AND HOW IT ADAPTS.</span>
            </div>
          </>
        ) : (
          <>
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.28em', color: PALETTE.cyan, marginBottom: 24 }}>
              EXPERIMENTAL LAB · ESP32 ↔ LOCAL SERVER · DNS-PROTOCOL
            </div>
            <div style={{ fontSize: 46, fontWeight: 600 }}>Fresh Connection vs Reused (Keep-Alive)</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: PALETTE.inkMuted, marginTop: 22 }}>
              Fresh: {stats.esp32FreshMs ?? '[insert measured ms]'} &nbsp;|&nbsp; Reused: {stats.esp32ReusedMs ?? '[insert measured ms]'}
            </div>
          </>
        )}
      </AbsoluteFill>
    </BaseFrame>
  );
};

const ScenePresent: React.FC = () => {
  const f = useCurrentFrame();
  const op = fadeWindow(f, 0, SCENES.present.dur, 28);
  return (
    <BaseFrame>
      <NeuralCanvas opacity={0.26} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: op, gap: 28 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.28em', color: PALETTE.cyan }}>
          LIVE PUBLIC SNAPSHOT · VERIFIED {stats.verifiedDate}
        </div>
        <div style={{ display: 'flex', gap: 64, fontFamily: FONTS.mono, fontSize: 28, color: PALETTE.inkSoft }}>
          <span>{stats.publicRepos} Public Repos</span>
          <span>{stats.totalStars} Stars</span>
          <span>{stats.followers} GH Followers</span>
          <span>9.00/10 CGPA*</span>
        </div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 20, color: PALETTE.inkMuted }}>
          Hacktoberfest 2026 · Google AI Professional Certificate · *Previously reported
        </div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: PALETTE.blue, marginTop: 12 }}>
          github.com/ArmanSinha7 &nbsp;&nbsp;|&nbsp;&nbsp; linkedin.com/in/arman-sinha-7ab233365
        </div>
      </AbsoluteFill>
    </BaseFrame>
  );
};

const SceneNextChapter: React.FC = () => {
  const f = useCurrentFrame();
  const b1 = fadeWindow(f, 20, 140, 22);
  const b2 = fadeWindow(f, 130, 250, 22);
  const b3 = fadeWindow(f, 240, 380, 26);
  const end = interpolate(f, [370, 440], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOut });
  return (
    <BaseFrame>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 45% at 50% 108%, rgba(34,211,238,0.42) 0%, rgba(56,189,248,0.14) 40%, rgba(2,5,13,0) 75%)',
        }}
      />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'absolute', opacity: b1, fontSize: 56, letterSpacing: '0.24em' }}>STILL LEARNING.</div>
        <div style={{ position: 'absolute', opacity: b2, fontSize: 56, letterSpacing: '0.24em', color: PALETTE.cyan }}>STILL BUILDING.</div>
        <div style={{ position: 'absolute', opacity: b3, fontSize: 56, letterSpacing: '0.22em' }}>STILL JUST GETTING STARTED.</div>
        <div style={{ position: 'absolute', opacity: end, textAlign: 'center' }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: '0.12em' }}>ARMAN SINHA</div>
          <div style={{ fontSize: 28, letterSpacing: '0.32em', color: PALETTE.blue, marginTop: 18 }}>
            BUILDING TOWARDS THE AI FUTURE.
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 22, letterSpacing: '0.1em', color: PALETTE.inkSoft, marginTop: 34 }}>
            github.com/ArmanSinha7 &nbsp;&nbsp;·&nbsp;&nbsp; linkedin.com/in/arman-sinha-7ab233365
          </div>
        </div>
      </AbsoluteFill>
    </BaseFrame>
  );
};

export const Documentary: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={SCENES.future.from} durationInFrames={SCENES.future.dur}><SceneFuture /></Sequence>
    <Sequence from={SCENES.beginning.from} durationInFrames={SCENES.beginning.dur}><SceneBeginning /></Sequence>
    <Sequence from={SCENES.foundation.from} durationInFrames={SCENES.foundation.dur}><SceneFoundation /></Sequence>
    <Sequence from={SCENES.builder.from} durationInFrames={SCENES.builder.dur}><SceneBuilder /></Sequence>
    <Sequence from={SCENES.researcher.from} durationInFrames={SCENES.researcher.dur}><SceneResearcher /></Sequence>
    <Sequence from={SCENES.present.from} durationInFrames={SCENES.present.dur}><ScenePresent /></Sequence>
    <Sequence from={SCENES.nextChapter.from} durationInFrames={SCENES.nextChapter.dur}><SceneNextChapter /></Sequence>
  </AbsoluteFill>
);