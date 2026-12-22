# Skill map: Part 2 and CSS

Read upward from a stalled node to find the JavaScript primitive underneath it.

```mermaid
flowchart TD
  subgraph JS["JavaScript primitives"]
    P1["A function is a value"]
    P2["Calling returns a result"]
    P3["Arrays of objects"]
    P4["undefined and true/false"]
    P5["Copy vs mutate"]
  end

  P1 --> F1["[!] fn, fn(), arrow wrapper"]
  P2 --> F1
  P3 --> F2["[~] Props"]
  F1 --> F3["[~] map"]
  F2 --> F3
  P3 --> F3
  F3 --> F4["[!] filter, find, some"]
  P2 --> F4
  P4 --> F4
  F1 --> F5["[ ] Passing functions"]
  F2 --> F5
  F4 --> F6["[ ] List updates in state"]
  P5 --> F6
  F5 --> FB["[ ] Tattoo flash board"]
  F6 --> FB
  FB --> E2["[ ] 2e styles"]
  subgraph CSS["CSS layout"]
    C1["[ ] CSS 1: cascade, custom properties, clamp"]
    C2["[ ] CSS 2: Flexbox, Grid, overflow, stacking"]
  end

  C1 --> C2
  C2 --> BOSS
  E2 --> SUB["[ ] Submit Part 2"]
  SUB --> BOSS{{"Boss battle: Part 2"}}
```

| Mark | Meaning |
|---|---|
| `[ ]` | Not closed |
| `[A]` | Bronze-A: held from blank in one context (or, for CSS, one kind of stress). Next session resumes at the second. |
| `[B]` | Bronze-B: held in both, but the push, rating or explanation is missing |
| `[~]` | Bronze: closed |
| `[!]` | Closed, but failed a later cold check. Returns as a warm-up. |
| `[★]` | Gold: held cold on a later day in a new situation, with my model written in `MODELS.md` |

The marks are a study aid. The database decides what is closed.
