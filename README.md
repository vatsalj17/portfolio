# portfolio

A minimal, terminal-inspired personal portfolio showcasing systems programming, binary analysis, and low-level tooling.

## Stack
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (lazy-loaded interactive terminal overlay)
- Theme: Catppuccin Mocha

## Local Development

```bash
npm install
npm run dev
```

## Features
- Single source of truth in `src/data/portfolioData.js` shared by page sections and the terminal filesystem.
- Press `` ` `` (or click the terminal button) to open the simulated shell (`help`, `neofetch`, `ls`, `cd`, `cat`, `pwd`, `echo`, `whoami`, `matrix`, `clear`, `exit`).
- Build-time `last updated` timestamp pulled from the latest git commit date.
