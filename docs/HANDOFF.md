# Handoff

> Updated: 2026-12-12 · Verified against: CI, headless Edge renders of the new home page (1440 px dark and light, 390 px) · Status: published

Current state only; replace, never append. History is `git log`, reasons are in DECISIONS.md.

## Where it stands

- Live at `https://leveldoteditor.com` (GitHub Pages, HTTPS enforced, certificate until 2027-02-24, renewed
  by GitHub). `www` and the old `onur-c.github.io/leveldoteditor.com/` redirect to it.
- SGI workstation visual system with top folder-tab docs navigation (ADR-006).
- Docs short and hand-written (ADR-002, ADR-005), grouped in top folder tabs (ADR-004, ADR-006): Getting
  started (Quick Start); Level editor (How to Navigate, Basics, Modeling, Texturing and UV, Themes, Shortcuts);
  Godot (Link Godot, Leveldot screen); Experimental (Entities, New entities, Logic); Releases (Changelog).
- The home page (ADR-007): full-width hero shot with "One Click Export" in the lead, Get started, a bento of
  picture / video tiles (hotspot, proportional editing, UV Edit and spline videos, backrooms picture) and plain tiles, then
  Follow along. Entities and logic have one tagged line. Buttons are borderless fills.
- Changelog's latest entry is 0.351 (editor app 0.351.0, master a20889301): everything since the public
  0.220, for the itch.io build of 2026-12-09; the editor runs on DirectX 12, Vulkan or OpenGL 3.3, so the
  home page and Quick Start name no graphics API. Every page was audited against that master on 2026-12-09 and
  corrected (UV Mapping / Axis projection, toolbar selection icons, tool cards, multi-value signals and
  functions, reaction form fields, Leveldot screen buttons, exporting a game with selected scenes).

## Not verified

- Not checked on a physical phone, Safari, or Firefox; the 2026-12-09 pages only on 1280 px dark. The
  2026-12-12 home page was rendered in headless Edge at 1440 px dark and light and in a 390 px iframe.
- Both home videos open on an empty-grid first frame, so each loop starts blank for a moment.
- The hero crop of `shot-arches.jpg` (scale 1.5, origin 34% 50%) hides the side panels; a new hero shot
  needs its own crop values in `.hero-bg`.
- Old UI in images: the home screenshots (`shot-arches`, `shot-backrooms`, `shot-hotspot`, `theme-dark`)
  and all `theme-*.jpg` show the pre-0.327 interface (old menu bar, Surface panel). They are the user's own
  levels, whose files are not on this machine; the user's `my_level.leveldot` and the Coin Rooms sample
  rendered too plain for the home page. Captions no longer name retired UI. The strips `ui-blockout.jpg`
  and `ui-transform.jpg` (no U button, old selection icons) predate 0.339.

## Open requests

- New home / theme screenshots in the current interface, from the user's levels.

## Uncommitted work

- none
