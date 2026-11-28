[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?ref=41fw6r6c)
[![rank](https://make.fun/badge/turkey-run-game-01/hajilok/turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/turkey-run-game-01/hajilok/turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?ref=41fw6r6c)

# FEATHERBREAK: The Great Thanksgiving Escape — 2.5D Illuminated 4-Stage Stealth-Action Turkey Runner

Outsmart **Farmer Barnaby** and his farm dog **Biscuit** — the hound cuts you off from the front with telegraphed pounces while Barnaby chases from behind, sniffs you out of hiding, and only a tossed acorn will distract him — vault roaring **425°F cast-iron & brick roasting ovens** reflecting across gleaming 2.5D perspective floors, weave through spinning **Damascus carving knives** and chopping cleavers, slip inside hollowed pumpkins and copper stockpots to vanish from his lantern beam, spring off bounce-hay bales onto high loft routes, lure Barnaby into **gravy slip traps**, detonate **flour-sack smoke blinds**, slam oven doors or bonk hanging copper pots with mouse-aimed acorns, and race **1,200 meters** from the **Golden Farmyard** through the **Harvest Barn**, **Applewood Pantry**, and **Roasting Kitchen** to the **Freedom Gate** across **Story Escape**, **Endless Harvest**, and **Chef's Frenzy (2x Score)** modes!

Built for the [`turkey-run-game-01`](https://make.fun/bounty/turkey-run-game-01?ref=41fw6r6c) competition on [make.fun](https://make.fun/r/41fw6r6c).

## Controls
- **Move**: `A` / `D` or `←` / `→`
- **Jump & Feather-Flutter**: `W` / `↑` / `Space` (hold in mid-air to glide; bounce off hay bales to reach upper loft plumes)
- **Duck / Hide in Cover**: `S` / `↓` / `E` inside pumpkins, haystacks, flour sacks, or copper stockpots
- **Gobble-Dash**: `Shift` or `Right-Click` (invulnerable burst + Close-Call graze combo)
- **Toss Harvest Acorn**: Aim & `Left-Click` (distract Farmer Barnaby and Biscuit the hound, burst flour sacks, drop hanging pots, or slam oven latches)
- **Pause / Mute**: `P` or `Esc` to pause, `M` to toggle procedural Web Audio bluegrass soundtrack & SFX

## Play Locally
```bash
node serve.ts
# Open http://127.0.0.1:8080 in Chrome (100% offline, zero external requests)
# Deterministic screenshot staging (live simulation, real renders only):
#   /?shot=kitchen  /?shot=barn  /?shot=escaped  (no query = title screen)
```

## Build Dossier
```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
