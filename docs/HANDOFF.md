# Handoff

> Updated: 2026-12-04 · Verified against: CI and headless renders · Status: idle

Current state only; replace, never append. History is `git log`, reasons are in DECISIONS.md.

## Where it stands

- Live at `https://leveldoteditor.com` (GitHub Pages, HTTPS enforced, certificate until 2027-02-24, renewed
  by GitHub). `www` and the old `onur-c.github.io/leveldoteditor.com/` redirect to it.
- Docs short and hand-written (ADR-002, ADR-005), grouped in the sidebar (ADR-004): Getting started (Quick
  Start); Level editor (How to Navigate, Basics, Modeling, Texturing and UV, Themes, Shortcuts); Godot (Link
  Godot, Leveldot screen); Experimental (Entities, New entities, Logic); Releases (Changelog).
- The home page leads with modelling, UV and texturing; entities and logic have one tagged line.

## Not verified

- Rendering checked with headless Edge (1440 px dark, 390 px in iframes). Not seen on a real phone, Safari
  or Firefox; the new pages were not looked at in the light theme.
- Public builds older than app 0.290.0 still open an in-app manual on F1, while the site says F1 opens the
  docs. The next Changelog entry should say that Help → Open Docs replaced the in-app manual and tutorial.

## Open requests

- none

## Uncommitted work

- none
