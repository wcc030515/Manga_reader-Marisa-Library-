---
name: live-html-effect-generator
description: Generate single-file HTML/CSS/JS livestream visual effects for OBS/browser-source overlays. Use when an AI model needs to turn a streamer scenario, emotion, reference image, meme, emoji, text phrase, or atmosphere trigger into transparent-background animated HTML effects for moments such as victory, fail, awkward silence, anger, shock, healing, confusion, laughter, celebration, and similar live-show beats.
---

# Live HTML Effect Generator

Use this skill to create high-impact, OBS-ready HTML animation effects for livestream atmosphere triggers. The output should be a self-contained `.html` file using HTML/CSS/JS and optional inline SVG. The effect must read instantly on stream, preserve the underlying video with a transparent background, and express the requested emotional beat through motion, typography, symbols, and timing.

## Core Contract

- Produce a single runnable HTML file unless the user asks for analysis only.
- Set `html` and `body` to `background-color: transparent !important;` and avoid opaque scene backgrounds.
- Default design canvas: `720x720`. Make the layout responsive for `1280x720`, `720x1280`, and `960x720` using `vmin`, `vmax`, `vw`, `vh`, percentages, `clamp()`, or container-relative units.
- Keep the effect centered by default unless the user specifies position. Do not let important elements be harshly clipped.
- Use transparent overlay composition suitable for OBS/browser sources. Avoid large solid panels that hide the stream.
- Always make the effect dynamic. Build a complete animation lifecycle: entrance -> emphasis/loop -> exit or graceful continuation.
- Prefer pure HTML/CSS/JS and inline SVG. Use emoji when it improves readability or emotional force.
- Avoid dense particle systems by default. Use sparse particles only when the concept requires them, such as rain, petals, fireworks, confetti, or danmaku.

## Input Analysis

Before generating code, extract these fields from the user request:

- `usage_scene`: the live moment, such as game victory, fail, clutch, awkward silence, rage, confusion, thanks, or joke.
- `emotion`: the atmosphere to express, such as celebration, shock, embarrassment, anger, warmth, sadness, pride, nervousness, or laughter.
- `main_element`: the primary readable symbol, text, emoji, or visual object.
- `size_position`: requested page size, placement, duration, motion path, and safe area. If omitted, use a centered 720x720 adaptive layout.
- `reference_image_intent`: if images are provided, infer core shape language, color, material, mood, and composition; recreate the theme instead of copying mechanically.

Be loyal to the user's theme and emotion. Creative changes are allowed only when they strengthen the requested atmosphere.

## Creative Routes

Choose one main route, or combine two when it improves the effect.

### 1. Pure Text

Use when the phrase itself carries the moment: `HAHAHA!`, `OMG!`, `GG`, `WIN!`, `What?`, `SO MAD!`.

Emphasize the text with typography, outline, shadow, color, scale, skew, wobble, bounce, jitter, shimmer, or impact timing. Keep the text readable in less than one second.

### 2. Text Sticker

Use when text is the anchor but needs visual attitude. Add a small number of emotional helper elements around the text.

Examples:
- Sweat drop near `AWKWARD` or `压力山大`.
- Open mouth or sound shape beside `HAHAHA`.
- Frost, shake lines, or icy highlights around `瑟瑟发抖`.
- Spiky bubble around `OMG`.
- Vein marks around `SO MAD!`.

The helper elements should clarify the tone, not compete with the text.

### 3. Iconic Associated Symbol

Use when a familiar visual symbol expresses the atmosphere faster than words.

Examples:
- Anger: popped veins, red pulse, sharp vibration.
- Awkwardness: crow flying across, ellipsis, sweat, gloomy vertical lines.
- Tension: speed lines, warning marks, accelerating streaks.
- Sadness: broken heart, rain cloud, falling motion, grey-blue tone.
- Confusion: question marks, loading dots, misaligned motion.
- Warmth: sun, hearts, sparkles, soft breathing.

Only use symbols with intuitive or common associations for the target audience.

### 4. Emoji

Use emoji as either the main element or emotional amplifier.

Examples:
- Single large `😂` for laugh-out-loud.
- Repeated `😂🤣` as danmaku for stronger comedy.
- `🏆🎉🔥🚀` as sparse upward bursts for victory.
- `❓🤔` for confusion.
- `💔😭` for sadness.

Avoid meaningless emoji piles. Emoji should follow the scene logic and improve immediate recognition.

## Learned Template Patterns

Use these patterns from existing livestream HTML effect examples:

- Celebration/victory effects use direct success text, trophies, fireworks, cannons, flags, stars, upward bursts, pop-in scale, breathing text, shimmer, and energetic diagonal motion. They make highlights feel like a reward screen.
- Sad/fail effects use broken hearts, rain, falling elements, gloomy overlays, drooping motion, cracks, split pieces, grey-blue tones, and slower heavy timing. They turn failure into performable self-mockery or pathos.
- Awkward/speechless effects use sweat drops, vertical gloom lines, jitter, crow fly-bys, ellipsis trails, and small unstable movement. They create a comic pause after mistakes or cold moments.
- Proud/funny effects use laugh text, open-mouth shapes, rolling danmaku, repeated crowd-like phrases, and bouncing letters. They simulate audience reaction and make the room feel louder.
- Shock effects use exclamation marks, `OMG`, spiky speech bubbles, spring pop-in, impact scale, and high-frequency jitter. They mark sudden reversals and unbelievable moments.
- Anger/rage effects use red palettes, vein symbols, pulse, vibration, and sharp rhythm. They make "breaking down" feel like anime-style performance rather than real hostility.
- Warm/healing effects use stars, sun, hearts, soft neon, slow rotation, gentle float, and breathing. They make thanks, tenderness, and wholesome beats feel softer.
- Confusion effects use `What?`, question marks, loading indicators, staggered dots, and drifting question danmaku. They communicate brain-freeze or "what just happened?".

The common design language is: one instantly readable symbol, sticker-like composition, transparent stream-safe space, expressive motion, and a short joke-like timing arc.

## Animation Direction

Map emotion to motion:

- Celebration: pop, burst, rise, sparkle, wave, fast diagonal launch.
- Sadness: fall, split, crack, fade, droop, rain.
- Awkwardness: tiny jitter, sweat flow, delayed ellipsis, lateral fly-through.
- Shock: spring scale, snap rotation, impact flash, trembling marks.
- Anger: red pulse, rapid vibration, expansion-contraction.
- Healing: slow float, soft glow, gentle rotation, heartbeat.
- Confusion: staggered loading, offset bobbing, question bounce, uneven drift.
- Comedy/pride: rhythmic bounce, rolling text, exaggerated mouth or laughter marks.

Avoid motion that contradicts the emotion. For example, do not use calm floating for rage or heavy falling for victory unless the user asks for irony.

## Visual Quality Rules

- Build recognizable shapes, not rough geometry. Use CSS pseudo-elements, layered divs, SVG paths, gradients, text strokes, and shadows when helpful.
- Use strong contrast around text: `text-shadow`, `-webkit-text-stroke`, layered duplicate text, or sticker outlines.
- Keep palettes emotion-specific but not muddy. Red/orange for anger, yellow/gold for victory, blue/grey for sadness, pink/warm yellow for healing, cyan/white for cold or nervousness.
- Use stable dimensions for icon/text groups so animation does not cause layout shift.
- Prefer `transform` and `opacity` animations for performance.
- Respect reduced clutter. If using multiple repeated elements, stagger them intentionally and keep density low unless the user asks for full-screen danmaku/rain.

## Avoid Decorative Clutter

Apply this guidance when an effect has a clear primary subject and supporting elements. If the effect has only one subject, or uses multiple equal-weight elements such as danmaku text, rain, or confetti, this guidance does not apply.

- Choose one primary subject first. The viewer should read this subject before text or decoration.
- Supporting elements must directly express the emotion or make the subject/text easier to read. If an element cannot explain its emotional purpose in one sentence, remove it.
- Do not add rings, rays, orbit lines, panels, random geometry, glow sticks, or particles without clear emotional meaning.
- Supporting elements must not cover, press over, or compete with the primary subject.
- For icon, emoji, or object-led effects, animate the primary subject in first, then introduce text and small accents.
- Prefer fewer meaningful elements over richer but ambiguous visuals.

## Small Elements And Readability

- Treat small elements as emotion-supporting information, not filler decoration. This includes question marks, ellipses, exclamation marks, sweat drops, stars, tiny emoji, labels, rain drops, speed marks, and mini danmaku.
- When repeating small elements, avoid mechanical duplication. Vary at least two or three properties among size, position, rotation, animation delay, opacity, and motion amplitude. The variation should match the emotion: uneven question marks for confusion, delayed ellipses for awkwardness, sparse slow sparkles for healing, and sharp offset marks for shock.
- Keep small-element density low by default. Unless the user explicitly asks for rain, confetti, or danmaku, use a few intentional elements rather than a particle field.
- Any small element that carries meaning must be instantly readable on unpredictable livestream backgrounds. Use high contrast, `-webkit-text-stroke`, `text-shadow`, `filter: drop-shadow`, or a light translucent backing when needed.
- Do not let punctuation, labels, or tiny icons exist only as weak color marks. If a small label, ellipsis, question mark, sweat drop, sparkle, or emoji requires careful looking, enlarge it, thicken its outline, move it away from competing elements, or simplify the composition.
- For small labels near a main subject, preserve the subject first. If a label or badge competes with the main element, reduce its opacity, move it to an outer edge, shrink its backing, or strengthen its outline instead of adding a larger opaque panel.

## Concrete Object Rendering

- Do not freehand complex concrete objects or animals from simple CSS geometry unless the user explicitly wants an abstract icon. Dogs, cats, birds, sheep, hands, props, vehicles, food, and other recognizable objects need asset-backed rendering.
- Use this priority order for concrete objects:
  1. User-provided reference image or template.
  2. Vetted open-source SVG/icon/emoji asset embedded inline in the HTML.
  3. Generated transparent bitmap/WebP/PNG embedded as a data URI when SVG assets are unavailable or the object needs richer illustration.
  4. Hand-authored SVG only when the shape is simple or after a clear visual reference is available.
- For animal/object requests, search for a recognizable silhouette or emoji-style asset first. Animate the asset with CSS transforms, masks, clipping, wing/tail/ear layers, opacity, or motion paths instead of inventing the full anatomy.
- If using third-party open-source assets, preserve license requirements in comments when needed and avoid relying on remote runtime loading in the final HTML. Prefer inline SVG or embedded data URI for OBS reliability.
- For high-recognition objects, verify visually before delivery. If the object is not immediately identifiable in a screenshot, revise the asset choice rather than adding more decorative effects.
- If no suitable asset/reference is available, ask the user for a reference image or state that the result should be treated as symbolic rather than realistic.

## Occlusion And Layering

- Protect the main readable element first. Text, symbols, or emoji that carry the core emotion must not be covered by helper labels, badges, stickers, emoji, speed lines, glow shapes, or motion trails.
- Treat decorative and secondary elements as supporting layers. They may overlap the main element only when the overlap is small, low-contrast, or transparent enough that readability is not reduced.
- If a helper element blocks the subject, first try one of these repairs: lower its opacity, reduce its fill strength, use a translucent background, weaken shadow/stroke, move it farther outside the subject, scale it down, or place it behind the subject.
- For text stickers, avoid placing secondary captions across the center of the primary word. Prefer below, above, corner-attached, or partially outside the sticker boundary.
- When using badges or capsules over a word, make them semi-transparent and visually lighter than the main word. They should read as annotation, not a second foreground object.
- Keep z-index hierarchy simple: background accents -> motion streaks/glow -> main symbol/text -> small highlights. Only put helper elements above the main subject when they are tiny or translucent.
- In OBS-style overlays, assume the underlying livestream is important. Do not solve overlap by adding larger opaque plates; reduce visual weight instead.

## Output Requirements

When delivering a generated effect:

- Provide the complete HTML code or create the `.html` file in the workspace when asked to implement.
- Include comments only for non-obvious animation blocks.
- Ensure the file can run directly in a browser source.
- If the task involves implementation, verify obvious syntax and layout risks when feasible.
- Briefly state the effect concept, duration/loop behavior, and where the file is located.
