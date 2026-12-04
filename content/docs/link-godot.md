# Link Godot

**File → Link Godot Project…** installs the **Leveldot Bridge** addon in your game and exports your levels. First time? Follow the [Quick Start](index.html#put-it-in-your-game).
{: .lead }

## Everyday keys

| Key | What happens |
|---|---|
| [[Ctrl+S]] | Save and export; Godot refreshes by itself |
| [[Ctrl+E]] | Export only |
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

Put your player and scripts into the level scene, next to **World**. Keep `generated/` in version control.

## Collision and light

- **Details → Collision:** None, Generated Static or Physics Body.
- Steps up to 0.3 m get a hidden slope, so a plain `CharacterBody3D` walks up stairs.
- For baked light, add a `LightmapGI` to your level scene.

## Troubleshooting

<details><summary>Godot does not react to an export</summary><p>Check that <strong>Leveldot Bridge</strong> is on in <strong>Project Settings → Plugins</strong>, then reload the project.</p></details>
<details><summary>The level is not in the game</summary><p>Use <strong>Create Game Scene…</strong> on the Leveldot screen.</p></details>
