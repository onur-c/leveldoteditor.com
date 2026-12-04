# Texturing and UV

Materials go straight onto faces in the 3D view, and their UVs are laid out there too.
{: .lead }

<figure class="screen"><img src="../img/shot-hotspot.jpg" alt="A blocky concrete level textured from a hotspot atlas, with the material and UV controls on the left" width="1600" height="850" loading="lazy"><figcaption>61 faces textured from one atlas in one step.</figcaption></figure>

## Materials

| Do | How |
|---|---|
| Open the Material Browser | [[Ctrl+M]] |
| Add materials: blank, from images, from texture sets, the blockout set | Material Browser → **Create** |
| Make a material from an image | [[Ctrl+Shift+I]], or drop the image on the window |
| Apply the active material | [[Shift+T]] |
| Pick a face's material | [[Shift+Right-click]] |

- **Blockout Set:** nine prototype materials, to judge scale before the real textures exist.
- **Texture Sets:** choose a folder; each colour image with its normal, roughness, metallic, emission or height maps becomes one material.

## Place textures on faces

| Do | How |
|---|---|
| Continue a texture across an edge (**Wrap**) | [[Alt+Right-click]] |
| Carry a texture along a strip, such as an arch or a pipe (**Flow**) | [[Ctrl+Alt+Right-click]] the next face; keep the button down to go on |
| Fit the texture to a face | [[Ctrl+Alt+Numpad 5]] |
| Align the texture to the grid | [[Ctrl+Alt+G]] |
| Copy and paste a face's UV | [[Ctrl+Alt+C]], [[Ctrl+Alt+V]] |
| Reset the UV | [[Ctrl+Alt+F]] |
| Show a UV checker to judge stretching | [[Alt+Shift+U]] |

- **UV pad** (Tools panel → **Surface**): drag inside to shift, drag a corner or scroll to resize, drag the ring to turn. **Lock** keeps the pixel ratio.
- **Treat Faces as One** fits the whole selection together.
- **UV Editor** (Texture menu): opens with each face's current placement, for corner-by-corner work.

## Hotspot atlases

One picture holds many pieces: walls, trims, panels. Leveldot picks a rectangle that suits the size of each face.

| Do | How |
|---|---|
| Draw the rectangles of a texture | Texture → **Hotspot Rectangles…** |
| Texture the selection from the atlas | [[Shift+H]] |
| Give every face its own rectangle | [[Shift+F]] |

## Decals and vertex colours

- **Draw Decal:** drag a rectangle on a face; the active material becomes a stain, poster, sign or crack.
- **Vertex Colour** (Texture menu): paints colours that multiply the material, for tint and fake shade.

## Godot materials and shaders

- **Game Material:** a material can use a saved Godot material (`.tres`) from your game: Material Browser → Details. Godot puts it on the level as it is.
- **Cast Shadow** (Details → Rendering): On, Off (a ceiling that should not darken the room), Double-Sided or Shadows Only.

### Your own shader

A material can be drawn with a `.gdshader` from your linked Godot game.

1. Put the shader in your game, for example `res://shaders/water.gdshader`.
2. In the Material Browser ([[Ctrl+M]]), select a material (or make one: **Create → Blank Material**), then **Details → Shader → Choose…** and pick the file.
3. Each `uniform` gets a field: colour, slider, number, vector or texture. The 3D view shows the shader as you change them.
4. Save: Godot gets your shader with your values.

After you edit the shader file, press **Refresh** in the Material Browser. **Clear** goes back to the material's picture.

Example: water with waves and a moving noise texture.

```glsl
shader_type spatial;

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
}
```

<figure class="shader-demo"><img src="../img/shader-water.gif" alt="A box drawn with the water shader in the Leveldot 3D view" width="1160" height="870" loading="lazy"><figcaption>The water shader on a box, live in Leveldot.</figcaption></figure>

**Limitations right now:**

- Only `shader_type spatial` (3D surfaces).
- The shader file must be inside the linked game. A texture field takes an image from the game too.
- A shader that uses global uniforms, the screen or depth texture, or an `#include` Leveldot cannot find is not used: the material's picture shows instead, and Validation ([[F8]]) says why.
