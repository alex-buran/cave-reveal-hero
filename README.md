# ALTITUDE · Cave Reveal Hero · Landing Page Concept

**▶ Live demo: https://alex-buran.github.io/cave-reveal-hero/**

A landing page concept for a Dolomites walking company, built around one
cinematic intro. The page opens inside a dark cave looking out at the Tre
Cime di Lavaredo. The camera then walks out through the opening, the
landscape settles into place and the title rises in. Below the hero, the
page is a case study of the piece itself: the concept, the two photo
layers, the motion timeline as a chart, and the skills behind it.

## What it does

- **Two real photographs, layered.** A cave photo sits in front of a
  mountain photo. The cave opening is cut out in the browser on a canvas,
  from an outline traced by hand on the source image, with a soft edge so
  no sky fringe shows.
- **Depth through counter movement.** The cave scales towards the camera
  while the landscape scales the other way, which reads as walking forward
  rather than zooming a flat picture.
- **One choreographed timeline.** Intro line, walk out, letter by letter
  title and interface fade are a single GSAP timeline with matched easing,
  plus a slow drift on the final frame so it never looks frozen.
- **Edge safe.** The landscape layer bleeds past the viewport, so no gap
  appears at any point of the zoom, on wide or tall screens.
- **Case study below the fold.** The back layer and the cut out front layer
  shown side by side, the four steps of the cut out, and a chart of the
  intro timeline drawn from the same timings the animation uses.
- **Details.** Film grain overlay, a replay control for the intro,
  responsive layout down to phone width, and reduced motion support.

## Files

- `index.html` · page structure
- `styles.css` · layout, type and motion styles
- `main.js` · cave cut out, intro timeline, timeline chart and scroll reveals
- `assets/img/` · the two photographs

## Tech

- Vanilla HTML / CSS / JavaScript, no build step
- GSAP 3 (from cdnjs) for the intro timeline
- Canvas 2D for the cave cut out
- IntersectionObserver for scroll reveals
- Google Fonts (Instrument Serif, Inter)

## Photo credits

- Tre Cime di Lavaredo: [Alessandro Drago](https://commons.wikimedia.org/wiki/File:Le_Tre_Cime_dopo_il_tramonto,_dal_Rifugio_Locatelli.jpg), CC BY-SA 4.0
- Cave at Badami: [Jmadhu](https://commons.wikimedia.org/wiki/File:N-KA-D115_N-KA-D116_Badami_Fort_Temple_Lake_View_From_Cave.jpg), CC BY-SA 4.0

Both photos are used under CC BY-SA 4.0. The cave photo is cropped,
color graded and cut out; adaptations of the photos are shared under the
same license.

## Design & build

Designed and built by **[Softburn.tech](https://softburn.tech)**.
