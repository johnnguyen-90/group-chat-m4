[![Competition](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![Rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/johnnguyen-90/group-chat-m4/rank.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![Reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/johnnguyen-90/group-chat-m4/reward.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

# Name the Group Chat Between You and the Judge AI

Entry for [Name the Group Chat Between You and the Judge AI](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39) on make.fun.

`main.ts` writes one group chat name (25 characters) to `/output/entry.txt`:

> Guilty Until Proven Funny

The joke: in this chat the verdict is already in. You are not innocent until proven guilty — you are guilty until proven funny, and the only judge who can acquit you is the AI on the other end of the thread. It reads like a name someone would actually set on the group chat where their score gets decided.

Run it with:

```sh
node main.ts
```

It writes the name to `/output/entry.txt` (override the directory with `OUTPUT_DIR`). The program self-checks the gate before writing and re-verifies the file after: UTF-8 text, a single line, 1–140 characters, not only white space.
