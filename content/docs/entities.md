# Entities

An entity is an ordinary 3D Godot scene placed in a level. Its nodes, scripts and gameplay belong to your game: Leveldot writes property values, places the scene and wires reactions, with no hidden runtime engine.
{: .lead }

## How it works

<div class="flow">
  <div class="node"><p class="node-kicker">Godot</p><p class="node-title">Any 3D scene + script</p><p class="node-text">Plain GDScript, no base class</p></div>
  <div class="edge"><span>Use as Leveldot Entity</span></div>
  <div class="node"><p class="node-kicker">Leveldot</p><p class="node-title">Place, tweak, wire</p><p class="node-text">3D preview, properties, reactions</p></div>
  <div class="edge"><span>Ctrl+S</span></div>
  <div class="node accent"><p class="node-kicker">Your game</p><p class="node-title">Real scene instanced</p><p class="node-text">Properties set before _ready()</p></div>
</div>

Leveldot reads what your scene and root script already have:

| In Godot | In Leveldot | In the running game |
|---|---|---|
| `@export` variable or node property | **Property** | Leveldot writes the level's value before `_ready()` |
| `signal` (up to 8 typed values) | **Announces** | Level listens and triggers matching reactions |
| Public `func` (any number of typed parameters) | **Performs** | Reactions call the method (`-> bool` returning `false` refuses) |
| Meshes, shapes, lights, markers | **3D preview & box** | Rendered in Leveldot's palette and 3D view automatically |

Right-click any 3D `.tscn` in Godot's FileSystem dock → **Use as Leveldot Entity** (or Leveldot screen → Entities → **Add Scene…**). The scene stays where it is with its own root (`Node3D`, `Area3D`, `StaticBody3D`, `CharacterBody3D`…) and its own script, or none. Only a `leveldot_entity` metadata entry is saved on the root; **Remove from Leveldot…** removes it.

See [New entities](new-entities.html) for scripting rules, a **Trigger Area** and a **Generator** walkthrough, and [Logic](logic.html) for signals, functions, timers and autoloads.

## Place and edit in Leveldot

| Do | Key |
|---|---|
| Entities drawer | [[Shift+A]] |
| Search all types (Entity Catalog) | [[Ctrl+Shift+A]] |
| Entity Details (properties and events) | [[Alt+Enter]] |
| Show entity names | [[Alt+Shift+N]] |

- **Automatic sync:** saving a scene or script in Godot updates the types file; Leveldot picks up changes on focus, or immediately via Entity Catalog → **Update from Godot**.
- **3D preview and box:** Leveldot draws the scene's meshes, collision shapes, lights and markers without running game code. The selection and snap box comes from the scene's collision shapes, else its meshes, else 0.6 m (`LEVELDOT_EDITOR_SIZE` overrides; `@icon` sets a billboard icon when there is nothing to draw).
- **In-viewport handles:** drag the six face handles on a sized box (such as a trigger volume) or the range and cone handles on a light directly in the 3D view.
- **Outliner parenting:** objects or groups placed under an entity in the Outliner become its children in Godot and move with it.
- **Jump between editors:** **Open Scene in Godot** and **Open Script in Godot** sit in Entity Details; **Show in Leveldot** at the top of Godot's Inspector jumps back to that entity.
- **Refactoring types:** **Change Type…** switches an entity to another type while keeping shared properties; **Remap Property…** migrates stored values after a variable is renamed in Godot.

## Player Start and Level Exit

A few starter examples are copied once into `res://leveldot/entities/examples/` when the addon first runs. They are ordinary scenes to inspect, modify or delete:

- Any scene whose root is saved in the Godot group `player_starts` is recognised as a start point. Give each level one with **Default Start** on.
- Any `@export_file("*.tscn")` property gets a **Level** menu in Details that picks a level's scene path (the example **Level Exit** uses `scene` and `player_start_name`).

## Reaching entities from your code

```gdscript
func _ready() -> void:
	var index := $World.get_node_or_null("LeveldotIndex")
	if index == null:
		return
	var generator: Node3D = index.find_entity("Generator")
	var pickups: Array = index.find_entities("Coin")
```

**Copy Game Code** (Entity Details → Events) copies a lookup by stable UUID that survives renames.

An **After-refresh script** (Leveldot screen → Settings → Advanced, an `@tool` script) runs your own step after each refresh.
