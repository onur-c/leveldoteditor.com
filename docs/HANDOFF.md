# Handoff

> Updated: 2026-12-08 · Verified against: CI and 1280 px dark renders of Changelog and How to Navigate · Status: published

Current state only; replace, never append. History is `git log`, reasons are in DECISIONS.md.

## Where it stands

- Live at `https://leveldoteditor.com` (GitHub Pages, HTTPS enforced, certificate until 2027-02-24, renewed
  by GitHub). `www` and the old `onur-c.github.io/leveldoteditor.com/` redirect to it.
- SGI workstation visual system with top folder-tab docs navigation (ADR-006).
- Docs short and hand-written (ADR-002, ADR-005), grouped in top folder tabs (ADR-004, ADR-006): Getting
  started (Quick Start); Level editor (How to Navigate, Basics, Modeling, Texturing and UV, Themes, Shortcuts);
  Godot (Link Godot, Leveldot screen); Experimental (Entities, New entities, Logic); Releases (Changelog).
- The home page leads with modelling, UV and texturing; entities and logic have one tagged line.
- Changelog's latest entry is 0.334 (editor master f65606e98): it merges the unshared 0.289 entry with
  everything up to app 0.334.0, for the next itch.io build. Texturing, Basics and How to Navigate describe
  that build (Materials drawer, UV Mapping in Tools, UV Edit (U), Select Circle, opposite / unlit views);
  `ui-window.jpg` is a 2026-12-08 smoke render of that layout.

## Not verified

- Not checked on a physical phone, Safari, or Firefox; the 2026-12-08 pages only on 1280 px dark.
- The strips `ui-blockout.jpg`, `ui-transform.jpg` (no U button) and the home screenshots predate the
  0.327 top-row change.

## Open requests

- none

## Uncommitted work

- none
