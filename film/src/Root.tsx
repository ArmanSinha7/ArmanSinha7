import React from 'react';
import { Composition } from 'remotion';
import { Documentary } from './Documentary';
import { FILM } from './tokens';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Documentary"
    component={Documentary}
    durationInFrames={FILM.durationInFrames}
    fps={FILM.fps}
    width={FILM.width}
    height={FILM.height}
  />
);