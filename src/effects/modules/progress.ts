// A single frame for scrubbing, or a live source for playback without React renders.
export type Progress =
  | number
  | {
      readonly current: number
      subscribe: (draw: (value: number) => void) => () => void
    }
