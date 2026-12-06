# Handoff

> Updated: 2026-12-06 · Verified against: CI and 1280 px / 390 px dark + light renders · Status: local master ready to push

Current state only; replace, never append. History is `git log`, reasons are in DECISIONS.md.

## Where it stands

- Live at `https://leveldoteditor.com` (GitHub Pages, HTTPS enforced, certificate until 2027-02-24, renewed
  by GitHub). `www` and the old `onur-c.github.io/leveldoteditor.com/` redirect to it.
- Site redesigned with the SGI workstation visual system and top folder-tab docs navigation (ADR-006):
  cool-putty light and deep-slate dark palettes, crisp 3 px corners, 1 px machined bevels, recessed screenshot
  wells, and a shared-seam feature grid. Local `master` holds the redesign; not pushed yet.
- Docs short and hand-written (ADR-002, ADR-005), grouped in top folder tabs (ADR-004, ADR-006): Getting
  started (Quick Start); Level editor (How to Navigate, Basics, Modeling, Texturing and UV, Themes, Shortcuts);
  Godot (Link Godot, Leveldot screen); Experimental (Entities, New entities, Logic); Releases (Changelog).
- The home page leads with modelling, UV and texturing; entities and logic have one tagged line.

## Not verified

- Verified on 1280 px dark/light desktop and 390 px mobile renders for Home, Quick Start, Modeling, and
  Shortcuts. Not checked on a physical phone, Safari, or Firefox.
- Public builds older than app 0.290.0 still open an in-app manual on F1, while the site says F1 opens the
  docs. The next Changelog entry should say that Help → Open Docs replaced the in-app manual and tutorial.

## Open requests

- Push local `master` to publish the SGI workstation redesign once the user confirms.

## Uncommitted work

- none
