# Basics

Selecting, moving things and taking a step back.
{: .lead }

## Selection modes

<figure class="ui-strip"><img src="../img/ui-modes.jpg" alt="The four selection mode buttons, 1 to 4, at the top of the Tools panel" width="227" height="49" loading="lazy"><figcaption>Top of the Tools panel</figcaption></figure>

<div class="keycards">
  <div class="keycard">[[1]]<span>Vertex</span></div>
  <div class="keycard">[[2]]<span>Edge</span></div>
  <div class="keycard">[[3]]<span>Face</span></div>
  <div class="keycard">[[4]]<span>Object</span></div>
</div>

The mode decides what a click selects. These four keys never change.

| Do | How |
|---|---|
| Select | Click |
| Add or remove | [[Shift+Click]] |
| Select many | Drag a rectangle |
| Connected faces, or an edge loop | Double-click ([[Shift]] adds the loop) |
| Extend along a loop or a ring | [[L]], [[X]] |
| Everything, nothing | [[Ctrl+A]], [[Alt+A]] |

## Move, rotate, scale

<figure class="ui-strip"><img src="../img/ui-transform.jpg" alt="The Move, Rotate and Scale buttons W, E, R on the toolbar" width="156" height="42" loading="lazy"><figcaption>On the toolbar</figcaption></figure>

<div class="keycards">
  <div class="keycard">[[W]]<span>Move</span></div>
  <div class="keycard">[[E]]<span>Rotate</span></div>
  <div class="keycard">[[R]]<span>Scale</span></div>
  <div class="keycard">[[G]]<span>Grab</span></div>
</div>

- Drag an arrow or ring of the gizmo for one axis, a square for a plane.
- **Exact values:** while dragging, type a number and press [[Enter]]. [[Esc]] cancels.
- **Fine steps:** hold [[Shift]] while you drag the Move gizmo: 1 cm at a time.
- **Extrude with the gizmo:** in Face or Edge Mode, hold [[Shift]] as you start a drag. The arrow pushes new faces out, the ring turns them, a scale handle sizes them (smaller makes a tapered rim).
- **Grab** moves with the mouse. Press [[X]], [[Y]] or [[Z]] to lock an axis.

### Snap to corners, edges and faces

Hold [[Caps Lock]] while you drag a gizmo or Grab, and point the mouse at something in the level. The selection lines up with it.

<div class="flow">
  <div class="node"><p class="node-kicker">1 · Drag</p><p class="node-title">Move a selection</p><p class="node-text">With the gizmo, or [[G]].</p></div>
  <div class="edge"><span>hold [[Caps Lock]]</span></div>
  <div class="node"><p class="node-kicker">2 · Point</p><p class="node-title">At a corner, edge or face</p><p class="node-text">A yellow dot marks the spot.</p></div>
  <div class="edge"><span>release the mouse</span></div>
  <div class="node accent"><p class="node-kicker">3 · Done</p><p class="node-title">Lined up exactly</p></div>
</div>

- It catches corners, edge middles, face centres, and any point on an edge or a face, on props too.
- [[Ctrl]] does the same while held.

### Proportional editing

Press [[O]] (or the **Proportional** button beside World) to bend a mesh softly instead of moving single corners.

<div class="flow">
  <div class="node"><p class="node-kicker">1 · Select</p><p class="node-title">A few corners, edges or faces</p></div>
  <div class="edge"><span>[[O]] on, then [[G]] / [[W]] / [[E]] / [[R]]</span></div>
  <div class="node"><p class="node-kicker">2 · Drag</p><p class="node-title">Nearby corners follow</p><p class="node-text">Less the farther they are.</p></div>
  <div class="edge"><span>[[Wheel]] while dragging</span></div>
  <div class="node accent"><p class="node-kicker">3 · Reach</p><p class="node-title">The circle grows or shrinks</p></div>
</div>

- Works in Vertex, Edge and Face Mode, on the same mesh.
- Good with **Draw Grid** on the [Modeling](tools.html#blockout) page: hills, dents, uneven ground.

<figure class="clip"><video src="../img/proportional-editing.mp4" poster="../img/proportional-editing.jpg" width="1134" height="632" autoplay muted loop playsinline preload="metadata" aria-label="Pulling one corner of a grid up with proportional editing in Leveldot"></video><figcaption>One corner pulled up on a Draw Grid plane; the corners inside the circle follow.</figcaption></figure>

## Undo and repeat

| Do | Key |
|---|---|
| Undo | [[Ctrl+Z]] |
| Redo | [[Ctrl+Y]] |
| Repeat the last Extrude, Inset or Bevel | [[Shift+R]] |
| Duplicate | [[Ctrl+D]] |
| Delete | [[Delete]] |
