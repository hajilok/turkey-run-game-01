// Biscuit the farm dog: a second chaser who cuts the turkey off from the
// FRONT while Farmer Barnaby chases from behind — the pincer that makes the
// escape a real corner. States: Trail (runs ahead, sniffs, waits) -> Pursue
// (closes from the front) -> Windup (telegraphed crouch) -> Pounce (ballistic
// leap; dash or jump over it) -> Tumble (missed: the turkey's window to slip
// past for +120). A thrown acorn beats a turkey: the hound chases the decoy
// instead. And hiding is no longer free — Biscuit sniffs hidden turkeys out
// of cover and barks Barnaby over. Joins the hunt from stage 2 (Harvest
// Barn); fully deterministic, no Math.random anywhere.

import { GROUND_Y, PHYSICS, clamp } from '../config.js';

export function createFarmDog(startX = 1500) {
  return { x: startX, y: GROUND_Y, vx: 0, vy: 0, facing: -1, state: 'trail', stateTimer: 0, runCycle: 0, sniffCycle: 0, pounceCooldown: 2.6, barkTimer: 0, speech: '', speechTimer: 0, targetX: startX, dodgeAwarded: false, sniffed: false };
}

export function updateFarmDog(d, t, f, course, st, dt, p, snd, stats, onHit, onClose, speedMult = 1) {
  d.pounceCooldown = Math.max(0, d.pounceCooldown - dt * speedMult);
  if (d.speechTimer > 0) d.speechTimer = Math.max(0, d.speechTimer - dt);
  if (d.barkTimer > 0) d.barkTimer = Math.max(0, d.barkTimer - dt);
  // Never let the hound fall a screen behind the bird: trot back ahead.
  if (t.x - d.x > 950) { d.x = t.x + 700; d.y = GROUND_Y; d.vy = 0; if (d.state === 'pounce') d.state = 'trail'; }
  d.x = clamp(d.x, 40, course.lengthPx - 60);

  // A thrown acorn beats a turkey: the hound chases the decoy instead.
  if (d.state !== 'pounce' && d.state !== 'tumble' && d.state !== 'windup') {
    const dc = course.decoys[course.decoys.length - 1];
    const lure = dc && (dc.timer === undefined || dc.timer > 0) && Math.abs(dc.x - d.x) < 560 ? dc : null;
    if (lure && d.state !== 'distracted') {
      Object.assign(d, { state: 'distracted', stateTimer: 2.4, targetX: lure.x, speech: 'WOOF? ...', speechTimer: 1.4 });
      if (snd) snd.playBark();
    }
  }

  if (d.state === 'distracted') {
    d.stateTimer -= dt;
    const dx = d.targetX - d.x;
    if (Math.abs(dx) > 26) { d.facing = dx >= 0 ? 1 : -1; d.x += d.facing * 330 * speedMult * dt; d.runCycle += dt * 11; }
    else d.sniffCycle += dt;
    if (d.stateTimer <= 0) Object.assign(d, { state: 'trail', stateTimer: 0, sniffed: false });
    return;
  }

  if (d.state === 'tumble') {
    d.stateTimer -= dt; d.vx *= Math.max(0, 1 - dt * 6); d.x += d.vx * dt;
    if (!d.dodgeAwarded && t.x > d.x + 240) {
      d.dodgeAwarded = true; stats.houndDodges += 1;
      stats.score += Math.round(120 * (stats.scoreMult || 1));
      p.spawnCallout(t.x, t.y - 96, 'OUTRAN THE HOUND! +120', '#ffd24d', 1.05);
      if (snd) snd.playCloseCall(stats.combo);
    }
    if (d.stateTimer <= 0) Object.assign(d, { state: 'trail', stateTimer: 0, pounceCooldown: Math.max(d.pounceCooldown, 1.2) });
    return;
  }

  if (d.state === 'windup') {
    d.stateTimer -= dt;
    if (t.hidden) { Object.assign(d, { state: 'trail', stateTimer: 0 }); return; }
    if (d.stateTimer <= 0) {
      d.facing = t.x >= d.x ? 1 : -1;
      Object.assign(d, { state: 'pounce', vx: d.facing * 520 * speedMult, vy: -540, speech: 'WOOF!', speechTimer: 0.8 });
      if (snd) snd.playBark();
    }
    return;
  }

  if (d.state === 'pounce') {
    d.vy = Math.min(d.vy + PHYSICS.gravity * dt, PHYSICS.maxFallSpeed);
    d.x += d.vx * dt; d.y += d.vy * dt;
    const dx = Math.abs(t.x - d.x), dy = Math.abs(t.y - 30 - (d.y - 26));
    if (!t.hidden && dx < 52 && dy < 64) {
      if (t.dashTimer > 0) onClose(t.x, t.y - 54, 'HOUND HURDLE!');
      else onHit('BISCUIT THE FARM DOG', d.facing * 300, -330);
      Object.assign(d, { state: 'tumble', stateTimer: 1.15, vx: -d.facing * 120, dodgeAwarded: false });
      return;
    }
    if (!t.hidden && dx < 96 && dy < 120 && t.y < GROUND_Y - 30) onClose(t.x, t.y - 52, 'OVER THE HOUND!');
    if (d.y >= GROUND_Y) {
      d.y = GROUND_Y; d.vy = 0; p.spawnDustPuff(d.x, GROUND_Y, -d.facing, 7);
      Object.assign(d, { state: 'tumble', stateTimer: 1.15, vx: -d.facing * 120, dodgeAwarded: false });
    }
    return;
  }

  if (d.state === 'sniff') {
    d.stateTimer -= dt; d.sniffCycle += dt;
    if (d.stateTimer <= 0) {
      // Sniffed out! Bark Barnaby over to the hiding spot.
      Object.assign(d, { state: 'pursue', speech: 'WOOF! WOOF!', speechTimer: 1.6, sniffed: true });
      Object.assign(f, { state: 'search', stateTimer: 3.6, searchTargetX: t.x, facing: t.x >= f.x ? 1 : -1, speech: 'THE HOUND FOUND YE!', speechTimer: 2 });
      f.alertLevel = 1;
      p.spawnCallout(t.x, t.y - 118, 'SNIFFED OUT!', '#ffb14d', 1.15);
      if (snd) snd.playBark();
    }
    return;
  }

  // Trail / pursue share the ground game.
  const toT = t.x - d.x, dist = Math.abs(toT);
  if (t.hidden && dist < 150 && !d.sniffed) {
    Object.assign(d, { state: 'sniff', stateTimer: 1.1, facing: toT >= 0 ? 1 : -1 });
    return;
  }
  if (!t.hidden && dist < 470 && d.state !== 'pursue') {
    Object.assign(d, { state: 'pursue', speech: 'WOOF!', speechTimer: 1.2 });
    p.spawnCallout(d.x, d.y - 92, '! HOUND !', '#ffb14d', 1.05);
    if (snd) snd.playBark();
  } else if (t.hidden && d.state === 'pursue') {
    Object.assign(d, { state: 'trail', stateTimer: 0 });
  }

  if (d.state === 'pursue') {
    d.facing = toT >= 0 ? 1 : -1;
    if (dist > 132) { d.x += d.facing * 404 * speedMult * dt; d.runCycle += dt * 13; }
    else d.runCycle += dt * 4;
    if (dist < 200 && d.pounceCooldown <= 0) { Object.assign(d, { state: 'windup', stateTimer: 0.32 }); return; }
    if (dist > 640) Object.assign(d, { state: 'trail', stateTimer: 0 });
    if (!t.hidden && dist < 44 && Math.abs(t.y - d.y) < 56) {
      if (t.dashTimer > 0) onClose(t.x, t.y - 50, 'SLIP PAST THE HOUND!');
      else onHit('BISCUIT THE FARM DOG', d.facing * 280, -320);
    }
    return;
  }

  // Trail: hold a point ~300px ahead of the turkey, sniffing, waiting.
  const holdX = t.x + 300, hdx = holdX - d.x;
  if (Math.abs(hdx) > 42) { d.facing = hdx >= 0 ? 1 : -1; d.x += d.facing * 330 * speedMult * dt; d.runCycle += dt * 11; }
  else { d.sniffCycle += dt; d.facing = Math.sin(d.sniffCycle * 1.4) > 0 ? 1 : -1; }
  if (!t.hidden) d.sniffed = false;
}
