# Basics

## Selection modes

<figure class="ui-strip"><img src="../img/ui-modes.jpg" alt="The four selection mode buttons, 1 to 4, at the top of the Tools panel" width="214" height="36" loading="lazy"><figcaption>Top of the Tools panel</figcaption></figure>

<div class="keycards">
  <div class="keycard">[[1]]<span>Vertex</span></div>
  <div class="keycard">[[2]]<span>Edge</span></div>
  <div class="keycard">[[3]]<span>Face</span></div>
  <div class="keycard">[[4]]<span>Object</span></div>
</div>

| Select | How |
|---|---|
| Add or remove | [[Shift+Click]] |
| Many | Drag a rectangle |
| Paint like a brush | **Circle** on the toolbar, then drag; [[Wheel]] sizes it |
| Also what is hidden behind | Switch off **Limit Selection to Visible** on the toolbar |
| Through an opening | [[H]] hides the selected faces (Face Mode), [[Alt+H]] shows them |
| Faces seen from behind | **Select Back Faces** on the toolbar |
| A whole group | Click any object in it; one object from the Outliner |
| Connected faces (Face Mode), an edge loop (Edge Mode) | Double-click |
| Only faces on the same plane; add another edge loop | [[Shift+Double-click]] |
| None | [[Alt+A]] |

<figure class="ui-strip"><img src="../img/ui-selection.jpg" alt="The selection bar: ten buttons for selecting, framing and deleting" width="275" height="32" loading="lazy"><figcaption>The selection bar, on the toolbar</figcaption></figure>

| Left to right | Key | What it does |
|---|---|---|
| Select All | [[Ctrl+A]] | Everything in the current mode |
| Invert | [[Ctrl+I]] | Swaps selected and unselected |
| Frame | [[F]] | Brings the selection into view |
| Delete | [[Delete]] | Removes the selection |
| Grow | [[Ctrl+Numpad Add]] | Adds the neighbours |
| Shrink | [[Ctrl+Numpad Subtract]] | Drops the border |
| Connected | [[Shift+L]] | The whole piece of mesh |
| By Material | [[Shift+G]] | Faces with the same material (Face Mode) |
| Ring | [[X]] | Across a ring of quads |
| Loop | [[L]] | Along a loop |

With one face selected, the mouse steers [[L]]: point near the face's top or bottom edge and the loop runs up and down, near its left or right edge and it runs sideways.

## Move, rotate, scale

<figure class="ui-strip"><img src="../img/ui-transform.jpg" alt="The Move, Rotate and Scale buttons W, E, R on the toolbar" width="142" height="34" loading="lazy"><figcaption>On the toolbar</figcaption></figure>

<div class="keycards">
  <div class="keycard">[[W]]<span>Move</span></div>
  <div class="keycard">[[E]]<span>Rotate</span></div>
  <div class="keycard">[[R]]<span>Scale</span></div>
  <div class="keycard">[[G]]<span>Grab</span></div>
</div>

- Type a number while dragging for an exact value.
- In Grab, [[X]] [[Y]] [[Z]] lock an axis.
- [[Shift]] at the start of a gizmo drag extrudes the selected faces or edges.

## Snapping

While moving, hold [[Caps Lock]] or [[Ctrl]] and point at a corner, edge or face to line up with it.

## Proportional editing

[[O]] makes nearby corners follow what you move. The [[Wheel]] sets the reach while you drag.

<figure class="clip"><video src="../img/proportional-editing.mp4" poster="../img/proportional-editing.jpg" width="1134" height="632" autoplay muted loop playsinline preload="metadata" aria-label="Pulling one corner of a grid up with proportional editing in Leveldot"></video><figcaption>One corner pulled up on a Draw Grid plane; the corners inside the circle follow.</figcaption></figure>

## Undo and repeat

| Do | Key |
|---|---|
| Undo, redo | [[Ctrl+Z]], [[Ctrl+Y]] |
| Repeat the last modelling edit | [[Shift+R]] |
| Duplicate | [[Ctrl+D]] |
| Delete | [[Delete]] |
