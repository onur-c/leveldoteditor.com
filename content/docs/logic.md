# Entities and logic

<div class="note"><p><strong>Completely optional.</strong> Leveldot builds and exports levels without any of this: use your own entities and logic only if your game needs them.</p></div>

<div class="note"><p><span class="tag-exp">Experimental</span> <strong>Logic is still being built.</strong> It works, but it grows and changes with each version: windows, names and steps on this page may change. Share what you need on the Leveldot <a href="https://discord.gg/e3CdgVQxp" target="_blank" rel="noopener">Discord</a>.</p></div>

## Why?

Logic in Leveldot is a way to see and understand what happens in your level, right inside the 3D view: which trigger opens which door, which button lights which room.

- **See it:** reactions are drawn between the entities themselves, not hidden in scripts.
- **Understand it:** follow a chain from cause to result at a glance ([[F4]]).
- **Manage it:** add, change or remove a reaction where the entities are ([[K]]).

## What an entity is

An entity is any 3D scene of your game placed in a level: a chair, a light, a door, a trigger. A scene with no script is an entity too; it just stands where you put it.

Its root script says what it can do, in plain Godot (no Leveldot base class):

| In the script | In Leveldot |
|---|---|
| `@export` variable | a **property**, edited in Details |
| public function | something it **performs** when told |
| signal | something it **announces**, to start a reaction |

## Make your own entity type

<div class="flow">
  <div class="node"><p class="node-kicker">In Godot</p><p class="node-title">Use as Leveldot Entity</p><p class="node-text">on any scene, or New Entity…</p></div>
  <div class="edge"><span>Update from Godot</span></div>
  <div class="node"><p class="node-kicker">In Leveldot</p><p class="node-title">A tile in the Entities drawer</p></div>
  <div class="edge"><span>drag</span></div>
  <div class="node accent"><p class="node-kicker">In the level</p><p class="node-title">An entity with its properties</p></div>
</div>

1. In Godot, right-click a scene in the FileSystem dock → **Use as Leveldot Entity**. Any scene with a 3D root works, anywhere in the game, with its own script or none. For a new one: Leveldot screen → **Entities** → **New Entity…**.
2. In Leveldot, open the Entity Catalog ([[Ctrl+Shift+A]]) and press **Update from Godot** (the first time: **Import from Godot…**). Linking a game imports its types for you.
3. The type is now in the **Entities** drawer ([[Shift+A]]), with a small picture of its model.

After you change the scene or its script in Godot, press **Update from Godot** again.

A few example entities come with the addon (`res://leveldot/entities/examples/`): short scenes to look at and learn from. Keep, change or delete them.

## Shape a type in Godot, without code

The Leveldot screen's **Entities** page in Godot:

| Do | How |
|---|---|
| Set a property's default | Select the scene's root, set the value in the Inspector, save. Every entity that did not change it follows. |
| Turn a node's value into a property (a light's colour, a mesh's visibility) | **Add Node Property…** |
| Give the entity a box you size in the level (a trigger, a fog box) | **Add Node Property…** on the shape's size → **Use as Box** |
| Add a node's own script (a `Health` node) | **Add Component…**: what it announces, performs and its properties show as **Health › died** |
| Make a variant (a Red Lamp from a Lamp) | **New Inherited Scene**: it follows its parent |
| Hide a member from the level | The switch beside it |

## What Leveldot draws

- The scene's models, lights, collision shapes and markers, in the 3D view and in the drawer's picture.
- The box you click, drop and snap by comes from the collision shapes, else the models.
- Not drawn: a scene inside it that has its own script, what a script builds when the game runs, animation.

## Use entities in a level

| Do | Key |
|---|---|
| Open the Entities drawer, drag a type into the view | [[Shift+A]] |
| Search every type | [[Ctrl+Shift+A]] |
| Edit the selected entity's properties and events | [[Alt+Enter]] |
| Write every entity's name above it | [[Alt+Shift+N]] |

- Renamed a property in Godot? After **Update from Godot**, **Remap Property…** in Entity Details moves the stored values to the new name.

## Connect entities <span class="tag-exp">Experimental</span>

Logic is made of **reactions**: "when this happens, do this". A trigger turns on a light, a button opens a door.

| Do | Key |
|---|---|
| Make the selected entity tell another one to do something | [[K]] |
| The level's own logic: level start, timers, level signals, flags | [[Ctrl+L]] |
| See the reactions in the level | [[F4]] |
| List every reaction in the level | [[Ctrl+Shift+L]] |
| See the reactions as a graph | [[Alt+G]] |

- Your Godot code can talk to an entity too: **Entity Details → Events → Copy Game Code** copies the lines to use.
- Your game's **autoloads** can take part: switch one on in Godot (Leveldot screen → **Autoloads**). Reactions then hear what it announces and tell it to perform something (**Level Logic → Game**, or **Do → Tell the game**).

## Write the script

The root script is ordinary Godot code. Leveldot reads it without running it.

| You write | Leveldot reads it as |
|---|---|
| `signal powered_up` | something it announces, with no value |
| `signal fuel_changed(litres: float)` | something it announces, with one value |
| `func add_fuel(litres: float) -> void` | something it performs, with one value |
| `func shut_down() -> bool` | something it performs that may refuse: return `false` |
| `@export var capacity := 20.0` | a property; `@export_range` gives it a min and max |
| `@export var mode: Mode` (an enum) | a property you pick by name |
| `@export_file("*.ogg")` | a property with **Browse…** for a file of the game |
| `## Pours fuel in.` above a member | the help text Leveldot shows for it |
| `const LEVELDOT_CATEGORY := "Machines"` | the group it is filed under in the drawer |

- A signal or a function takes **at most one value**, typed: `bool`, `int`, `float`, `String` or `Vector3`. A property can also be a `Color`.
- Names that start with `_` stay private: Leveldot does not offer them.

## Example: a generator

A generator that needs fuel before the lights come back on.

```gdscript
## A generator. Fill it up and it powers the room.
extends Node3D

const LEVELDOT_CATEGORY := "Machines"

## Sent once, when the tank is full.
signal powered_up
## Sent on every refill, with the litres in the tank.
signal fuel_changed(litres: float)

## Litres it needs before it runs.
@export_range(1.0, 100.0) var capacity := 20.0

var _fuel := 0.0

## Pours fuel in.
func add_fuel(litres: float) -> void:
	if _fuel >= capacity:
		return
	_fuel = minf(_fuel + litres, capacity)
	fuel_changed.emit(_fuel)
	if _fuel >= capacity:
		powered_up.emit()

## Stops it and empties the tank. Refused while it is empty.
func shut_down() -> bool:
	if _fuel <= 0.0:
		return false
	_fuel = 0.0
	fuel_changed.emit(_fuel)
	return true
```

After **Update from Godot**, the Generator is in the drawer under **Machines**, with **capacity** in its properties. Wire it up in the level with [[K]]:

<div class="flow">
  <div class="node"><p class="node-kicker">Trigger Area</p><p class="node-title">entered</p><p class="node-text">the player walks in with a can</p></div>
  <div class="edge"><span>add_fuel, value 5</span></div>
  <div class="node"><p class="node-kicker">Generator</p><p class="node-title">powered_up</p><p class="node-text">after four cans</p></div>
  <div class="edge"><span>turn_on</span></div>
  <div class="node accent"><p class="node-kicker">Omni Light</p><p class="node-title">The room lights up</p></div>
</div>

- **entered → add_fuel**: `entered` carries no value, so the reaction gives `add_fuel` a fixed one: 5 litres.
- **powered_up → turn_on**: every light in the room can react to what it announces.
- `fuel_changed` carries its value along: connect it to something that performs with a `float`, such as a gauge of your own.
- If something tells an empty generator to `shut_down`, it refuses and nothing else happens.
