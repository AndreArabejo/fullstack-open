# Failure signatures

Bugs I repeat, plus known traps to watch for. The top two **Active** ones get planted in cold checks and phone cards.

**Planted now:** S2 return-type blindness, S1 execution timing.

## JavaScript, React and Full Stack Open

| ID | Signature | Tell | Status | Seen |
|---|---|---|---|---|
| S1 | Execution timing: `fn` vs `fn()` | A function sits where a value belongs, or gets called where it should be handed over | Active | `a31440e` |
| S2 | Return-type blindness | A method is used on a result that isn't the type it needs | Active | `0fa6f57`, `a31440e` |
| S3 | Context-bound syntax | A rule known in `onClick={}` isn't recognised in JSX `{}` | Active | `a31440e` |
| S4 | Silent render pass | The page has an empty spot, no error shows, and the rep gets called done | Active | `0fa6f57`, `a31440e` |
| S5 | Direct state mutation | `.push()` or a field assignment on state, and the screen doesn't change | Seeded | |
| S6 | Read before the fetch resolves | The first render reads data that hasn't arrived, so it is `undefined` or the wrong type | Seeded | |

## CSS layout

| ID | Signature | Tell | Status | Unlocks at |
|---|---|---|---|---|
| L1 | Flex or grid blowout | A long title pushes its card wider than the track, because the item's automatic minimum size won't let it shrink. `min-width: 0` is missing. | Seeded | CSS 2 |
| L2 | `z-index` with no effect | Either the element isn't positioned (or a flex or grid item), or a parent's stacking context traps it | Seeded | CSS 2 |
| L3 | Collapsing `%` height | `height: 100%` does nothing, because the parent has no definite height | Seeded | CSS 2 |

## Evidence

- **`0fa6f57`, Dec 16.** `find` compared a string id with a number, so it matched nothing (S2). The heading rendered empty and went unnoticed (S4).
- **`a31440e`, Dec 21.** An array method was called on the single object `find` returned (S2). A function was placed in JSX braces without being called (S1, S3), so the line rendered blank (S4).

## Rules

- **Seeded** means a known trap I haven't hit in a commit yet. The first commit that shows it makes it **Active**.
- A seeded trap enters cold checks, cards and boss battles only after I've studied its topic.
- A new signature gets its own row after it shows up in two commits.
- It moves to **Quiet** after three clean cold checks in a row, on different days. It goes back to **Active** the next time it appears.
- `C3` and wrong: add one sentence under Evidence, in my own words, on why I was certain.

## Stuck-commit diagnoses

After a warm-up hits the 10-minute stop, the stuck commit is compared with the commit that finally works.

| Date | Stuck | Working | Bottleneck | Next cards aimed at |
|---|---|---|---|---|
| Dec 21 | `a31440e` | open | Provisional: data shape | S2, S1, S6 |

Bottlenecks: syntax recall, data shape, component wiring. For CSS: sizing, overflow, stacking.
