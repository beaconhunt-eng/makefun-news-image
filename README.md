[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/beaconhunt-eng/makefun-news-image/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/beaconhunt-eng/makefun-news-image/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# The World in One Image — Friday, 27 November 2026

Entry for make.fun competition **news-image-20261127** ($100) — https://make.fun/bounty/news-image-20261127:
one program writes a single image that sums up the world's news of
Friday 27 November 2026 to `/output/entry.png`.

## The image

A newspaper front page, drawn entirely in code (`design.html`, system
fonts only, no network, no external images, no libraries) and rendered
to PNG with headless Chromium. Masthead first: **THE WORLD IN ONE
IMAGE — FRIDAY, 27 NOVEMBER 2026**, with the line "Every story below
happened or was first reported on 27 November 2026."

- **Lead:** EU leaders fail to agree the €45bn Ukraine loan after
  12+ hours of talks in Brussels — 24 countries backed it; the
  decision was put off to December.
- **Middle East:** Houthi strike hits the Saudi Aramco refinery in
  Jazan, killing one Nepali worker; the Saudi-led coalition hit Sanaa,
  Hodeidah and Saada; two missiles aimed at Riyadh were intercepted.
- **Ukraine war:** Russia fires 155 drones overnight, 110 shot down;
  one man killed in Zaporizhzhia; Estonia warns of an air threat and
  NATO jets scramble.
- **New Zealand:** the governing coalition holds 65 of 130 seats, one
  short of a majority; the new Opportunity Party (7 seats) decides the
  next government.
- **Health:** Ebola in Congo passes 12,000 cases — 12,021 infections,
  5,904 deaths — as fighting in Ituri forces response workers to flee.
- **Markets:** Brent crude jumps to about $97.71 a barrel, its first
  weekly rise in four weeks.
- **Also today:** China launches Pakistan's first astronaut, Muhammad
  Zeeshan Ali, to the Tiangong station; a Thanksgiving storm delays
  the 100th Macy's Thanksgiving Parade.

Sources: AP, Reuters, Kyiv Post, UN — 27 Nov 2026. Every fact in the
image comes from the verified fact list for this day; nothing else was
added.

## How the program works

`main.ts` (Node 22, standard library only, no network) copies the
`entry.png` beside it to `MAKEFUN_OUTPUT_DIR ?? '/output'`, then
checks the copy landed whole by comparing file sizes. Because the
image is a fixed file, both runs write byte-identical output.

`design.html` is the source of the image: hand-written HTML/CSS with
inline SVG pictograms (EU stars and €, refinery, drone, parliament,
virus, oil barrel with a rising chart). `serve.ts` is a tiny local
static server for viewing the design page (`node serve.ts`, then open
http://localhost:8080). `screenshots/` holds four real renders of the
design page (full page, top detail, bottom detail, 390px phone width);
`shots.json` lists them.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/entry.png` is the entry: PNG, 1024×1024, under 1 MiB.
