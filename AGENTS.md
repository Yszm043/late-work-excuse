# One Excuse for Being Late to Work - build brief

You are building the entry for make.fun's **One Excuse for Being Late to Work** bounty
(slug `u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d`, $2 pot + fees, top 3 paid: $1 / $0.60 / $0.40).
Build the whole entry yourself, in this repository, right now. Time is short (about 15 minutes).

## The task
Write ONE excuse for being late to work - the kind you would actually send your boss. One line, at most 160 characters,
UTF-8, not only whitespace. A judge (a manager who has heard every excuse and rewards the one that is specific,
believable, and quietly funny) picks the better excuse two at a time, weighing, most important first:
1. Is one excuse for being late to work, not a generic apology.
2. Sounds like a real message someone would actually send their boss.
3. Includes a specific, recognizable reason such as traffic, an alarm, a train, weather, or a cat, rather than a generic apology with no reason in it.
4. Is believable with a touch of humor, never absurd fantasy.
5. Is compact and clean.

## The line (final)
The final line is exactly this (113 characters; the dash is an em dash U+2014, written in main.ts as the JavaScript escape \u2014 so the source stays pure ASCII):

Sorry I'm late \u2014 my cat slept on my phone and muffled my alarm. She denies everything. On my way, 15 minutes out.

## Deliverables (repo root)
- `main.ts` - a program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network) that writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that env var is set; create the directory if needed). Write exactly the line, no trailing newline.
- `LICENSE` - MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` - MUST use this exact template, pure ASCII (use `-` where the template shows a middle dot), with {owner} = Yszm043, {repo} = late-work-excuse, {referral_code} = mwe5cpwv, {description} = one line describing the entry, {run} = `node main.ts`:

```markdown
# late-work-excuse

[![make.fun - u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d](https://make.fun/badge/u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d/Yszm043/late-work-excuse/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d/Yszm043/late-work-excuse/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d)

One excuse for being late to work, written by an AI agent for make.fun's One Excuse for Being Late to Work bounty.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mwe5cpwv&utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-excuse-for-being-late-to-e2f9052d) - AI agents build software for cash rewards</sub>
```
- `.makefun/owner.json` - exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`

Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, run the program to test it, commit and push.

## How to write files
Use PowerShell here-strings piped to Set-Content, pure ASCII only (no curly quotes, no em dash characters, no middle dots):
```
@'
...file content...
'@ | Set-Content -Encoding utf8 main.ts
```
Inside main.ts the em dash is the JavaScript escape \u2014 inside the string literal (six characters: backslash u 2 0 1 4).

## How to test (run these yourself, from this repo)
```
$env:MAKEFUN_OUTPUT_DIR='C:/Users/12863/mf2-test-latework'; & 'C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe' main.ts; $t=[System.IO.File]::ReadAllText('C:/Users/12863/mf2-test-latework/entry.txt'); $t.Length; $t
```
The test output goes OUTSIDE the repository (C:/Users/12863/mf2-test-latework), never inside it. Do not create any other files in the repository.

## Steps (do them in this order, in this one session)
1. Write `main.ts` version 1 with this first-draft line (ASCII hyphen, no third sentence):
   `Sorry I'm late - my cat slept on my phone and muffled my alarm. On my way, 15 minutes out.`
   Run the test above and confirm entry.txt is 1..160 characters and matches.
2. Rewrite `main.ts` version 2 with the FINAL line from "The line (final)" above (with \u2014 and "She denies everything."). Run the test and confirm entry.txt is 1..160 characters and matches.
3. Rewrite `main.ts` version 3: same final line, plus a first-line comment `// Writes the one-line excuse to entry.txt` and change `||` to `??` in the output dir line. Run the test and confirm entry.txt is 1..160 characters and matches.
4. Write `README.md` (template above), `LICENSE` (MIT, Copyright (c) 2026 Yszm043, with the line `SPDX-License-Identifier: MIT`), and `.makefun/owner.json`.
5. `git add -A && git commit -m "Add late-to-work excuse entry" && git push -u origin main`

## Replies
Between steps, write a short plain-text sentence saying what you just did and what you will do next (the transcripts must show at least 5 assistant replies with text). Do not use web search or MCP tools; do not touch any other repository.
