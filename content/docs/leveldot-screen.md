# The Leveldot screen

The addon's own screen in Godot: **Leveldot**, at the top beside 2D, 3D and Script.
{: .lead }

<figure class="ui-strip"><img src="../img/qs-leveldot-tab.jpg" alt="Godot's top bar with the Leveldot screen next to 2D, 3D, Script, Game and Asset Store" width="530" height="44"></figure>

| Page | For |
|---|---|
| **Levels** | what arrived, refresh it, play it |
| **Settings** | how the addon works in this game |
| **Entities** (experimental) | your entity types: make, check and shape them |
| **Autoloads** (experimental) | which of your singletons the levels can reach |

## Levels

<figure class="screen"><img src="../img/godot-levels.jpg" alt="The Levels page: the list of levels on the left, the selected level's buttons, overview and level flow on the right" width="1024" height="520" loading="lazy"></figure>

1. Pick a level on the left. Its mark says whether it is up to date or failed.
2. **Create Game Scene…** makes a scene of your game for a level that has none; **Open Level Scene** opens it.
3. **Play Level** runs it.

| Button | What it does |
|---|---|
| **Refresh** / **Refresh All** | builds the level again from the last export |
| **Open Generated Scene** | shows the scene the addon wrote |
| **Open in Level Editor** | opens the level's project in Leveldot |

A level with Player Starts or Level Exits also shows **Level Flow**: where its exits lead and where it is entered from.

## Settings

- **Refresh automatically:** Godot rebuilds a level as soon as it is exported.
- **Entities folder:** where **New Entity…** writes your types.
- **Level editor program:** the Leveldot that **Open in Level Editor** starts.
- **Physics** and **Navigation:** collision layers, step slopes, pushing bodies, navigation mesh.

## Elsewhere in Godot

- A status button on the top toolbar shows the last refresh; click it to open that level.
- Select an entity in a level's scene: the Inspector has **Show in Leveldot** and **Open Entity Scene** (experimental).

<div class="note"><p><span class="tag-exp">Experimental</span> The Entities and Autoloads pages belong to entities and logic, which are still being developed.</p></div>

## Entities

<figure class="screen"><img src="../img/godot-entities.jpg" alt="The Entities page: the entity types on the left, the selected type's scene, script, properties and performs on the right" width="1024" height="618" loading="lazy"></figure>

- Left: every type of your game, with how many are placed.
- Right: what the level editor sees of the selected type: its **Properties**, what it **Performs** and **Announces**. A switch beside each keeps it out of the level.
- **Left Out** says what could not be read, and what to do.
- **New Entity…**, **Add Scene…** and **Restore Example Entities…** are at the top ([New entities](new-entities.html)).

## Autoloads

<figure class="screen"><img src="../img/godot-autoloads.jpg" alt="The Autoloads page: Leveldot can see GameState, with a switch for each thing it announces and performs" width="1024" height="662" loading="lazy"></figure>

1. Pick one of your game's autoloads.
2. Switch on **Leveldot can see it**.
3. Switch off the members the levels should not use.

Nothing is shown until you switch it on.
