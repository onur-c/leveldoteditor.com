# Quick Start

Windows 10 or 11 (64-bit) with Vulkan. Your game needs Godot 4.4 or later.
{: .lead }

## Get Leveldot

Download the ZIP from [itch.io](https://onur-c.itch.io/leveldot-editor), extract it and run `LeveldotEditor.exe`.

Press [[Shift+B]], drag on the grid, then pull up the height: that is your first box.

## Put it in your game

1. Save the project with [[Ctrl+S]].
2. **File → Link Godot Project…** and pick the folder that holds `project.godot`.
3. Open the game in Godot (if it was already open: **Project → Reload Current Project**) and make sure **Leveldot Bridge** is enabled under **Project → Project Settings → Plugins**.

Godot refreshes the level and makes its game scene by itself: **Leveldot** screen → **Levels** → **Open Level Scene**.

<figure class="screen"><img src="../img/godot-levels.jpg" alt="The Levels page of the Leveldot screen with a level selected and the Open Level Scene button" width="1024" height="520" loading="lazy"></figure>

<div class="tree"><pre>
res://leveldot/levels/&lt;level&gt;.tscn
├─ World       <span>your level</span>
├─ Player      <span>an example: swap in yours</span>
├─ Sun
└─ Sky
</pre></div>

Press [[F5]] in Leveldot to play. Your own player needs its origin at its feet and the group `player`; put your scripts next to **World**.

From now on [[Ctrl+S]] updates the game.

<div class="note danger"><p><strong>Do not edit World in Godot.</strong> Do not turn on <strong>Editable Children</strong> on it or change anything inside it: changes saved there hide later changes from Leveldot. To change the level, edit it in Leveldot.</p></div>

## Projects

A project is a `.leveldot` folder with all your levels, materials and models. To open one ([[Ctrl+O]]), pick its `project.json` or drop the folder on the window. After a crash, Leveldot offers your unsaved work.
