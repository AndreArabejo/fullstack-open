# Failure signatures

Bugs I repeat, plus known traps to watch for. The two on the "Planted now" line go into cold checks and phone cards. They are the two Active signatures with the most recent commits.

**Planted now:** S7 unwired handler, S1 execution timing.

## JavaScript, React and Full Stack Open

| ID | Signature | Tell | Status | Seen |
|---|---|---|---|---|
| S1 | Execution timing: `fn` vs `fn()` | A function sits where a value belongs, or gets called where it should be handed over | Active | `a31440e` |
| S2 | Return-type blindness | A value is treated as a type it isn't: a method on the wrong result, an object rendered as text, a string compared with a number | Active | `0fa6f57`, `a31440e` |
| S3 | Context-bound syntax | A rule known in `onClick={}` isn't recognised in JSX `{}` | Active | `a31440e` |
| S4 | Silent render pass | The page has an empty spot, nothing crashes, and the rep gets called done | Active | `0fa6f57`, `a31440e` |
| S5 | Direct state mutation | `.push()` or a field assignment on state, and the screen doesn't change | Seeded, in rotation (studied in 2b) | |
| S6 | Read before the fetch resolves | The first render reads data that hasn't arrived, so it is `undefined` or the wrong type | Seeded, in rotation (studied in 2c) | |
| S7 | Unwired handler | A handler exists but one of its three stops is missing: defined in the parent, passed by name, called on click | Active | `93602e8` |

## CSS layout

| ID | Signature | Tell | Status | Unlocks at |
|---|---|---|---|---|
| L1 | Flex or grid blowout | Content that can't wrap (a long unbroken word, a `nowrap` title, a wide image) pushes its card wider than the track, because the item's automatic minimum size won't let it shrink. `min-width: 0` is missing. | Seeded | CSS 2 |
| L2 | `z-index` with no effect | The element is neither positioned nor a flex or grid item, or a parent's stacking context traps it | Seeded | CSS 2 |
| L3 | Collapsing `%` height | `height: 100%` does nothing, because the parent has no definite height | Seeded | CSS 2 |

## Evidence

- **`0fa6f57`, Dec 16.** `find` compared a string id with a number, so it matched nothing, and its result was rendered whole as if it were text (S2). The heading rendered empty and went unnoticed (S4).
- **`a31440e`, Dec 21.** An array method was called on the single object `find` returned (S2). A function was placed in JSX braces without being called (S1, S3), so the line rendered blank (S4).
- **`08a72f2`, Dec 26.** The availability line works: `some` runs on the array, and its boolean drives the ternary.
- **`93602e8`, Dec 26.** The button had no `onClick`, the child read a prop nobody passed, and the child was never rendered (S7).
- **`C3` and wrong, Dec 26 (S1).** "my assumption is => automatically is a 'return', thus the function kinda becomes a variable but that was wrong. It just hands over the function."

## Rules

- **Seeded** means a known trap I haven't hit in a commit yet. The first commit that shows it makes it **Active**.
- A seeded trap enters cold checks, cards and boss battles only after I've studied its topic.
- A new signature gets its own row the first time a commit shows it.
- It moves to **Quiet** after three clean cold checks in a row, on different days. It goes back to **Active** the next time it appears.
- `C3` and wrong: add one sentence under Evidence, in my own words, on why I was certain.

## Stuck-commit diagnoses

After a warm-up hits the 10-minute stop, the stuck commit is compared with the commit that finally works.

| Date | Stuck | Working | Bottleneck | Next cards aimed at |
|---|---|---|---|---|
| Dec 21 | `a31440e` | `08a72f2` | Data shape | S2, S1, S6 |
| Dec 26 | `93602e8` | open | Component wiring | S7, S1, S7 |

Bottlenecks: syntax recall, data shape, component wiring. For CSS: sizing, overflow, stacking.
