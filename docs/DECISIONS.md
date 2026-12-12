# Decisions

Only decisions someone could later ask "why?" about. Numbers are never reused; a superseded decision gets
one line "Superseded by ADR-NNN" instead of being rewritten. A side branch writes `ADR-TBD`; the session
that merges into master assigns the number.

## ADR-001 — Separate public repo, hand-written HTML, docs generated from the editor (2026-11-26)

The editor repository is private, and GitHub Pages on a private repository needs a paid plan, so the site
lives in its own public repository and is published from `site/` by a GitHub Actions workflow. The pages
are plain HTML / CSS with a few lines of JS: no framework, no build step on GitHub, no web fonts or
trackers. The documentation is not written twice: `scripts/build.py` reads the editor's own user docs
(the F1 manual, Link Godot, shortcuts, tutorial) from the editor's committed `master` and commits the
generated pages, because the workflow cannot reach the private repository. This rules out docs that
drift from the app and any build dependency on the hosting side; it means the docs are only as fresh as
the last `build.py` run.

The generated-from-the-manual docs part is superseded by ADR-002.

## ADR-002 — Short hand-written docs, keys checked against the editor (2026-11-26)

The manual rendered as is read as a wall of text (user, 2026-11-26). The doc pages are now written for
the site (`content/docs/*.md`: headings, short items, tables, HTML/CSS diagrams), saying less than the
manual and nothing it does not. To keep them from drifting, every key is written `[[Ctrl+S]]` and the
build stops on a key the editor's `SHORTCUTS.md` does not have; the Shortcuts page itself stays fully
generated from that file. The tutorial is not on the site (it lives in the app, Help → Tutorial).
Trade-off: a renamed menu or changed behaviour is not caught automatically, only keys.

## ADR-003 — Docs grouped by Editor and Godot addon; themes live in the docs (2026-12-04)

A flat list of pages did not say which side of the workflow a page belongs to, and the addon had one page
(user, 2026-12-04). The sidebar has four groups (Getting started, Editor, Godot addon, Releases), pages are
split by what the reader is doing (navigating, modelling, placing entities; using the Leveldot screen,
making entity types, writing game code), and the theme gallery moved from the home page to a Themes page.
The addon pages also draw on the addon's own README. The in-app tutorial named in ADR-002 no longer
exists: the app's Help menu opens these docs.

## ADR-004 — The site leads with modelling, UV and texturing; entities and logic are in the background (2026-12-04)

Entities and logic are experimental and not battle-tested; the level editor, 3D modelling, UV and texturing
are what Leveldot should be judged by (user, 2026-12-04). The home page describes the latter and keeps one
tagged line for entities and logic. Texturing and UV got its own docs page. Every entity and logic page sits
in an Experimental group at the end of the sidebar. Replaces the page grouping of ADR-003.

## ADR-005 — Fewer, shorter doc pages (2026-12-04)

The docs read as bloated and explained the obvious (user, 2026-12-04). Pages say what to do and which key,
trusting the reader. Install merged into Quick Start, the addon overview into Link Godot and Game code into
Entities; the old addresses forward (`build.py` `REDIRECTS`) so published links keep working.

## ADR-006 — SGI workstation visual system and folder-tab docs (2026-12-06)

The previous dark-charcoal card layout and three-column left-sidebar docs looked too close to Scythe Editor's
VitePress site (user, 2026-12-06). Both the home page and docs now use a classic workstation aesthetic paired
with modern typography and spacing: cool-putty light and deep-slate dark palettes, sharp 3 px corners, subtle
1 px machined bevels, recessed screenshot wells, a shared-seam feature grid, and folder-tab group navigation
at the top of a single reading sheet (with a group page strip and right on-page TOC; flat wrapped tabs on
phones). Zero decorative chrome, external libraries, or web fonts.

## ADR-007 — Cinematic home page: full-width hero shot and a bento of feature tiles (2026-12-12)

The home page read as a form: every section was the same bordered panel, the hero screenshot was small and
its UI unreadable, and the six features were text with the pictures in a separate gallery (user, 2026-12-12,
chose this direction from three mockups). The hero is now one level shot across the full width, cropped to
the 3D view, with the headline and buttons on its darkened lower left ("One Click Export" in the lead, the
user's wording for **Export to Godot**). Features are picture and video tiles of different sizes with the
text on them, then three plain tiles; the gallery section is gone and its pictures live in the tiles (the
lightbox still opens them). Buttons lost their border and double bevel: fill plus one soft highlight.
Replaces the hero panel, shared-seam feature grid and gallery of ADR-006; the docs keep ADR-006.
