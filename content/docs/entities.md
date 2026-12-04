# Entities

Entities are objects that do something in the game: lights, doors, coins, triggers, effects.
{: .lead }

<div class="note"><p><strong>Experimental.</strong> Entities are still being developed and not yet proven in many games: expect changes.</p></div>

<div class="flow">
  <div class="node"><p class="node-kicker">In Godot</p><p class="node-title">Any 3D scene of your game</p></div>
  <div class="edge"><span>Leveldot reads it</span></div>
  <div class="node"><p class="node-kicker">In Leveldot</p><p class="node-title">A tile in the Entities drawer</p></div>
  <div class="edge"><span>drag</span></div>
  <div class="node accent"><p class="node-kicker">In the level</p><p class="node-title">An entity with its properties</p></div>
</div>

Your entity types are made in Godot: see [New entities](new-entities.html). A few examples (lights, effects, volumes…) come along to look at and learn from; use, change or delete them as you like.

## Place and edit

| Do | Key |
|---|---|
| Open the Entities drawer, drag a type into the view | [[Shift+A]] |
| Search every type | [[Ctrl+Shift+A]] |
| Edit the selected entity's properties and events | [[Alt+Enter]] |
| Write every entity's name above it | [[Alt+Shift+N]] |

- A value you have not changed is the type's own and follows the type. A changed value has a filled name and a **Reset** arrow.
- What can be sized in place, such as a light's range or a trigger's box, has dots in the 3D view: drag one.
- What you put under an entity in the Outliner moves with it in the game.
- **Change Type…** (Entity Details) gives placed entities another type; they keep their place, name and reactions.
- Renamed a property in Godot? After **Update from Godot**, **Remap Property…** in Entity Details moves the stored values to the new name.

## From an entity to its code

- **Open Scene in Godot** and **Open Script in Godot** (Entity Details) open the entity's type in Godot.
- In Godot, select an entity in a level's scene and press **Show in Leveldot** at the top of the Inspector.

## Player Start and Level Exit

<div class="flow">
  <div class="node"><p class="node-kicker">Level</p><p class="node-title">Hall</p><p class="node-text">Player Start · Level Exit</p></div>
  <div class="edge"><span>the player walks into the exit</span></div>
  <div class="node accent"><p class="node-kicker">Level</p><p class="node-title">Cellar</p><p class="node-text">Player Start</p></div>
</div>

- A **Player Start** says where the player appears. Turn **Default Start** on for exactly one start of each level.
- A **Level Exit** sends the player to another level: pick it with the **Level** menu beside **Scene** in Details.
