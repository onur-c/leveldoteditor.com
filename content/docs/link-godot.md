# Link Godot

**File → Link Godot Project…** installs the **Leveldot Bridge** plugin in your game and exports your levels; make sure it is enabled under **Project → Project Settings → Plugins** in Godot. First time? Follow the [Quick Start](index.html#put-it-in-your-game).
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

## Collision

- **Details → Collision:** None, Generated Static or Physics Body.
- Low steps (up to 0.3 m by default) get a hidden slope, so a plain `CharacterBody3D` walks up stairs.

## Lightmaps

Every export gives the level's meshes their lightmap UVs (UV2), so there is nothing to unwrap. Ground with hills and hollows bakes as one piece, without seams; a cliff on it gets pieces of its own.

To bake, add a `LightmapGI` to your level scene and click **Bake Lightmaps**. Bake again after the level changes.

| Do | In Leveldot |
|---|---|
| Sharper or coarser light on an object | **Details → Rendering → Lightmap**: ×0.25 to ×8 |
| Leave an object out of the bake | the same row: **Off** |
| Pixel size for the whole project (0.2 m) | **Level Settings → Lightmap** |
| See the resolution in 3D | **Overlays → Lightmap Density** |

Physics Bodies, objects set to **Off** and meshes parented under an entity (an elevator, a door) get no lightmap. They still take baked light from the `LightmapGI` probes, and lamps light them live.

## Exporting your game

Godot's default, **Export all resources in the project**, needs nothing extra. With **Export selected scenes (and dependencies)**:

1. Tick **every level scene** (`leveldot/levels/…`): a Level Exit names its destination by its path.
2. In **Filters to export non-resource files/folders** enter `addons/leveldot_bridge/runtime/*.gd`, and the files your entities name by path (for the example Sound: `*.ogg, *.wav, *.mp3`).

## Troubleshooting

<details><summary>Godot does not react to an export</summary><p>Check that <strong>Leveldot Bridge</strong> is on in <strong>Project Settings → Plugins</strong>, then reload the project.</p></details>
<details><summary>A level has no scene of its own</summary><p>It is made from <code>examples/level.tscn</code> in your entities folder. Restore it with <strong>Restore Example Entities…</strong> (Leveldot screen → Entities), or fix it if it does not open, then refresh.</p></details>
