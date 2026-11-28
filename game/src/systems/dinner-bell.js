// The Dinner Bell: Thanksgiving's countdown. Story mode gives Pippin 90
// seconds before the bell rings and Farmer Barnaby goes LAST CALL —
// +25% chase speed, faster knife throws, faster kitchen volleys. It is the
// run's clock: escape before the bell for the Beat the Bell medal, or survive
// an enraged farmer after it. Fully deterministic, no Math.random anywhere.

export const DINNER_BELL_SECONDS = { story: 90, endless: 120, frenzy: 60 };

export function createDinnerBell(modeId = 'story') {
  const total = DINNER_BELL_SECONDS[modeId] || DINNER_BELL_SECONDS.story;
  return { total, remaining: total, rung: false };
}

export function resetDinnerBell(bell, modeId = 'story') {
  const total = DINNER_BELL_SECONDS[modeId] || DINNER_BELL_SECONDS.story;
  bell.total = total; bell.remaining = total; bell.rung = false;
  return bell;
}

// Tick once per fixed step while playing. Returns true exactly once, on the
// frame the bell rings.
export function tickDinnerBell(bell, dt) {
  if (bell.rung) return false;
  bell.remaining = Math.max(0, bell.remaining - dt);
  if (bell.remaining <= 0) { bell.rung = true; return true; }
  return false;
}

export function formatDinnerBell(bell) {
  const s = Math.ceil(bell.remaining);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function dinnerBellUrgency(bell) {
  if (bell.rung) return 'rung';
  if (bell.remaining <= 20) return 'low';
  return 'calm';
}
