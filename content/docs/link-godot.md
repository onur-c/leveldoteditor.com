# Link Godot

**File → Link Godot Project…** installs the **Leveldot Bridge** addon in your game and exports your levels. First time? Follow the [Quick Start](index.html#put-it-in-your-game).
{: .lead }

## Everyday keys

| In Leveldot | What happens |
|---|---|
| [[Ctrl+S]] | Save and export; Godot refreshes by itself |
| [[Ctrl+E]] | Save if needed, and export |
| [[F5]] | Play the current level |

Uncheck **Export on Save** (top right) if saving should not export.

## Where files go

<div class="tree"><pre>
res://
├─ addons/leveldot_bridge/
└─ leveldot/
   ├─ levels/       <span>your scene per level</span>
   ├─ entities/     <span>entity types</span>
   └─ generated/    <span>rebuilt, do not edit</span>
</pre></div>

The level scene comes with an example **Player**: swap in yours and add your scripts next to **World**. Keep `generated/` in version control.

## Collision and light

- **Details → Collision:** None, Generated Static or Physics Body.
- Low steps (up to 0.3 m by default) get a hidden slope, so a plain `CharacterBody3D` walks up stairs.
- For baked light, add a `LightmapGI` to your level scene.

## Troubleshooting

<details><summary>Godot does not react to an export</summary><p>Check that <strong>Leveldot Bridge</strong> is on in <strong>Project Settings → Plugins</strong>, then reload the project.</p></details>
<details><summary>A level has no scene of its own</summary><p>It is made from <code>examples/level.tscn</code> in your entities folder. Restore it with <strong>Restore Example Entities…</strong> (Leveldot screen → Entities), or fix it if it does not open, then refresh.</p></details>
