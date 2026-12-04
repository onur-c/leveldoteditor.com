# Addon overview

**Leveldot Bridge** is the Godot plugin that brings your levels into your game.
{: .lead }

<div class="flow">
  <div class="node"><p class="node-kicker">Leveldot Editor</p><p class="node-title">Exports the level</p></div>
  <div class="edge"><span>Save [[Ctrl+S]]</span></div>
  <div class="node accent"><p class="node-kicker">Leveldot Bridge, in Godot</p><p class="node-title">Builds the level scene</p></div>
  <div class="edge"><span>it reads your scenes back</span></div>
  <div class="node"><p class="node-kicker">Leveldot Editor</p><p class="node-title">Offers your entity types</p></div>
</div>

## What it does

- Builds each exported level as a Godot scene: meshes, materials, collision and entities, with the same tree as the Outliner.
- Makes each level **a scene of your game** once, for your player and scripts.
- Reads your scenes and scripts, so Leveldot can offer them as [entity types](new-entities.html).
- Adds its own screen to Godot: [the Leveldot screen](leveldot-screen.html).

## Install

You do not install it by hand: **File → Link Godot Project…** in Leveldot adds it to the game and switches it on ([Link Godot](link-godot.html)). It needs **Godot 4.4 or later**. Leveldot updates it when you export with a newer version.

## Where files go

<div class="tree"><pre>
res://
├─ addons/leveldot_bridge/      <span>the addon</span>
└─ leveldot/
   ├─ generated/                <span>written by Leveldot, never edit</span>
   ├─ entities/                 <span>your entity types</span>
   │  └─ examples/              <span>examples, yours to change or delete</span>
   └─ levels/                   <span>your game scenes, one per level</span>
</pre></div>

## Yours and generated

| File | Whose | What happens on export |
|---|---|---|
| `leveldot/levels/<level>.tscn` | yours | made once, never written again |
| your own scenes and scripts | yours | never changed |
| `leveldot/generated/` | Leveldot's | rebuilt |

- Put your player, enemies and scripts into the level scene, next to **World**.
- If you save your own changes into a generated scene, the next refresh stops and names them, so nothing is lost.
- Keep the whole `generated/` folder in version control.

## Collision and light

- Set **Collision** per object in Leveldot (Details): **None**, **Generated Static** or **Physics Body** (a crate that falls and can be pushed).
- Steps up to 0.3 m get an invisible slope, so a plain `CharacterBody3D` walks up stairs.
- To bake lighting, add a `LightmapGI` to your level scene and press **Bake Lightmaps**.
