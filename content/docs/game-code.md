# Your game code

Reach a level's objects, entities and signals from your own scripts.
{: .lead }

<div class="note"><p><strong>Experimental.</strong> Entities are still being developed and not yet proven in many games: expect changes.</p></div>

## Find things in a level

Look them up in the level scene's `_ready` or later, and check for `null`. Here `World` is the level inside your scene.

```gdscript
func _ready() -> void:
	var index := $World.get_node_or_null("LeveldotIndex")
	if index == null:
		return
	var lift: Node3D = index.find_entity("Lift")       # the entity named "Lift"
	var coins: Array = index.find_entities("Coin")     # every entity named "Coin"
```

- A rename in Leveldot breaks a lookup by name. For one entity prefer its id: **Entity Details → Events → Copy Game Code** copies ready lines.
- Never edit the generated scene; keep your nodes in your own level scene.

## Moving between levels

Two short scripts in `res://leveldot/entities/examples/` are the whole level flow, yours to read and change:

| Script | What it does |
|---|---|
| `level_exit.gd` | changes to the exit's `scene` when the player walks in |
| `player_start.gd` | puts the player (group `player`) on the right start |

Something that must outlive a level change, such as a score, is your code's: an autoload or a `static var`.

## Autoloads

Show a singleton on the Leveldot screen's [Autoloads](leveldot-screen.html#autoloads) page. Reactions then hear what it announces (its signals) and tell it to perform something (its public functions).

## After every refresh

An **After Refresh Script** runs a step of your own after each refresh, such as baking navigation. **Settings → New…** on the Leveldot screen writes the start of one.
