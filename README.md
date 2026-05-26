# 💕 Valentine's App

A romantic Valentine's Day web app built with React + Vite.

## Setup

```bash
npm install
npm run dev
```

## Adding Your Images

Place your images inside `src/assets/` with these exact filenames:

| File | Page |
|------|------|
| `home.png` | Home page — the main question image |
| `yes.png` | Yes page — celebration image |
| `no.png` | No page — crossed-arms image |
| `final.png` | Final page — together forever image |

The placeholder images are already there so the app builds immediately. Just overwrite them with your own.

## Routes

| Path | Page |
|------|------|
| `/` | Home — "Will you be my Valentine?" |
| `/yes` | Yes — celebration + music trigger |
| `/no` | No — crossed-arms reaction |
| `/final` | Final — love message |

## Notes

- The **No** button flees the cursor and repositions itself randomly.
- Clicking **Next** on the Yes page triggers YouTube audio autoplay.
- Floating hearts animate in the background on the Home and Yes pages.
