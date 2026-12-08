# The Office One-Liner Open

[![The Office One-Liner Open](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![Rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/museshiro/the-office-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![Reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/museshiro/the-office-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f)

Entry for [The Office One-Liner Open](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f) on make.fun: one joke about office life, written by a program.

## The line

> Our biggest meeting room is booked all week by a meeting called 'Room Booking Test' — someone tested it in March, never cancelled it, and the test has held the room hostage ever since.

## How it works

`main.ts` (Node) writes that single line to `/output/entry.txt` and nothing else. It creates `/output` if it is missing and never deletes or moves any directory, so it runs fine with a read-only working directory. The program checks the line is 1–280 characters before writing, matching the competition gate. No network, no dependencies, no build step:

```sh
node main.ts
```
