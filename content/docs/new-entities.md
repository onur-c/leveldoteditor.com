# New entities

Entity types are made in Godot. Any 3D scene of your game can be one, with its own script or none, no Leveldot base class.
{: .lead }

<div class="note"><p><strong>Experimental.</strong> Entities are still being developed and not yet proven in many games: expect changes.</p></div>

## What an entity is

An entity is any 3D scene of your game placed in a level: a chair, a light, a door, a trigger. A scene with no script is an entity too; it just stands where you put it.

Its root script says what it can do, in plain Godot (no Leveldot base class):

| In the script | In Leveldot |
|---|---|
| `@export` variable | a **property**, edited in Details |
| public function | something it **performs** when told |
| signal | something it **announces**, to start a reaction |

## Ways to make a type

<div class="cards three">
  <div class="card"><p class="card-title">A scene you have</p><p>Right-click it in the FileSystem dock → <strong>Use as Leveldot Entity</strong>, or <strong>Add Scene…</strong> on the Entities page. It stays where it is.</p></div>
  <div class="card"><p class="card-title">A new one</p><p>Entities page → <strong>New Entity…</strong>: pick a start, name it, add what you need.</p></div>
  <div class="card"><p class="card-title">A variant</p><p><strong>New Inherited Scene</strong> from a type's scene (a Red Lamp from a Lamp). It follows its parent.</p></div>
</div>

### Starts of New Entity…

| Start | What you get |
|---|---|
| Empty | a node with a placeholder box to replace |
| Trigger Area | a box that announces `entered` and `exited` |
| Switch | a bulb that performs `toggle` and announces `switched` |
| Prop | a solid object with a mesh and collision |
| Pickup | announces `collected` once, then hides |
| Light | a light you can toggle, with its colour, energy and range as properties |
| Particle Effect | particles that perform `start` and `stop` |

The window shows the scene and script it will write. They are your files from then on.

## Bring it into the editor

<div class="flow">
  <div class="node"><p class="node-kicker">In Godot</p><p class="node-title">Make or change the type</p><p class="node-text">and save.</p></div>
  <div class="edge"><span>Update from Godot</span></div>
  <div class="node accent"><p class="node-kicker">In Leveldot</p><p class="node-title">It is in the Entities drawer</p><p class="node-text">[[Shift+A]]</p></div>
</div>

Open the Entity Catalog ([[Ctrl+Shift+A]]) and press **Update from Godot** (the first time: **Import from Godot…**). Linking a game imports its types for you.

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
- A type with nothing to draw can have an icon: `@icon("res://icons/spawn.svg")` at the top of its script.
- Not drawn: a scene inside it that has its own script, what a script builds when the game runs, animation.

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

After **Update from Godot**, the Generator is in the drawer under **Machines**, with **capacity** in its properties. To connect it to other entities, see [Logic](logic.html#example-the-generator).
