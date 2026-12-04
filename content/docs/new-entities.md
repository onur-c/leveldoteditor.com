# New entities

Any 3D scene can be an entity type. No base class.
{: .lead }

## Ways to make a type

<div class="cards three">
  <div class="card"><p class="card-title">A scene you have</p><p>Right-click it in Godot → <strong>Use as Leveldot Entity</strong>.</p></div>
  <div class="card"><p class="card-title">A new one</p><p>Leveldot screen → Entities → <strong>New Entity…</strong> Starts: Empty, Trigger Area, Switch, Prop, Pickup, Light, Particle Effect.</p></div>
  <div class="card"><p class="card-title">A variant</p><p><strong>New Inherited Scene</strong> from an existing type.</p></div>
</div>

A linked Leveldot picks up new types when you return to it. **Update from Godot** in the Entity Catalog ([[Ctrl+Shift+A]]) reads them on demand.

## Without code

<figure class="screen"><img src="../img/godot-entities.jpg" alt="The Entities page: the entity types on the left, the selected type's scene, script, properties and performs on the right" width="1024" height="618" loading="lazy"></figure>

| On the Entities page | |
|---|---|
| **Add Node Property…** | exposes a node's value, such as a light's colour |
| **Use as Box** | a box you size in the level |
| **Add Component…** | adds a child node's script, such as `Health` |

Defaults come from the scene: set them in the Inspector and save.

## In the script

| GDScript | In Leveldot |
|---|---|
| `@export` variable | property |
| public function | performs |
| signal | announces |
| `##` comment | help text |
| `const LEVELDOT_CATEGORY` | drawer group |
| `@icon` | icon, for a type with nothing to draw |

Signals and functions take at most one value (`bool`, `int`, `float`, `String`, `Vector3`). Return `false` from a function to refuse. Names starting with `_` stay private.

## Example: a generator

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
