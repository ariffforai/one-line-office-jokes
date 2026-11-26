# One-Line Office Jokes

[![make.fun](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)
[![Rank](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/ariffforai/one-line-office-jokes/rank.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)
[![Reward](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/ariffforai/one-line-office-jokes/reward.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)

An entry for the [One-Line Office Jokes](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc) bounty on [make.fun](https://make.fun).

## The entry

`main.ts` (Node 22, standard library only, deterministic) writes one original
one-line joke about office life to `/output/entry.txt`:

> I replied-all asking everyone to stop replying all, and 400 people replied all to agree.

88 characters, 88 bytes, a single line of pure printable ASCII — inside the
competition's 1–199 character gate. The joke turns on a real detail of office
life (reply-all) and lands its laugh in the last few words.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The program validates the entry before writing: 1–199 characters, single line,
pure printable ASCII, byte length equal to character count, and a byte-exact
read-back check of the file on disk.
