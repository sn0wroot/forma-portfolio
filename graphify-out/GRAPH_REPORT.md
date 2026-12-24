# Graph Report - portfolio-motion  (2026-12-24)

## Corpus Check
- 6 files · ~9,067 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 14 nodes · 15 edges · 3 communities (2 shown, 1 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3371522`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SN0WROOT — Portfolio
- script.js
- section-motion-v2.js

## God Nodes (most connected - your core abstractions)
1. `background()` - 3 edges
2. `reveal()` - 3 edges
3. `play()` - 3 edges
4. `project()` - 3 edges
5. `nav` - 1 edges
6. `toggle` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (3 total, 1 thin omitted)

### Community 0 - "SN0WROOT — Portfolio"
Cohesion: 0.33
Nodes (5): GitHub Pages, SN0WROOT — Portfolio, Локальный запуск, Навигация, Настройка

### Community 2 - "section-motion-v2.js"
Cohesion: 0.80
Nodes (4): background(), play(), project(), reveal()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Not enough signal to generate questions. This usually means the corpus has no AMBIGUOUS edges, no bridge nodes, no INFERRED relationships, and all communities are tightly cohesive. Add more files or run with --mode deep to extract richer edges._