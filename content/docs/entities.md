# Entities

Lights, doors, triggers, coins: any 3D scene of your game, placed in a level. A few examples come with Leveldot.
{: .lead }

## Place and edit

| Do | Key |
|---|---|
| Entities drawer | [[Shift+A]] |
| Search all types | [[Ctrl+Shift+A]] |
| Properties and events | [[Alt+Enter]] |
| Show names | [[Alt+Shift+N]] |

- Drag the dots in the 3D view to size a light's range or a trigger's box.
- Children in the Outliner move with their entity in the game.
- **Open Scene in Godot** and **Open Script in Godot** are in Entity Details; **Show in Leveldot** in Godot's Inspector leads back.
- **Change Type…** keeps the values both types have; **Remap Property…** moves the values of a property you renamed in Godot.

## Player Start and Level Exit

Give each level one **Player Start** with **Default Start** on. A **Level Exit** leads to the level you pick beside its **Scene** property.

Their scripts, `player_start.gd` and `level_exit.gd` in `res://leveldot/entities/examples/`, are yours to change.

## From your code

```gdscript
func _ready() -> void:
	var index := $World.get_node_or_null("LeveldotIndex")
	if index == null:
		return
	var lift: Node3D = index.find_entity("Lift")       # the entity named "Lift"
	var coins: Array = index.find_entities("Coin")     # every entity named "Coin"
```

**Copy Game Code** (Entity Details → Events) gives a lookup by id, which survives renames.

An **After-refresh script** (Leveldot screen → Settings → Advanced, an `@tool` script) runs your own step after each refresh.
