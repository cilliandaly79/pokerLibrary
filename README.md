# Poker training

Static pages served with GitHub Pages at card-flip.app/poker (linked into the card-flip repo as a submodule).

- `index.html`: landing page listing the training sections.
- `preflop.html`: preflop range trainer (charts from the preflop fundamentals and defending the blinds folders).
- `position.html`: playing in position lessons, charts and quizzes (`preflop.html#drill-position`).
- `facing-3bets.html`: facing 3-bets lessons (`preflop.html#drill-f3b`).
- `flop.html`: flop lessons (equity, nut ratio, c-betting, defending), drills in `postflop.html#drill-flop`.
- `turn.html`: turn lessons (turn c-bets, probes, delayed c-bets) with turn-card maps; drills in `postflop.html#drill-turn`.
- `postflop.html`: postflop trainer, heads-up table drills for flop, turn and river solver spots (`#drill-<street>`, `#only-<id>`, `#chart-<id>`).
- `blinds.html`: defending the blinds lessons, charts and quizzes, with links that open each spot in the trainer (`preflop.html#only-<chart id>`, `#chart-<chart id>`, `#drill-blinds`).

Quiz stats stay in your browser (localStorage). Nothing personal is stored in this repo.
