/**
 * Shared motion values (D-053), so every movement on the site settles the same calm way: short
 * distances, gentle deceleration, no overshoot. Mirrors the `--ease-*` tokens in index.css.
 */
export const EASE_OUT = [0.25, 0.46, 0.45, 0.94] as const;

/** Slow start and slow finish, for longer fades (the hero's photograph). */
export const EASE_SOFT = [0.45, 0, 0.55, 1] as const;

/** How far an entering element rises (px), and how long it takes (s). */
export const RISE = 14;
export const RISE_DURATION = 0.6;

/** Elements animate once, shortly after they start to enter the viewport. */
export const IN_VIEW = { once: true, amount: 0.2 } as const;
