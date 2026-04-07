# b2b-sandbox

Experimental sandbox for [back2back](https://github.com/omar-nema/mixgraph) (`/Users/omar/Desktop/back2back`).

## Purpose

This is a throwaway copy of the main project for testing changes before they go to prod. The workflow:

1. Copy files from `back2back/` excluding `CLAUDE.md`, `.git`, and anything gitignored (node_modules, __pycache__, .venv, output dirs, .claude/worktrees, etc.)
2. Experiment freely here — break things, try approaches
3. Once a fix is validated, port the minimal change back to the main project

## Current experiment

**Mobile autoplay fix** — On mobile Safari, tapping a track card loads it into the SoundCloud player but doesn't auto-play. Desktop works because `setupScWidget()` explicitly calls `scWidget.play()` in the READY handler. Mobile's `selectMobileTrack()` is missing this. Testing whether adding an explicit `play()` call (and/or a silent audio unlock) fixes it.

## Reference

See the main project's `CLAUDE.md` at `/Users/omar/Desktop/back2back/CLAUDE.md` for full project docs (structure, commands, style preferences, color system, etc.). All the same conventions apply here.
