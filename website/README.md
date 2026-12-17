# NADIR, space-tech website (first build)

A static site: open `index.html` in a browser. No build step and no libraries.

## Files
- Private preview link: https://claude.ai/artifact/87KWfw5UsBHNE3NJzrFUvv
- `index.html`: the home page, with all sections
- `css/styles.css`: the design system and responsive rules for desktop, tablet (1199px and below) and phone (809px and below)
- `js/main.js`: interactions (preloader, reveals, dashboard, live list, compare slider, deformation map, FAQ, forms)
- `js/globe.js`: the orbit globe, a vanilla port of Orbis Space's OrbitGlobe
- `js/landmask.js`: a 1° land mask for the globe, generated from Natural Earth 110m

## What comes from which template
| Template | Used for |
|---|---|
| Orbis Space | Overall layout and style: black base, Barlow Semi Condensed and JetBrains Mono type, square buttons, full-bleed video panels with copy at bottom left, hairline grids, preloader, custom cursor, T-minus clock, live constellation panel and globe, before/after compare |
| Astro Lab | Earth hero image, glass stats bar with corner brackets, blur-in word reveal on headings, CTA background image, research-list style for "Notes from orbit" |
| Quantia | Transparent glass dashboard for Solutions: toggle cards that switch a large panel, blue-to-purple gradient chips, progress bar, warm radial glow |
| 78-OPz | Numbered mono kickers ("01 / …"), cards that flip dark to white on hover, dot-pattern backgrounds, ticker with edge fades, echoed outline wordmark, pricing cards with the middle highlighted, FAQ accordion, contact form, giant footer wordmark |

## Placeholders to replace
- The brand name "NADIR" (find and replace it)
- The plan names and contents, the stats row, the satellite names and the article titles
- The forms aren't connected to a backend yet
- Images are local copies of the template images in `img/`. The Orbis video panels currently show still frames, because the hosted preview can't play the template videos.
