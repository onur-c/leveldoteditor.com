# Changelog

Download the latest version on [itch.io](https://onur-c.itch.io/leveldot-editor).
{: .lead }

## 0.351 · December 2026

<div class="cards three">
  <div class="card"><p class="card-title">Texture on the face</p><p>[[U]] puts a gizmo on the face: drag to move, size and turn its texture. <a href="texturing.html#uvs">How</a></p></div>
  <div class="card"><p class="card-title">Materials drawer</p><p>Materials open under the 3D view; drag a tile onto a face. Pop it out for a second monitor. <a href="texturing.html#materials">How</a></p></div>
  <div class="card"><p class="card-title">Parenting in the Outliner</p><p>Drag a row onto any object: it becomes its child and follows it, in Leveldot and in the game. <a href="navigation.html#outliner-and-details">How</a></p></div>
</div>

### New

- **Runs without Vulkan:** any graphics card with DirectX 12, Vulkan or OpenGL 3.3. On OpenGL a decal shows flat in the 3D view; the game draws it as usual.
- **Select Circle:** paint a selection like a brush (**Box | Circle** on the toolbar).
- **Limit Selection to Visible** (on by default): Box and Circle take only what you can see; switch it off to reach through, like X-Ray.
- **Hide faces:** [[H]] in Face Mode hides the selected faces so you can select through the opening; [[Alt+H]] brings them back.
- **UV Mapping** in the Tools panel: size, offset, angle, Fit and Justify, **Box**, **Planar** or **Axis** projection, **World** or **Object** lock. Drag a number to scrub it.
- **Axis Projection:** every face along X, Y or Z, so a hill sculpted from a Grid keeps one texture with no seams.
- **Texel density** from a list of powers of two (32 to 4096 px/m), or **Custom**.
- **Hotspot again:** press [[Shift+H]] or [[Shift+F]] once more to try another placement that fits as well.
- **Release Region:** an atlas texture can move past its rectangle.
- **Material Editor:** one window per material, drawn as **Standard PBR**, a **Game Material** or a **Game Shader** of your game.
- **Edit imported models:** **Edit Base Mesh** opens a GLB, glTF or FBX prop as meshes you can model.
- **Opposite views:** Bottom, Back and Other Side ([[Alt+Shift+T]], [[Alt+Shift+F]], [[Alt+Shift+S]]). **Unlit** [[Alt+Shift+Z]] draws a view without light.
- **Select Back Faces** (toolbar) picks the inside of a box or the back of a wall.
- **Draw Sphere:** **UV** or **Quad** (all quads, no poles). **Draw Cone:** **Height cuts**.
- **Spline:** Flat, **Wall** (Height, Thickness) or **Pipe**.
- **Stairs:** set **Steps** directly; **Turn** curves the flight into a spiral.
- **Weld** has a **Merge Distance** on its tool card.
- **Make Face:** [[Ctrl+F]] in Vertex Mode makes a face through the selected corners.
- **Loop and ring selection** ([[L]], [[X]]) follows a cylinder's rim and stops at openings; [[Shift]] + double-click adds an edge loop.
- **Extrude with the gizmo:** hold [[Shift]] as you start a Move, Rotate or Scale drag in Face or Edge Mode.
- **Physics Body** shapes: Convex Hull, Box, **Sphere**, **Capsule** and **Cylinder**.
- **Cast Shadow** per object: On, Off, Double-Sided, Shadows Only.
- **Export as GLB** for selected objects or a prop.
- **View → Half Resolution** for big levels; **UI Scale** from 50 % to 200 %; **Window → UI Font**.
- **Help → Open Docs** [[F1]] opens these docs; they replace the manual and tutorial inside the app.
- **Any scene is an entity:** right-click a scene in Godot → **Use as Leveldot Entity**. Plain Godot scripts, no base class.
- **Autoloads in reactions:** switch on a game singleton in Godot (Leveldot screen → **Autoloads**); levels hear what it announces and tell it to perform something (**Level Logic → Game**).
- **Remap Property…** moves the stored values of a property you renamed in Godot.
- **Change Type…** gives placed entities another type and keeps their reactions.
- **Several values:** a signal or function with several values works in reactions; each value is set by its name.
- Volumes (Trigger Area, Level Exit, Fog Volume…) have a **Size** with face handles, also when their shape is a sphere, capsule or cylinder; lights have range and cone handles.

### Better

- New shapes are textured like a fresh brush in Hammer or TrenchBroom: each face along its nearest world axis, so a cylinder's top runs down its sides. Cones, UV spheres and arches wrap round.
- **Object** is the UV lock: the texture moves with the object.
- Tool cards: a click in the 3D view confirms, as do **Apply** and [[Enter]]; **Cancel** or [[Esc]] cancels. A draw tool stays armed until **Done**.
- [[Shift+R]] repeats the last modelling edit: gizmo extrudes, Slide, Jumble and the Tools column's commands too.
- A click on a grouped object selects the whole group; pick one object from the Outliner.
- Extruding a lone plane gives a closed box, as in Blender.
- Rounded bevels: the texture runs from the top over the curve and down every wall, and the profiles match Blender's; a rounded vertex bevel closes its corner as Blender does.
- Push Through cuts through in more cases, also short of the far side.
- With Snap off, Extrude, Loop Cut and Slide follow the mouse freely.
- Tooltips are cards with the command's keys.
- Faster start-up.
- The **Active Material** sits at the bottom of the Tools panel with all nine blockout swatches in one row.
- Details says where each override comes from (Default, Project, Material, Object, Face) and has **Reset All**.
- Sampling, Roughness and Metallic are set per project or per material.
- Top row: one main menu, **Modeling | Logic** in the middle, the linked game with a green, yellow or red dot beside **Play** and **Export**.
- [[Shift+E]] on several faces follows their average direction.
- Big levels export, select, duplicate and delete much faster: a 1 500-object level exports in seconds.
- Levels in Godot share identical colour textures.
- Deleting an entity deletes its reactions in the same undo step.
- Godot shows each entity's real scene inside the level, and its lights bake with **Bake Lightmaps**.
- The 3D view draws particles with the settings their scene saves, and a scene's lights follow the colour, energy and visibility you set on the entity.
- Shader sliders and number drags show in the 3D view while you drag.
- **Paste UV** carries the copied face's look, also from the UV Editor or an atlas.
- Project files are much smaller for big imported models.
- Imported curved parts come in as quads; textures keep their place through Merge, Mirror and Boolean.
- Textures stay continuous on curved blockout shapes, hills and across cuts on bent faces.
- **Bridge** closes two edges that meet at a corner.
- After **Link Godot Project**, Leveldot reminds you to reload a Godot editor that already has the game open.
- Cleaner, sharper interface: grid, selection outlines, gizmos, tooltips and dialogs.

### Fixed

- Slice and Cut work on concave faces (an L or U shape).
- Fill Hole closes any opening, whichever way the faces around it point, also openings that touch at a corner.
- Unevenly scaled decals no longer vanish as the camera turns.
- [[Ctrl+Z]] while drawing a shape or settling cancels only that.
- A key pressed during a drag no longer starts another tool; a typed value never lands on another object.
- Refresh in Godot never leaves a level half updated, and an export never deletes a file Godot is reading.
- Many save, recovery and undo edge cases.

## 0.220 · November 2026

<div class="cards three">
  <div class="card"><p class="card-title">Collections</p><p>Folders in the Outliner that nest. In Godot each one is a node with its objects under it. <a href="navigation.html#outliner-and-details">How</a></p></div>
  <div class="card"><p class="card-title">Merge vertices</p><p>[[Alt+M]] in Vertex Mode: at the centre, into the first or last picked vertex, or by distance. <a href="tools.html#join-and-copy">How</a></p></div>
  <div class="card"><p class="card-title">Prop pivots</p><p>Move a prop's pivot to a corner, its centre or its bottom; every copy of the model follows. <a href="tools.html#props">How</a></p></div>
</div>

### New

- **Create** menu in the Material Browser: Blank Material, From Image Files, From Texture Sets, Blockout Set.
- **Blank Material:** a material without an image, for a tint or your own shader.
- **Draw Grid:** the wheel while dragging adds or removes cells.
- [[Ctrl]] lines up with a prop's corners, edges and surfaces.

### Better

- Text stays sharp at every UI Scale.
- **Texture Sets** take the category you type.

### Fixed

- Changing a texture and saving no longer opens Windows' "Item Not Found" window.
- A failed Save keeps the last good copy of the project.
- Undoing **Import Level from Project** brings back the original Level Exit destinations.

## 0.215 · November 2026

<div class="cards three">
  <div class="card"><p class="card-title">Proportional editing</p><p>[[O]] bends a mesh softly: nearby corners follow, the wheel sets the reach. <a href="basics.html#proportional-editing">How</a></p></div>
  <div class="card"><p class="card-title">Draw Grid</p><p>A flat plane cut into cells, ready for hills and uneven ground. <a href="tools.html#blockout">How</a></p></div>
  <div class="card"><p class="card-title">Your own shaders</p><p>A material can use a <code>.gdshader</code> from your Godot game, with a field for each setting. <a href="texturing.html#your-own-shader">How</a></p></div>
</div>

### New

- **Drag number fields** in Details to change them, as in Blender. Right-click one to reset, copy or paste it.
- **Export on Save** check box at the top right: turn it off and Save only saves; [[Ctrl+E]] then updates the game.
- **Window → UI Scale** goes down to 75 %.

### Better

- **Outliner:** drag rows onto a group to put them in, [[F2]] renames.
- **Details** fits small screens.
- Saving exports to Godot in the background, and Godot shows when it has refreshed the level.
- **Open in Godot** and [[F5]] start the Godot version your game is made with.
- Holding [[Shift]] while moving takes fine 1 cm steps.

### Fixed

- Projects saved by the first public version open again.
- Saving with a level open in Godot no longer crashes Godot.
- Export never overwrites or deletes a file of yours.
- Moving platforms carry their trigger and solid areas with them in the game.
- Level changes in the game never stay on a black screen.

## 0.195 · November 2026

The first public alpha.
