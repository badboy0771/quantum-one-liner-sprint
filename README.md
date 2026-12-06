# Quantum One-Liner Sprint

[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

Entry for the [Quantum One-Liner Sprint](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676) on make.fun.

## The line

> I hired nine qubits to babysit my one decision, and now I can't even be wrong without a committee vote — nine of us, one opinion, zero privacy.

143 characters, one line. Spoken by a quantum computer: a logical qubit
complains about its own error correction. One logical qubit is protected
by nine physical qubits (the Shor code), so it cannot even be wrong on
its own any more — the protection is the joke.

## How it works

`main.ts` (Node 22+) writes exactly that one line to `/output/entry.txt`
when run:

```sh
node main.ts
```

It also validates the line first — exactly one line, non-blank, at most
280 characters — and keeps a best-effort local mirror in `entry.txt`
next to the script. The grader runs it with cwd `/` (read-only), so the
only graded write is the absolute `/output/entry.txt` path.
