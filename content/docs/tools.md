# Modeling

## Blockout

Pick a shape and drag on the grid or a surface; solids then take a height. Polygon and Spline are clicked point by point.

<figure class="ui-strip"><img src="../img/ui-blockout.jpg" alt="The Blockout bar: Box, Plane, Polygon, Height, Spline, Cylinder, Cone, Sphere, Ramp, Stairs, Arch, Grid, Decal" width="980" height="56" loading="lazy"><figcaption>The Blockout bar</figcaption></figure>

- **Box** [[Shift+B]], **Plane** [[Shift+P]].
- **Spline:** a road (**Flat**), a **Wall** or a **Pipe**.
- **Stairs:** set the step count or height; **Turn** makes a spiral.
- **Draw Grid** (Create menu): a plane cut into cells, for terrain.

<figure class="clip"><video src="../img/spline-shapes.mp4" poster="../img/spline-shapes.jpg" width="1280" height="424" autoplay muted loop playsinline preload="metadata" aria-label="Drawing a spline in Leveldot and switching it between Flat, Wall and Pipe, with an Arc"></video><figcaption>One spline as Flat, Wall and Pipe; Arc bends the pipe into a half pipe.</figcaption></figure>

## Shape

| Tool | Key | Use |
|---|---|---|
| Extrude | [[Shift+E]] | Pulls out faces or open edges |
| Inset | [[I]] | Shrinks faces inside a frame |
| Bevel | [[B]] | Rounds or chamfers |
| Push Through | | Pushes a hole through a wall |
| Opening | [[Ctrl+Shift+O]] | Door or window |
| Solidify | | Adds thickness |
| Hollow | [[Ctrl+Shift+W]] | Block to room |
| Flip Faces | [[Shift+N]] | Turns normals around |
| Jumble | [[J]] | Hills, ridges, cells |

## Cut and split

| Tool | Key | Use |
|---|---|---|
| Loop Cut | [[Ctrl+R]] | Ring of edges |
| Cut | [[C]] | Cut along a dragged line |
| Knife | [[Shift+K]] | Cut point by point |
| Subdivide | [[Alt+V]] | Faces into a grid |
| Slice | [[Shift+X]] | Splits whole objects |
| Connect | [[V]] | New edges across the selection |
| Slide | [[Shift+V]] | Along neighbouring edges |
| Detach Faces | [[N]] | Into a new object |

## Join and copy

| Tool | Key | Use |
|---|---|---|
| Bridge | [[Shift+C]] | Faces between edge rows |
| Fill Hole | [[Ctrl+F]] | Closes a hole, or makes a face from corners |
| Merge vertices | [[Alt+M]] | Centre, first, last or by distance |
| Merge Objects | [[M]] | One object |
| Boolean difference | [[Ctrl+Minus / Ctrl+Shift+Numpad Subtract]] | Cuts one object from another |
| Mirror | [[Shift+Z]] | |
| Array | | Line or circle of copies |
| Group | [[Ctrl+G]] | |

## Props

- Drop GLB, glTF or FBX files on the window (`.blend` and `.obj` with Blender installed).
- Drag them into the level from the **Props** drawer [[Shift+M]].
- **Mark as Prop** turns your geometry into a prop; every copy follows its model.
- **Edit Base Mesh** edits a model, imported ones too.
- [[P]] over a prop sets its pivot.
- Right-click a tile to export it as GLB.

## Check your level

[[F8]] lists problems. [[Alt+Shift+K]] shows collision.
