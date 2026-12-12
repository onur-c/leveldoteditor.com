# Texturing and UV

<figure class="screen"><img src="../img/shot-hotspot.jpg" alt="A blocky concrete level textured from a hotspot atlas, with the material and UV controls on the left" width="1600" height="850" loading="lazy"><figcaption>61 faces textured from one atlas in one step.</figcaption></figure>

## Materials

| Do | How |
|---|---|
| Materials drawer | [[Ctrl+M]], or **Materials** in the status bar |
| New material from an image | [[Ctrl+Shift+I]], or drop the image |
| Apply the Active Material | [[Shift+T]], or drag a tile onto a face |
| Pick from a face | [[Shift+Right-click]] |
| Blockout materials | [[Alt+Shift+1]] to [[Alt+Shift+9]] |

- The **Active Material** sits at the bottom of the Tools panel; new shapes use it too.
- **Create** in Materials also adds texture sets (colour, normal, roughness…) and nine blockout materials.
- The button beside **×** pops Materials out into its own window, for a second monitor; **Dock** puts it back.
- **Edit Material…** opens the Material Editor: maps, shading, sampling and **Appearance Source**.

## UVs

**UV Mapping** in the Tools panel places the texture on the selected faces: **W / H** in metres, **X / Y** offset, **Rot**, Fit, Justify and Flip. Drag a number sideways to scrub it.

| Do | How |
|---|---|
| Move, size, turn the texture on the face | [[U]], then drag the gizmo |
| Wrap across an edge | [[Alt+Right-click]] |
| Flow along an arch or pipe | [[Ctrl+Alt+Right-click]] |
| Fit to face | [[Ctrl+Alt+Numpad 5]] |
| Align to grid | [[Ctrl+Alt+G]] |
| Copy, paste | [[Ctrl+Alt+C]], [[Ctrl+Alt+V]] |
| Reset | [[Ctrl+Alt+F]] |
| UV checker | [[Alt+Shift+U]] |

<figure class="clip"><video src="../img/uv-edit.mp4" poster="../img/uv-edit.jpg" width="1196" height="712" autoplay muted loop playsinline preload="metadata" aria-label="Sizing, turning and moving a texture on a floor face with the UV Edit gizmo in Leveldot"></video><figcaption>UV Edit in Viewport: corners size the texture, the ring turns it, the hand moves it.</figcaption></figure>

### Projection

- **Box:** each face along the axis nearest it; new shapes start this way, like a fresh brush in Hammer or TrenchBroom.
- **Planar:** each face flat along its own direction.
- **Axis:** every face along one axis, **X**, **Y** or **Z**: a sculpted hill keeps one texture with no seams; steep faces stretch.
- **World / Object:** the UV lock. With **Object** the texture moves with the object.
- **Texel:** the density, a power of two from 32 to 4096 px/m, or **Custom**.

A cone's side, a UV sphere and an arch's curve are wrapped round instead; **Box** gives them the projected look.

For finer work, open the **UV Editor** from the Texture menu. In an atlas, **Texture → Release Region** lets the texture move past its rectangle.

Lightmap UVs (UV2) are made for you on export: [Lightmaps](link-godot.html#lightmaps).

## Hotspot atlases

A trim sheet holds many pieces in one texture: panels, trims, frames. Mark the pieces once, and Leveldot picks the right one for each face.

<figure class="screen"><img src="../img/ui-hotspot-rects.jpg" alt="The Hotspot Rectangles window: a rusty metal trim sheet divided into numbered rectangles, with the list and the selected rectangle's settings on the right" width="1102" height="792" loading="lazy"><figcaption>36 pieces marked on one 2048 px sheet.</figcaption></figure>

### Mark the pieces

With the material active, open **Texture → Hotspots → Hotspot Rectangles…** (or **Rects…** in UV Mapping).

- Drag on the texture to draw a rectangle, or start from a **Grid Pattern**.
- **May turn 90° to fit:** switch off for pieces that must stay upright.
- **Repeats along its length:** for a strip across the whole texture; long faces repeat it.
- **Save as Preset…** keeps the layout for other sheets.

### Apply them

| Key | Result |
|---|---|
| [[Shift+H]] | Touching faces on one plane share one piece |
| [[Shift+F]] | Every face gets its own |

Leveldot picks by shape first, then by size at your texel density (px/m): a large face takes a large panel, a thin edge a trim. A slanted four-sided face gets the piece corner to corner. Press the key again to try another placement that fits as well.

<figure class="clip"><video src="../img/hotspot.mp4" poster="../img/hotspot.jpg" width="1828" height="896" autoplay muted loop playsinline preload="metadata" aria-label="Plain blockout faces textured from a concrete hotspot atlas in one key press in Leveldot"></video><figcaption>Selected blockout faces take their pieces from a concrete atlas in one key press.</figcaption></figure>

## Decals and vertex colours

**Draw Decal** stamps the active material onto a face. **Vertex Colour** (Details) paints tint and shade.

## Godot materials and shaders

In the Material Editor's **Appearance Source**:

- **Game Material** uses a `.tres` material of your game.
- **Game Shader → Choose…** uses a `.gdshader` of your game. Its uniforms become fields, previewed live. Press **Refresh** in Materials after editing the file.

Only `spatial` shaders. Ones that read the screen or depth, or use global uniforms, show up in the game but not in Leveldot.

## Your own shader

<figure class="shader-demo"><img src="../img/shader-water.gif" alt="A box drawn with the water shader in the Leveldot 3D view" width="1160" height="870" loading="lazy"><figcaption>The water shader on a box, live in Leveldot.</figcaption></figure>

<details><summary>The water shader's code</summary>
<pre><code>shader_type spatial;

uniform vec4 shallow_color : source_color = vec4(0.2, 0.7, 0.8, 1.0);
uniform vec4 deep_color : source_color = vec4(0.02, 0.15, 0.3, 1.0);
uniform float wave_speed : hint_range(0.0, 5.0) = 1.0;
uniform float wave_height : hint_range(0.0, 0.5) = 0.05;
uniform float roughness_value : hint_range(0.0, 1.0) = 0.1;
uniform sampler2D noise_tex;

void vertex() {
	float t = TIME * wave_speed;
	VERTEX.y += sin(VERTEX.x * 2.0 + t) * cos(VERTEX.z * 2.0 + t) * wave_height;
}

void fragment() {
	float n = texture(noise_tex, UV + TIME * 0.02 * wave_speed).r;
	ALBEDO = mix(deep_color.rgb, shallow_color.rgb, n);
	ROUGHNESS = roughness_value;
	METALLIC = 0.0;
}</code></pre>
</details>
