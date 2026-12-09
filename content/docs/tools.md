# Modeling

## Blockout

Pick a shape and drag on the grid or a surface; solids then take a height. Polygon and Spline are clicked point by point.

<figure class="ui-strip"><img src="../img/ui-blockout.jpg" alt="The Blockout bar: Box, Plane, Polygon, Height, Spline, Cylinder, Cone, Sphere, Ramp, Stairs, Arch, Grid, Decal" width="980" height="56" loading="lazy"><figcaption>The Blockout bar</figcaption></figure>

- **Box** [[Shift+B]], **Plane** [[Shift+P]].
- **Spline:** a road (**Flat**), a **Wall** or a **Pipe**.
- **Stairs:** set the step count or height; **Turn** makes a spiral.
- **Sphere:** **UV** (rings, poles) or **Quad** (all quads). **Cone:** **Height cuts**.
- **Grid:** a plane cut into cells, for terrain.
- **Draw on** Surface or Grid; **Height** follows the grid step or a height you type (**Custom**).

<figure class="clip"><video src="../img/spline-shapes.mp4" poster="../img/spline-shapes.jpg" width="1280" height="424" autoplay muted loop playsinline preload="metadata" aria-label="Drawing a spline in Leveldot and switching it between Flat, Wall and Pipe, with an Arc"></video><figcaption>One spline as Flat, Wall and Pipe; Arc bends the pipe into a half pipe.</figcaption></figure>

## Shape

A tool shows its values on a card at the bottom left: a click in the 3D view, **Apply** or [[Enter]] confirms; **Cancel** or [[Esc]] cancels.

| Tool | Key | Use |
|---|---|---|
| Extrude | [[Shift+E]] | Pulls out faces or open edges; a lone plane becomes a box |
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
| Dissolve | [[Ctrl+Backspace]] | Removes edges or vertices, merges the faces around them |
| Merge Faces | [[Backspace]] | One face from several |
| Merge Objects | [[M]] | One object |
| Boolean difference | [[Ctrl+Minus / Ctrl+Shift+Numpad Subtract]] | Cuts one object from another; Union and Intersect in **Mesh → Boolean** |
| Mirror | [[Shift+Z]] | Along X; Y and Z in **Mesh → Mirror** |
| Duplicate Linked | [[Ctrl+Shift+D]] | Copies that share one mesh |
| Array | | Line or circle of copies |
| Group | [[Ctrl+G]] | A click selects the whole group |

## Props

- Drop GLB, glTF or FBX files on the window (`.blend` and `.obj` with Blender installed).
- Drag them into the level from the **Props** drawer [[Shift+M]].
- **Mark as Prop** turns your geometry into a prop; every copy follows its model.
- **Edit Base Mesh** edits a model, imported ones too.
- [[P]] over a prop sets its pivot.
- Right-click a tile to export it as GLB.

## Check your level

[[F8]] lists problems. [[Alt+Shift+K]] shows collision.

**Details → Collision → Physics Body** makes an object fall and be pushed in the game (Convex Hull, Box, Sphere, Capsule or Cylinder); **Settle** drops it where it comes to rest.
