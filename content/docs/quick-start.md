# Quick Start

Windows 10 or 11 (64-bit) with Vulkan. Your game needs Godot 4.4 or later.
{: .lead }

## Get Leveldot

Download the ZIP from [itch.io](https://onur-c.itch.io/leveldot-editor), extract it and run `LeveldotEditor.exe`.

Press [[Shift+B]], drag on the grid, then pull up the height: that is your first box.

## Put it in your game

1. Save the project with [[Ctrl+S]].
2. **File → Link Godot Project…** and pick the folder that holds `project.godot`.
3. In Godot: **Project → Reload Current Project**.
4. Open the **Leveldot** screen → **Levels**, select your level and press **Create Game Scene…**.

<figure class="ui-strip"><img src="../img/qs-create-game-scene.jpg" alt="The Levels tab of the Leveldot screen with the Backrooms level selected and the Create Game Scene button" width="900" height="252" loading="lazy"><figcaption>Levels → Create Game Scene…</figcaption></figure>

Your level sits in the new scene as **World**. Add your player and scripts next to it.

<figure class="ui-strip"><img src="../img/qs-world.jpg" alt="The new scene in Godot: Backrooms with the World level under it" width="262" height="68" loading="lazy"><figcaption>The scene Create Game Scene made, with the level as World</figcaption></figure>

From now on [[Ctrl+S]] updates the game and [[F5]] plays the level.

<div class="note"><p>Do not make <strong>World</strong> editable in Godot: it would stop following Leveldot.</p></div>

## Projects

A project is a `.leveldot` folder with all your levels, materials and models. To open one ([[Ctrl+O]]), pick its `project.json` or drop the folder on the window. After a crash, Leveldot offers your unsaved work.
