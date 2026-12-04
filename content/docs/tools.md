# Tools

A short tour, grouped by job. Every command and its key is on the [Shortcuts](shortcuts.html) page; in the app [[Ctrl+K / F3]] finds any of them.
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

## Modeling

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
| Jumble | [[J]] | Moves vertices by a pattern: hills, ridges, cells |

### Cut and split

| Tool | Key | What it does |
|---|---|---|
| Loop Cut | [[Ctrl+R]] | Adds a ring of edges around the mesh |
| Cut | [[C]] | Drag a line across faces to cut them |
| Knife | [[Shift+K]] | Cuts new edges point by point |
| Subdivide | [[Alt+V]] | Splits faces into a grid |
| Slice | [[Shift+X]] | Splits whole objects along a line |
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

## Texture and UV

| Do | How |
|---|---|
| Open the Material Browser | [[Ctrl+M]] |
| Add materials: blank, from images, from texture sets | Material Browser → **Create** |
| Apply the active material | [[Shift+T]] |
| Make a material from an image | [[Ctrl+Shift+I]], or drop the image on the window |
| Pick a face's material | [[Shift+Right-click]] |
| Continue a texture across an edge | [[Alt+Right-click]] |
| Carry a texture along a strip (an arch, a pipe) | [[Ctrl+Alt+Right-click]] the next face; keep the button down to go on |
| Fit the texture to a face | [[Ctrl+Alt+Numpad 5]] |
| Fit a rectangle of an atlas to each face | [[Shift+H]] |
| Copy and paste a face's UV | [[Ctrl+Alt+C]], [[Ctrl+Alt+V]] |
| Show a UV checker | [[Alt+Shift+U]] |

A UV editor, decals and vertex colours are in the **Texture** menu.

- **Game Material:** a material can use a saved Godot material (`.tres`) from your game: Material Browser → Details. Godot puts it on the level as it is.
- **Cast Shadow** (Details → Rendering): On, Off (a ceiling that should not darken the room), Double-Sided or Shadows Only.

### Your own shader

A material can be drawn with a `.gdshader` from your linked Godot game.

1. Put the shader in your game, for example `res://shaders/water.gdshader`.
2. In the Material Browser ([[Ctrl+M]]), select a material (or make one: **Create → Blank Material**), then **Details → Shader → Choose…** and pick the file.
3. Each `uniform` gets a field: colour, slider, number, vector or texture. The 3D view shows the shader as you change them.
4. Save: Godot gets your shader with your values.

After you edit the shader file, press **Refresh** in the Material Browser. **Clear** goes back to the material's picture.

Example: water with waves and a moving noise texture.

```glsl
shader_type spatial;

uniform vec4 shallow_color : source_color = vec4(0.2, 0.7, 0.8, 1.0);
uniform vec4 deep_color : source_color = vec4(0.02, 0.15, 0.3, 1.0);
uniform float wave_speed : hint_range(0.0, 5.0) = 1.0;
uniform float wave_height : hint_range(0.0, 0.5) = 0.05;
uniform float roughness_value : hint_range(0.0, 1.0) = 0.1;
uniform sampler2D noise_tex;

void vertex() {
	float t = TIME * wave_speed;
	VERTEX.y += sin(VERTEX.x * 2.0 + t) * cos(VERTEX.z * 2.0 + t) * wave_height;
}

void fragment() {
	float n = texture(noise_tex, UV + TIME * 0.02 * wave_speed).r;
	ALBEDO = mix(deep_color.rgb, shallow_color.rgb, n);
	ROUGHNESS = roughness_value;
	METALLIC = 0.0;
}
```

<figure class="shader-demo"><img src="../img/shader-water.gif" alt="A box drawn with the water shader in the Leveldot 3D view" width="1160" height="870" loading="lazy"><figcaption>The water shader on a box, live in Leveldot.</figcaption></figure>

**Limitations right now:**

- Only `shader_type spatial` (3D surfaces).
- The shader file must be inside the linked game. A texture field takes an image from the game too.
- A shader that uses global uniforms, the screen or depth texture, or an `#include` Leveldot cannot find is not used: the material's picture shows instead, and Validation ([[F8]]) says why.

## Props

- **File → Import Models…** brings in GLB, glTF or FBX files (with Blender installed, `.blend` and `.obj` too). Dropping files on the window does the same.
- Each model becomes a tile in the **Props** drawer [[Shift+M]]. Drag a tile into the level; the wheel turns it before you drop it.
- **Mark as Prop** turns your own geometry into a reusable model. Edit it once, every copy follows.
- **Edit an imported model:** **Edit Base Mesh** opens a GLB, glTF or FBX model as meshes you can model; finishing updates every copy. **Convert Prop to Mesh** makes one copy plain geometry.
- **Export as GLB:** right-click a prop tile, or select objects and use **File → Export Selection as GLB…**, for Blender or other tools.
- **Pivot:** [[P]] on a prop's corner, edge or surface puts the pivot there, [[Ctrl+P]] keeps it. **Edit → Object Pivot to Centre / Bottom Centre** does the same for its box. Every copy of the model gets it.

## Entities

Entities are objects that do something in the game: lights, doors, coins, triggers, effects.

<div class="flow">
  <div class="node"><p class="node-kicker">In Godot</p><p class="node-title">Any 3D scene of your game</p></div>
  <div class="edge"><span>Leveldot reads it</span></div>
  <div class="node"><p class="node-kicker">In Leveldot</p><p class="node-title">A tile in the Entities drawer</p></div>
  <div class="edge"><span>drag</span></div>
  <div class="node accent"><p class="node-kicker">In the level</p><p class="node-title">An entity with its properties</p></div>
</div>

- Open the **Entities** drawer with [[Shift+A]]. It holds your game's entity types, and a few examples (lights, effects, volumes…) to look at and learn from; use, change or delete them as you like.
- [[Alt+Enter]] shows the selected entity's properties and events.
- Make your own entity types and add reactions: [Entities and logic](logic.html) <span class="tag-exp">Experimental</span>.
- What you put under an entity in the Outliner moves with it in the game.
- **Change Type…** (Entity Details) gives placed entities another type; they keep their place, name and reactions.
- A **Physics Body** falls and can be pushed in the game; **Settle** drops it where it comes to rest.

## Levels

<div class="flow">
  <div class="node"><p class="node-kicker">Level</p><p class="node-title">Hall</p><p class="node-text">Player Start · Level Exit</p></div>
  <div class="edge"><span>the player walks into the exit</span></div>
  <div class="node accent"><p class="node-kicker">Level</p><p class="node-title">Cellar</p><p class="node-text">Player Start</p></div>
</div>

- A project holds many levels. Switch with the level picker on top of the Outliner, or [[Ctrl+PageUp]] and [[Ctrl+PageDown]].
- A **Player Start** says where the player appears; a **Level Exit** sends them to another level.

## Check your level

| Do | Key |
|---|---|
| List problems: missing destinations, broken links | [[F8]] |
| Show what the player collides with | [[Alt+Shift+K]] |

If something looks wrong, the status bar says so in yellow; [[Ctrl+Z]] undoes it.
