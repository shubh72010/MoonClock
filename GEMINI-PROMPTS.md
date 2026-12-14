# Gemini prompts — Moon Clock product photos

## How to use (30 seconds)

1. Open Gemini → attach the new real photo (the clock lit on the dark wall).
2. Paste **one** prompt below. Generate 2–3 times, keep the best.
3. Zoom in and check: numerals, hands, bezel (checklist at the bottom).
4. Drop the winner into `public/` with the filename in its table row — or
   tell me "use the generated hero one" and I'll wire it in.

> ⚠️ The site's hero still shows the **old** design (Roman numerals, gold
> markers). Prompts 1 and 3 fix that. The prompt text locks the **new**
> design so Gemini doesn't drift back to Roman numerals.

## Master lock — append this to every prompt

```
Keep the EXACT same product as the attached reference photo, do not redesign it:
a round wall clock with a thick matte black bezel, Arabic numerals 1–12
engraved in light silver-grey on the black bezel itself (12 top, 3 right,
6 bottom, 9 left), a bright warm-white glowing inner face with a crumpled,
faceted moon-surface texture, matte black spade-shaped hour and minute
hands, one thin straight second hand, small round centre pin, and a soft
halo of light spilling onto the wall. NOT Roman numerals, NOT gold markers.
No text, no logo, no watermark, no extra hands, no people unless asked.
Photorealistic, sharp focus, true-to-life colours.
```

## 1. Hero cutout → replaces `public/clock.png` (the floating hero clock)

```
Isolate the exact clock from the reference photo on a pure solid black
background, perfectly front-on and straight (no tilt, no perspective),
centred and filling 90% of a square 1:1 frame. Remove the wall, ceiling,
curtain, curtain rod and the hanging cable completely. Keep the glowing
crumpled moon face, the Arabic numerals on the black bezel and the black
hands exactly as in the photo. Clean studio product photography.

+ [paste the Master lock]
```

Note: Gemini gives you a black square, not transparency. Drop the file in
`public/` and say "remove the background" — that's a 1-minute local step
before it can replace `clock.png` in the hero.

## 2. Clean daylight product shot → Details section / shop listing

```
Show the exact clock from the reference photo hanging front-on on a clean
warm-white wall in soft daylight, straight-on camera at clock height, the
clock large in frame (70% of a 4:3 frame), gentle shadow under the bezel,
cable hidden behind the clock. Remove all furniture and clutter. Bright,
calm, e-commerce product photo, the clock's glow subtle in daylight.

+ [paste the Master lock]
```

## 3. Moody living room, night → replaces `public/Moonlit Modern Living Room.png`

```
Cinematic wide night shot of a calm modern living room (16:9): dark
grey-green wall, low sofa and warm floor lamp silhouetted at the bottom of
frame, a small bookshelf and plant at the edges, and the exact glowing
Moon Clock from the reference photo centred on the wall as the hero of the
room, casting a soft warm halo. Shallow, quiet, expensive mood — the clock
is the light source. No people.

+ [paste the Master lock]
```

## 4. Bedroom at night (9:16, for Reels/Stories)

```
Vertical 9:16 night photo over a made bed with plain linen bedding: the
exact glowing Moon Clock from the reference photo hangs on the dark wall
above the headboard, warm light pooling softly, everything else dim and
calm. Shot from the foot of the bed, clock in the upper third, lots of
negative space. Cosy, sleepy, premium. No people, no faces.

+ [paste the Master lock]
```

## 5. Macro detail close-up → "How it works" / Details

```
Extreme close-up crop of the reference clock: one corner of the glowing
crumpled moon-textured face fills the frame, showing the faceted foil-like
texture, the silver engraved "12" and "11" on the matte black bezel, and
the black spade hands crossing the glow. Shallow depth of field, warm
light catching every facet, abstract and luxurious. Square 1:1.

+ [paste the Master lock]
```

## 6. Hand-assembly shot → economics story (jobs / hand-assembled)

```
Overhead workbench photo (4:3): a pair of hands carefully assembling the
exact Moon Clock from the reference photo — fitting the glowing moon face
into the black bezel — with a small screwdriver, screws in a tray and a
plain cardboard pack box beside it. Warm workshop light, shallow depth of
field, honest craft documentary style. Hands only, no faces, no logos on
tools or box.

+ [paste the Master lock]
```

## 7. Flat-lay unboxing → "In the package" section

```
Top-down flat lay on a plain sage-green background (4:3): the exact Moon
Clock from the reference photo in the centre, neatly arranged around it
one AA battery, a small wall-mount hook/screw kit, and an open plain kraft
box. Soft even daylight, gentle shadows, minimal e-commerce composition,
nothing else in frame, no text on the box.

+ [paste the Master lock]
```

## Where each generated image goes

| Prompt          | Save as                                                   | Used in                                     |
| --------------- | --------------------------------------------------------- | ------------------------------------------- |
| 1 Hero cutout   | `public/clock-hero.png` → bg-removed → `public/clock.png` | Hero + pinned story product                 |
| 2 Daylight shot | `public/clock-day.jpg`                                    | Details section                            |
| 3 Living room   | `public/living-room-night.jpg`                            | Details + "Target market" card              |
| 4 Bedroom 9:16  | `public/clock-bedroom.jpg`                                | Social / story cover                        |
| 5 Macro detail  | `public/clock-detail.jpg`                                 | "How it works" / Details                    |
| 6 Assembly      | `public/clock-making.jpg`                                 | Value / employment section                  |
| 7 Flat-lay      | `public/clock-package.jpg`                                | "In the package" section                    |

## QC checklist before using any generated image

- [ ] Numerals are **Arabic 1–12 on the black bezel** — if Gemini switches
      to Roman numerals or garbles a number, regenerate and add:
      `Arabic numerals 1 to 12 engraved on the black bezel, exactly as the
      reference photo, do not invent or change any number.`
- [ ] Exactly **3 hands** (hour, minute, second), black, spade-shaped.
- [ ] Face is **glowing crumpled moon texture**, warm-white — not flat,
      not a photo of the real moon, not a starry sky.
- [ ] No stray text, logo, watermark, curtain, rod or dangling cable
      (unless the prompt asked for the real room).
- [ ] Bezel is matte black and round — not gold, wood, or white.

## Done (2026-12-14)

All 7 prompts were generated in Gemini, QC-passed (Arabic numerals + 3
spade hands in every shot), sparkle-healed, compressed, and wired into
the site: hero cutout → `clock.png`, daylight → Details, living room →
Target market card, bedroom → mobile story, macro → How it works,
assembly → Employment card, flat-lay → In the package.

To use your real phone photo instead of a generated shot later, downsize
and drop it in as e.g. `public/clock-real.jpg`, then point the slot at it
in `src/app/page.tsx`. Crop framing is controlled per-slot with
`object-[center_XX%]` (lower % = subject higher in frame).
