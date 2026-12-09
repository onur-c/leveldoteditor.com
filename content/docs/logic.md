# Logic

Optional. Wire what entities announce to what other entities or your game perform, using reactions, timers, level signals, flags and autoloads.
{: .lead }

## Reactions: signals and functions

Every rule in a level is a **Reaction**: *when this happens → do this*. Reactions can carry values. In the reaction form, **When** picks which times it runs (every time, only once, the N-th time), **At most** stops it after a number of times, **Only while** needs a flag on or off, and **After** waits game seconds (following pause and `time_scale`).

A function or signal with several values shows **Values**: one line per value, named as in the script, each **Type a value**, **From «name»** (passed on from the trigger) or **Its default**.

| When (Trigger) | Do (Action) |
|---|---|
| An entity **announces** a signal | **Tell an entity** to perform a public function (with values, each set by name) |
| **Level starts** | **Raise a level signal** |
| A **Timer** ticks | **Set a flag** on, off or toggle it |
| A **Level signal** is raised | **Tell the game** (call an autoload's public function) |
| An **Autoload** announces a signal | **Write to the log** |

| Do | Key |
|---|---|
| Connect the selected entity to another | [[K]] |
| Logic view (surfaces greyed, arrows shown) | [[F4]] |
| Level Logic (level start, timers, level signals, flags, autoloads) | [[Ctrl+L]] |
| All reactions (searchable list) | [[Ctrl+Shift+L]] |
| Logic Graph (visual overview & Play Level trace) | [[Alt+G]] |
| Reaction lines overlay in Modeling view | [[Alt+Shift+C]] |

## Example: the generator

Wire the [Trigger Area](new-entities.html#example-a-trigger-area) and [Generator](new-entities.html#example-a-generator) in Leveldot (press [[K]] on the Trigger Area, click the Generator; then press [[K]] on the Generator, click a light with **Starts On** off):

<div class="flow">
  <div class="node"><p class="node-kicker">Trigger Area</p><p class="node-title">announces: entered</p><p class="node-text">player walks in</p></div>
  <div class="edge"><span>performs: add_fuel (5)</span></div>
  <div class="node"><p class="node-kicker">Generator</p><p class="node-title">announces: powered_up</p><p class="node-text">after 4 fills (20 L)</p></div>
  <div class="edge"><span>performs: turn_on</span></div>
  <div class="node accent"><p class="node-kicker">Omni Light</p><p class="node-title">Room lights up</p></div>
</div>

If `shut_down()` returns `false` while the tank is empty, the reaction is reported as refused and stops there.

## Timers, level signals and flags

Open **Level Logic** ([[Ctrl+L]]) for logic that belongs to the level as a whole rather than a single entity:

- **Level start:** reactions that run once when the level enters the tree.
- **Timers:** repeating interval timers (`Every X s`) owned by the level. Useful for hazard pulses, periodic spawns or ambience without adding timer nodes to every scene. Timers and reaction delays follow game time, pause and `time_scale`.
- **Level signals:** named level-wide events such as `"Alarm"` or `"Power restored"`. Multiple entities can raise the same signal, and any number of reactions can listen to it once.
- **Flags:** named level-wide booleans (`on` / `off`) such as `"Alarm armed"`. Reactions can set or toggle a flag and run only while a flag is on or off.

Flags and timers start fresh whenever a level is entered. Both level signals and flags are also directly reachable from your GDScript through `$World/Leveldot_Signals`:

```gdscript
var signals := $World.get_node_or_null("Leveldot_Signals")
if signals != null:
	signals.power_restored.connect(_on_power_restored) # real Godot signal (snake_case)
	signals.raise("Alarm")
	if signals.get_flag("Alarm armed"):
		signals.set_flag("Alarm armed", false)
```

### Emitting after a timer or `await`

You do not need to do this every time: a plain `opened.emit()` after a timer, tween or `await` always triggers the next reaction. Only for edge cases, such as guarding delayed feedback loops or keeping a delayed signal linked in the [[F5]] trace, pass the call context:

```gdscript
func open() -> void:
	var cause := LeveldotNode.current_context(self) # remember which chain called open()
	await get_tree().create_timer(2.0).timeout
	LeveldotNode.emit_in_context(self, cause, func() -> void: opened.emit())
```

## Autoloads

<figure class="screen"><img src="../img/godot-autoloads.jpg" alt="The Autoloads page: Leveldot can see GameState, with a switch for each thing it announces and performs" width="1024" height="662" loading="lazy"></figure>

Use autoloads for state that outlives a level (score, inventory, audio manager, quest state):

1. In Godot, open **Leveldot screen → Autoloads** and turn on **Leveldot can see it** for each singleton you want levels to reach (nothing is exposed by default; individual signals and functions can be toggled off).
2. In Leveldot, open **Level Logic** ([[Ctrl+L]]) → **Game** to see each autoload's signals and functions, or pick **Do → Tell the game** inside any reaction (for example `Game State › add_coin`).

At run time, the Bridge connects only the autoload signals that the current level's reactions actually listen to, and disconnects them when the level leaves the tree.

## Debugging reactions

- **Play Level trace ([[F5]]):** while playing from Leveldot, the game records which reactions fired (or why a reaction did not fire: flag off, refused, limit reached) and displays the summary beside each reaction and in the **Logic Graph** ([[Alt+G]]).
- **Live log:** tick **Project Settings → Leveldot Bridge → Debug → Log Events** to print every delivered reaction in Godot's Output panel.
- **Broken links:** if a script renames or removes a signal or function, affected reactions are kept and marked **!**; use **Remap to…** to point them at the new name in one step.

Logic is changing fast; say what you need on [Discord](https://discord.gg/vPP3Z2pU8R).
