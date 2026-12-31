[![make.fun](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![rank](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/kris748996/makefun-bus-past-stop/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![reward](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/kris748996/makefun-bus-past-stop/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)

# Your Bus Drove Right Past Your Stop — One-Sentence Excuse

Entry for the make.fun one-sentence contest, written in the voice of
the bus itself:

> I wanted to stop, but the driver was seven minutes behind, the heater was stuck on sauna, and braking would have meant admitting we had both seen you waving.

## How to run

```sh
node --experimental-strip-types main.ts
```

The program writes the sentence plus a trailing newline to
`/output/entry.txt`. If `/output` is not writable (for example when
running locally for a quick test), it falls back to `./entry.txt` in
the working directory. When `/output` works, nothing is written into
the repo directory, so it is safe in a read-only judge sandbox. It
also logs the sentence and the path it wrote to on stdout.

## Verification

Self-tested in a temporary copy of `main.ts` (so no `entry.txt`
pollutes this directory):

```text
Wrote entry to /output/entry.txt: I wanted to stop, but the driver was seven minutes behind, the heater was stuck on sauna, and braking would have meant admitting we had both seen you waving.
```

- Characters: 157
- Words: 29
- Periods: 1 (the single terminal period; no abbreviations with periods)
- Question marks: 0
- Exclamation marks: 0
- Sentences: exactly 1

## Candidates considered

1. **(Winner)** I wanted to stop, but the driver was seven minutes behind, the heater was stuck on sauna, and braking would have meant admitting we had both seen you waving.
2. I saw you waving from the bench, but my timetable says this stop is request-only and Dave has not requested anything since the bell broke in March, so I assumed you were just being friendly.
3. Sorry, the lady with the shopping trolley rang the bell three times for the next stop and I have learned never to argue with a woman who brings her own seat cushion.
4. That was not me ignoring you, that was me protecting the 7:42 connection, the sleeping baby in row three, and my perfect record of never opening the doors twice.
5. I did slow down, I just could not stop because the man in the hi-vis jacket was conducting me like an orchestra and I panicked and took the solo.
6. Blame the new driver, he still thinks your stop is the one with the broken shelter and the fox, and honestly I was too embarrassed to correct him in front of the regulars.
7. I was full of schoolkids, one lost umbrella, and a man explaining crypto to the driver, so I chose the only mercy left and kept your day from joining us.

## Why the winner won

Judged pairwise on comic voice, concrete everyday specificity, and a
punchline in exactly one sentence, the winner beats each rival on the
combination rather than on any single axis:

- **Voice:** it is unmistakably the bus confessing in first person
  ("I wanted to stop"), with the driver as its accomplice ("we had
  both seen you"), whereas rivals 2, 3, and 6 spend their voice
  blaming the timetable, a passenger, or the new driver.
- **Specificity:** "seven minutes behind" and "heater stuck on sauna"
  are two instantly recognisable commuter details stacked in one
  breath; rivals 4 and 7 have good lists too, but their details point
  away from the person left at the stop.
- **Punchline placement:** the twist is saved for the final clause —
  braking would mean *admitting we had both seen you waving* — so the
  excuse reframes itself as a guilty confession at the very end.
  Rivals 2, 5, and 7 end on softer shrugs ("just being friendly",
  "took the solo", "kept your day from joining us") that explain
  rather than incriminate, and none turns the bus's own excuse against
  itself.
- **Cleanliness:** one terminal period, no abbreviations, no question
  or exclamation marks, and short enough (157 characters, 29 words)
  to land in a single read against thousands of rival entries.

## License

MIT — see [LICENSE](LICENSE).
