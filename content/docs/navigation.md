# Navigation

What is where on the screen, how to move around the level and how to find a command.
{: .lead }

## The screen

<figure class="annotated"><div class="annotated-img"><img src="../img/ui-window.jpg" alt="The Leveldot Editor window with its areas numbered" width="1920" height="1030" loading="lazy"><span class="pin" style="left:56%;top:4.9%">1</span><span class="pin" style="left:49.5%;top:9.7%">2</span><span class="pin" style="left:6.5%;top:73%">3</span><span class="pin" style="left:62.5%;top:68%">4</span><span class="pin" style="left:90.4%;top:40.8%">5</span><span class="pin" style="left:95.5%;top:55.7%">6</span><span class="pin" style="left:67.7%;top:98.4%">7</span></div></figure>

<ol class="legend">
<li><strong>Menu and toolbar:</strong> modes, Move / Rotate / Scale, Play, Export.</li>
<li><strong>Blockout bar:</strong> the shapes you draw.</li>
<li><strong>Tools</strong> [[F6]]: selection modes and the tools for what is selected.</li>
<li><strong>3D view:</strong> where you build.</li>
<li><strong>Outliner:</strong> every object of the level.</li>
<li><strong>Details:</strong> the selected object's properties.</li>
<li><strong>Status bar:</strong> what you can do now. Read it when a step does not work.</li>
</ol>

Hide or show the side panels: Tools [[F6]], Outliner and Details [[F7 / Alt+O]]. Too small or too large: **Window → UI Scale** (75 % to 200 %; any step from 50 % in **Custom…**). For big levels, **View → Half Resolution** keeps the 3D view fast.

### Outliner and Details

- **Outliner:** drag rows onto any object or group to make them its children: they follow their parent. Drag onto **World** to take them out. [[F2]] renames.
- **Collections** are folders: **+** in the Outliner's title row makes one, drag rows onto it, folders nest. In Godot each collection is a node with its objects under it.
- **Details:** drag a number sideways to change it. [[Shift]] drags finer, [[Ctrl]] snaps, [[Esc]] puts it back.
- Right-click a number: **Reset**, **Copy**, **Paste**.

## Camera

| Do | How |
|---|---|
| Look around | Hold [[Right mouse]] and move |
| Fly | Hold [[Right mouse]] and press [[W]] [[A]] [[S]] [[D]]; [[Q]] and [[E]] go down and up |
| Pan | Drag with [[Middle mouse]] |
| Zoom | [[Wheel]] |
| Orbit | [[Alt+Left drag]] |
| Frame the selection | [[F]] |
| Four views | [[Alt+Q / Ctrl+Alt+Q]] |

## Find anything

| Do | How |
|---|---|
| Run any command by name | [[Ctrl+K / F3]] |
| See and change every key | **Help → Keyboard Shortcuts…** |
| Open these docs from the editor | [[F1]] (**Help → Open Docs**) |

## Levels in a project

A project holds many levels. Switch with the level picker on top of the Outliner, or [[Ctrl+PageUp]] and [[Ctrl+PageDown]].
