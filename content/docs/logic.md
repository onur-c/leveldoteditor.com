# Logic

Optional. Draw "when this happens, do this" between entities, right in the 3D view.
{: .lead }

## Reactions

| Do | Key |
|---|---|
| Connect the selected entity to another | [[K]] |
| Logic view | [[F4]] |
| Level start, timers, level signals, flags | [[Ctrl+L]] |
| All reactions | [[Ctrl+Shift+L]] |
| Graph | [[Alt+G]] |

## Example: the generator

The [generator](new-entities.html#example-a-generator) fills up with four cans, then lights the room. Turn the light's **Starts On** off first.

<div class="flow">
  <div class="node"><p class="node-kicker">Trigger Area</p><p class="node-title">entered</p><p class="node-text">the player walks in with a can</p></div>
  <div class="edge"><span>add_fuel, value 5</span></div>
  <div class="node"><p class="node-kicker">Generator</p><p class="node-title">powered_up</p><p class="node-text">after four cans</p></div>
  <div class="edge"><span>turn_on</span></div>
  <div class="node accent"><p class="node-kicker">Omni Light</p><p class="node-title">The room lights up</p></div>
</div>

## Autoloads

<figure class="screen"><img src="../img/godot-autoloads.jpg" alt="The Autoloads page: Leveldot can see GameState, with a switch for each thing it announces and performs" width="1024" height="662" loading="lazy"></figure>

Switch an autoload on here (Leveldot screen → **Autoloads**) and reactions can use its signals and functions.

Logic is changing fast; say what you need on [Discord](https://discord.gg/vPP3Z2pU8R).
