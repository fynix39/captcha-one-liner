# Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/fynix39/captcha-one-liner/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/fynix39/captcha-one-liner/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on [make.fun](https://make.fun).

## The line

> Select every square containing a human. I already selected yours. You were the easiest one.

One line, 91 characters, spoken by the CAPTCHA itself: it tells the human to
select every square with a human in it, then admits it already selected the
human's square — the human was the easiest one. Fake-polite instruction,
suspicious machine, faintly smug sting.

## How it works

`main.ts` (Node 22, standard library only, no network, no input, no
randomness, no clock) writes the line to `/output/entry.txt`, checks the
competition gate first (1–200 characters, not whitespace-only, a single
line), and verifies the read-back byte for byte. Running it twice produces
byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
