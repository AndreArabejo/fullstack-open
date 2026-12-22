# Failure signatures

Bugs I repeat, each backed by a commit. The top two active ones get planted in cold checks and phone cards.

**Planted now:** S2 return-type blindness, S1 execution timing.

| ID | Signature | Tell | Status | Seen |
|---|---|---|---|---|
| S1 | Execution timing: `fn` vs `fn()` | A function sits where a value belongs, or gets called where it should be handed over | Active | `a31440e` |
| S2 | Return-type blindness | A method is used on a result that isn't the type it needs | Active | `0fa6f57`, `a31440e` |
| S3 | Context-bound syntax | A rule known in `onClick={}` isn't recognised in JSX `{}` | Active | `a31440e` |
| S4 | Silent render pass | The page has an empty spot, no error shows, and the rep gets called done | Active | `0fa6f57`, `a31440e` |

## Evidence

- **`0fa6f57`, Dec 16.** `find` compared a string id with a number, so it matched nothing (S2). The heading rendered empty and went unnoticed (S4).
- **`a31440e`, Dec 21.** An array method was called on the single object `find` returned (S2). A function was placed in JSX braces without being called (S1, S3), so the line rendered blank (S4).

## Rules

- A signature gets a new row only after it shows up in two separate commits.
- It moves to **Quiet** after three clean cold checks in a row, on different days.
- It goes back to **Active** the next time it appears.
- `C3` and wrong: add one sentence under Evidence, in my own words, on why I was certain.

## Stuck-commit diagnoses

After a warm-up hits the 10-minute stop, the stuck commit is compared with the commit that finally works.

| Date | Stuck | Working | Bottleneck: syntax recall, data shape or wiring | Next cards aimed at |
|---|---|---|---|---|
| Dec 21 | `a31440e` | open | Provisional: data shape | S2, S1, S1 |
