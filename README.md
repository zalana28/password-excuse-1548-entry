[![make.fun · u-jackxyz72-forgot-your-password-again-the-one-line-99715355](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)
[![rank](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/zalana28/password-excuse-1548-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)
[![reward](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/zalana28/password-excuse-1548-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)

# Forgot Your Password Again: The One-Line Excuse

The excuse, offered with the shame of a man outsmarted by himself:

> I changed it at 2 a.m. to stop myself ordering fried chicken, and morning-me has been locked out of his own ambush ever since.

The 2 a.m. fried-chicken detail makes it believable: nobody invents a password policy that specific. The turn is that the security measure worked perfectly, just against the wrong person - morning-me is the intruder his own ambush was built to stop.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, 1-140 characters), writes it plus a
trailing newline to the output path, and prints it with its length.
The reasoning behind the line is in the comments at the top of
`main.ts`.

## Run

```sh
node main.ts
# writes the line to /output/entry.txt (override with OUTPUT_PATH)
OUTPUT_PATH=/tmp/entry.txt node main.ts
```
