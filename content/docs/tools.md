# Modeling

Draw shapes, edit their vertices, edges and faces, and bring in props. Every command and its key is on the [Shortcuts](shortcuts.html) page; in the app [[Ctrl+K / F3]] finds any of them.
{: .lead }

## Blockout

Pick a shape on the Blockout bar, drag on the grid or on any surface, then pull up the height. [[Enter]] confirms, [[Esc]] cancels.

<figure class="ui-strip"><img src="../img/ui-blockout.jpg" alt="The Blockout bar: Box, Plane, Polygon, Height, Spline, Cylinder, Cone, Sphere, Ramp, Stairs, Arch, Decal" width="750" height="55" loading="lazy"><figcaption>The Blockout bar</figcaption></figure>

Quick keys: Box [[Shift+B]], Plane [[Shift+P]]. **Height** sets where a shape starts above the grid.

**Draw on** chooses where a shape starts: the surface under the mouse, or the grid.

- **Spline** draws along points you click: **Flat** (a road), **Wall** (with Height and Thickness) or **Pipe** (a pipe or half pipe). Switch on the tool card or in Details.
- **Stairs:** set **Step Height** or **Steps**. **Turn** is the total angle: 0° gives a straight, solid flight; any other turn a spiral, open underneath, with **Inner Radius** for the opening.
- **Draw Grid** (Create menu) draws a flat plane cut into cells; set **X segments** and **Z segments** on the tool card, or turn the wheel while dragging. Shape it with [Proportional editing](basics.html#proportional-editing).

<figure class="clip"><video src="../img/spline-shapes.mp4" poster="../img/spline-shapes.jpg" width="1280" height="424" autoplay muted loop playsinline preload="metadata" aria-label="Drawing a spline in Leveldot and switching it between Flat, Wall and Pipe, with an Arc"></video><figcaption>One spline as Flat, Wall and Pipe; Arc bends the pipe into a half pipe.</figcaption></figure>

## Edit the mesh

Select something first, then use a tool. Its values show in a card at the bottom left of the 3D view.

### Shape

| Tool | Key | What it does |
|---|---|---|
| Extrude | [[Shift+E]] | Grows faces out, or walls from open edges |
| Inset | [[I]] | Shrinks faces and adds a frame around them |
| Bevel | [[B]] | Rounds or chamfers edges and corners |
| Push Through | | Pushes faces into a wall until it is pierced |
| Opening | [[Ctrl+Shift+O]] | Cuts a door or window through a wall |
| Solidify | | Gives faces a thickness |
| Hollow | [[Ctrl+Shift+W]] | Turns a solid block into a room |
| Flip Faces | [[Shift+N]] | Turns faces to point the other way |
| Jumble | [[J]] | Moves vertices by a pattern: hills, ridges, cells |

### Cut and split

| Tool | Key | What it does |
|---|---|---|
| Loop Cut | [[Ctrl+R]] | Adds a ring of edges around the mesh |
| Cut | [[C]] | Drag a line across faces to cut them |
| Knife | [[Shift+K]] | Cuts new edges point by point |
| Subdivide | [[Alt+V]] | Splits faces into a grid |
| Slice | [[Shift+X]] | Splits whole objects along a line |
| Connect | [[V]] | Joins the selection with new edges |
| Slide | [[Shift+V]] | Slides the selection along neighbouring edges |
| Detach Faces | [[N]] | Moves faces into a new object |

### Join and copy

| Tool | Key | What it does |
|---|---|---|
| Bridge | [[Shift+C]] | Joins two rows of edges with faces |
| Fill Hole | [[Ctrl+F]] | Closes an opening; in Vertex Mode, makes a face through the selected corners |
| Merge vertices | [[Alt+M]] | In Vertex Mode: at the centre, into the first or last picked vertex, or by distance (Weld, with a Merge Distance) |
| Merge Objects | [[M]] | Joins objects into one |
| Boolean difference | [[Ctrl+Minus / Ctrl+Shift+Numpad Subtract]] | Cuts one object out of another |
| Mirror | [[Shift+Z]] | Mirrors objects (X; Y and Z in the menu) |
| Array | | Copies in a line or around a circle |
| Group | [[Ctrl+G]] | Parts that select and move together |

## Props

- **File → Import Models…** brings in GLB, glTF or FBX files (with Blender installed, `.blend` and `.obj` too). Dropping files on the window does the same.
- Each model becomes a tile in the **Props** drawer [[Shift+M]]. Drag a tile into the level; the wheel turns it before you drop it.
- **Mark as Prop** turns your own geometry into a reusable model. Edit it once, every copy follows.
- **Edit an imported model:** **Edit Base Mesh** opens a GLB, glTF or FBX model as meshes you can model; finishing updates every copy. **Convert Prop to Mesh** makes one copy plain geometry.
- **Export as GLB:** right-click a prop tile, or select objects and use **File → Export Selection as GLB…**, for Blender or other tools.
- **Pivot:** [[P]] on a prop's corner, edge or surface puts the pivot there, [[Ctrl+P]] keeps it. **Edit → Object Pivot to Centre / Bottom Centre** does the same for its box. Every copy of the model gets it.

## Check your level

| Do | Key |
|---|---|
| List the problems Leveldot found | [[F8]] |
| Show what the player collides with | [[Alt+Shift+K]] |

If something looks wrong, the status bar says so in yellow; [[Ctrl+Z]] undoes it.

Next: [Texturing and UV](texturing.html).
