# Magic Gaming Accessories — Design System (Neon RGB Gaming Brand)

A bold, techy gaming-brand aesthetic on a DARK near-black background with vivid neon RGB accents. Energetic and high-contrast — built for a battlestation vibe.

## Palette
- Background (deep space-black): `#0B0B12` (`bg-night`), secondary `#121120` (`bg-night2`)
- Card / surfaces: `#15131F` (`bg-surface`), raised `#1C1930` (`bg-surface2`)
- Hairline borders: `#2A2740` (`border-line`), neon hairlines `border-teal/30`–`/40`
- Primary neon magenta/violet: `#B026FF` (`text-teal` / `bg-teal`), dark `#8A1FCC` (`tealdark`)
- Secondary electric cyan: `#22D3EE` (`coral`), dark `#06B6D4` (`coraldark`)
- Text: off-white `#F2F0FF` (`inkteal`), with `/70`, `/65`, `/55` opacity tiers for muted text
- NOTE: legacy token names (`teal`, `coral`, `mint`, `inkteal`) are remapped to the neon dark theme so existing components reuse them. `mint` = dark `#121120`.

## Typography
- Display / headings & wordmark: **Orbitron** (`font-display`), techy, often `uppercase`, weights 600–900
- Body: **Inter** (`font-body` / `font-sans`), weights 400–800
- Headings: bold/extrabold, no serif, no italics

## Shapes & components
- Rounded: cards `rounded-3xl` (hero/CTA `rounded-[2rem]`/`rounded-[2.5rem]`), images `rounded-2xl`, inputs `rounded-xl`
- Buttons: pill shaped (`rounded-full`); primary = cyan `bg-coral` with DARK text `text-[#0B0B12]` + `shadow-neoncyan`; secondary = `bg-surface2` with `border-teal/40` and inkteal text
- Badges: pill `rounded-full`, cyan fill with dark text ("Most Popular")
- Neon glow: `shadow-neon` (magenta) / `shadow-neoncyan` (cyan); ambient blurred radial glows (`bg-teal/20 blur-[120px]`) behind hero/CTA
- Cards on dark use `border border-line` (hover `border-teal/50`) for definition instead of soft drop shadows
- Variant pills on product page: magenta-filled when selected, surface outline otherwise
- Icons: lucide-react (Gamepad2 wordmark mark, Zap, Cpu, Trophy, Package), dark rounded icon tiles with `border-teal/30`

## Wordmark
"Magic" in inkteal + "Gaming" in neon magenta (`text-teal`), preceded by a cyan Gamepad2 icon with a glow, `font-display font-extrabold uppercase`.

## Imagery
Photorealistic product photography on a dark studio background with neon magenta/cyan rim lighting and RGB glow. Lifestyle shots feature a dark battlestation desk lit by RGB. No text/logos on product shots.
