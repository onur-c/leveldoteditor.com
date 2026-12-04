# Changelog

The latest version first. Download it on [itch.io](https://onur-c.itch.io/leveldot-editor); projects from earlier versions open as they are.
{: .lead }

## 0.289 · December 2026

<div class="cards three">
  <div class="card"><p class="card-title">Any scene is an entity</p><p>Right-click a scene in Godot → <strong>Use as Leveldot Entity</strong>. Plain Godot scripts, no base class. <a href="new-entities.html#ways-to-make-a-type">How</a></p></div>
  <div class="card"><p class="card-title">Parenting in the Outliner</p><p>Drag a row onto any object: it becomes its child and follows it, in Leveldot and in the game. <a href="navigation.html#outliner-and-details">How</a></p></div>
  <div class="card"><p class="card-title">Edit imported models</p><p><strong>Edit Base Mesh</strong> opens a GLB, glTF or FBX prop as meshes you can model. <a href="tools.html#props">How</a></p></div>
</div>

### New

- Entities now live in your game as ordinary scenes.
- **Autoloads in reactions:** switch on a game singleton in Godot (Leveldot screen → **Autoloads**); levels hear what it announces and tell it to perform something (**Level Logic → Game**).
- **Remap Property…** moves the stored values of a property you renamed in Godot.
- **Spline:** Flat, **Wall** (Height, Thickness) or **Pipe**.
- **Stairs:** set **Steps** directly; **Turn** curves the flight into a spiral.
- **Weld** has a **Merge Distance** on its tool card.
- **Make Face:** [[Ctrl+F]] in Vertex Mode makes a face through the selected corners.
- **Loop and ring selection** ([[L]], [[X]]) follows a cylinder's rim and stops at openings; [[Shift]] + double-click adds an edge loop.
- **Extrude with the gizmo:** hold [[Shift]] as you start a Move, Rotate or Scale drag in Face or Edge Mode.
- **Game Material:** use a saved Godot material from your game on level geometry.
- **Cast Shadow** per object: On, Off, Double-Sided, Shadows Only.
- **Change Type…** gives placed entities another type and keeps their reactions.
- **Export as GLB** for selected objects or a prop.
- Volumes (Trigger Area, Level Exit, Fog Volume…) have a **Size** with face handles, also when their shape is a sphere, capsule or cylinder; lights have range and cone handles.
- **View → Half Resolution** for big levels; **UI Scale** from 50 % to 200 %.

### Better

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
- Fill Hole closes any opening, whichever way the faces around it point.
- Unevenly scaled decals no longer vanish as the camera turns.
- Refresh in Godot never leaves a level half updated.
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
