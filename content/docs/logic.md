# Logic

<div class="note"><p><strong>Completely optional.</strong> Leveldot builds and exports levels without any of this: use your own entities and logic only if your game needs them.</p></div>

<div class="note"><p><span class="tag-exp">Experimental</span> <strong>Logic is still being built.</strong> It works, but it grows and changes with each version: windows, names and steps on this page may change. Share what you need on the Leveldot <a href="https://discord.gg/e3CdgVQxp" target="_blank" rel="noopener">Discord</a>.</p></div>

## Why?

Logic in Leveldot is a way to see and understand what happens in your level, right inside the 3D view: which trigger opens which door, which button lights which room.

- **See it:** reactions are drawn between the entities themselves, not hidden in scripts.
- **Understand it:** follow a chain from cause to result at a glance ([[F4]]).
- **Manage it:** add, change or remove a reaction where the entities are ([[K]]).

## Connect entities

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

## Example: the generator

The [generator](new-entities.html#example-a-generator) announces `powered_up` and performs `add_fuel`. Wire it up in the level with [[K]]:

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
