# Poker training

Static pages served with GitHub Pages at card-flip.app/poker (linked into the card-flip repo as a submodule).

- `index.html`: landing page listing the training sections.
- `preflop.html`: preflop range trainer (charts from the preflop fundamentals and defending the blinds folders).
- `position.html`: playing in position lessons, charts and quizzes (`preflop.html#drill-position`).
- `facing-3bets.html`: facing 3-bets lessons (`preflop.html#drill-f3b`).
- `flop.html`: flop lessons (equity, nut ratio, c-betting, defending), drills in `postflop.html#drill-flop`.
- `turn.html`: turn lessons (turn c-bets, probes, delayed c-bets) with turn-card maps; drills in `postflop.html#drill-turn`.
- `river.html`: river lessons (value bets, bluffs, bluff-catching) with river-card maps; drills in `postflop.html#drill-river`.
- `3bet-pots.html`: 3-bet pot lessons (3-bettor and caller, flop to river) with card maps; drills in `postflop.html#drill-tbp`.
- `multiway.html`: multiway lessons; drills in `preflop.html#drill-mw` and `postflop.html#only-mw-q86-co`.
- `icm.html`: ICM lessons with an ICM / risk premium calculator and drill.
- `postflop.html`: postflop trainer, heads-up table drills for flop, turn and river solver spots (`#drill-<street>`, `#only-<id>`, `#chart-<id>`).
- `blinds.html`: defending the blinds lessons, charts and quizzes, with links that open each spot in the trainer (`preflop.html#only-<chart id>`, `#chart-<chart id>`, `#drill-blinds`).

Quiz stats stay in your browser (localStorage). Nothing personal is stored in this repo.

Practice pages: `quizzes.html` (generated quiz questions, range painting, speed round), `sims.html` (full-hand sims, survival run, short-stack shove or fold), `equity.html` (hand vs range simulator).
