# New entities

Your game owns all entity scenes and scripts. Write plain GDScript with no base class; Leveldot reads the scene's nodes and the root script's `@export` variables, signals and public functions.
{: .lead }

## Ways to make a type

<div class="cards three">
  <div class="card"><p class="card-title">Use an existing scene</p><p>Right-click any 3D <code>.tscn</code> in Godot's FileSystem → <strong>Use as Leveldot Entity</strong>.</p></div>
  <div class="card"><p class="card-title">Create from a starter</p><p>Leveldot screen → Entities → <strong>New Entity…</strong> (Empty, Trigger Area, Switch, Prop, Pickup, Light, Particle Effect).</p></div>
  <div class="card"><p class="card-title">Make a variant</p><p><strong>New Inherited Scene</strong> from an existing type. Inherits members and tracks its parent's defaults.</p></div>
</div>

A linked Leveldot reloads new and changed types when you switch back to it. Use **Update from Godot** in the Entity Catalog ([[Ctrl+Shift+A]]) to reload on demand.

## Scripting contract

| GDScript | In Leveldot | Notes |
|---|---|---|
| `@export` variable | **Property** | `bool`, `int`, `float`, `String`, `Vector3`, `Color`, `@export_range`, `@export_enum` / enums, `@export_file("*.tscn")` |
| `signal` | **Announces** | Up to 8 typed values (`bool`, `int`, `float`, `String`, `Vector3`) |
| Public `func` | **Performs** | Any number of typed parameters, the last ones may have defaults; return `false` from `-> bool` to refuse |
| `##` doc comment | Help text | Above the first member: entity description; above a member: tooltip |
| `const LEVELDOT_CATEGORY` | Drawer group | Files the type under that heading in the Entities drawer |
| `const LEVELDOT_EDITOR_SIZE` | Custom box | `Vector3` in metres when shapes do not describe the size |
| `const LEVELDOT_SHOWN_WHEN` | Conditional rows | Shows properties, announces or performs only for matching values |
| `@icon("res://...")` | Palette & 3D icon | Shown when the scene has no mesh, shape, light or marker to draw |

- Names starting with `_` stay private. What no reaction can carry (a `Node` parameter, a signal of more than 8 values) is listed quietly under **Not Offered**.
- Property defaults come from the scene's saved Inspector values (else the script's initialiser). A level saves only the properties it changes, so editing a default in Godot updates every untouched placement automatically.

## Without code (Godot's Entities page)

<figure class="screen"><img src="../img/godot-entities.jpg" alt="The Entities page: the entity types on the left, the selected type's scene, script, properties and performs on the right" width="1024" height="618" loading="lazy"></figure>

| On the Entities page | What it does |
|---|---|
| **Add Node Property…** | Exposes any node or resource property (such as a light's colour or a `CollisionShape3D`'s `shape › size`). Each placed entity gets its own copy of the resource. |
| **Use as Box** | Binds a `Vector3` node property as the entity's box so Leveldot's face handles resize the volume while node scale stays `1`. |
| **Add Component…** | Exposes a child node's script (such as a reusable `Health` node) as **Health › died**, **Health › heal** and **Health › Max Health** with no forwarding code. |
| Member switches | Hide individual properties, signals or functions from Leveldot without renaming them. |

## Example: a trigger area

Create a scene with an `Area3D` root and a `CollisionShape3D` child named `Shape` holding a `BoxShape3D` (or sphere, capsule or cylinder):

<div class="tree"><pre>
Trigger Area     <span>Area3D (root, script below)</span>
└─ Shape         <span>CollisionShape3D with BoxShape3D</span>
</pre></div>

Attach a plain script (`trigger_area.gd`):

```gdscript
extends Area3D
## Fires when a body in the "player" group walks in or out.

## The player walked in.
signal entered
## The player walked out.
signal exited


func _ready() -> void:
	body_entered.connect(_on_body_entered)
	body_exited.connect(_on_body_exited)


func _on_body_entered(body: Node3D) -> void:
	if body.is_in_group("player"):
		entered.emit()


func _on_body_exited(body: Node3D) -> void:
	if body.is_in_group("player"):
		exited.emit()
```

1. Right-click `trigger_area.tscn` in Godot's FileSystem → **Use as Leveldot Entity**.
2. Open **Leveldot screen → Entities → Trigger Area → Add Node Property…**, pick `Shape` → `shape › size`, name it **Size**, and tick **Use as Box**.

**What Leveldot shows:** a resizable wireframe volume with six face handles, a **Size** property in Details, and **Announces:** `entered`, `exited`. Each placement gets its own `BoxShape3D` copy so resizing one trigger never affects another.

## Example: a generator

Build a scene in Godot with whatever nodes your game needs (meshes, collision, a status light) and attach a plain script (`generator.gd`):

<div class="tree"><pre>
Generator        <span>Node3D (root, script below)</span>
├─ Body          <span>StaticBody3D + CollisionShape3D</span>
├─ Model         <span>your .glb, .fbx, .obj or .blend scene</span>
└─ StatusLight   <span>OmniLight3D</span>
</pre></div>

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

Right-click `generator.tscn` → **Use as Leveldot Entity**.

**What Leveldot shows for Generator:**

| Where in Leveldot | What appears automatically |
|---|---|
| **Entities drawer** ([[Shift+A]]) | Filed under **Machines**, with a rendered three-quarter thumbnail of its mesh and shapes |
| **3D view** | Draws `Model`, its collision shape outline and `StatusLight`; snaps and drops onto surfaces using the collision box |
| **Details → Properties** | **Capacity** slider (`1.0`–`100.0`, default `20.0` from `generator.tscn`) with its `##` tooltip |
| **Details → Events** | **Announces:** `powered_up`, `fuel_changed(litres)` · **Performs:** `add_fuel(litres)`, `shut_down` |

Next: wire **Trigger Area** and **Generator** together in [Logic](logic.html#example-the-generator).
