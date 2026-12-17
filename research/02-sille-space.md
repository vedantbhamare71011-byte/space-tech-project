# SILLE (Sille.Space) — reference site notes

**URL:** https://www.sille.space/en/
**Researched:** 15 Dec 2026 (home, About/Why SILLE, SILLE Badge, How it works, both FAQs, Case studies, Press, Partners)
**Note:** Notes are paraphrased for reference. Don't copy their wording into our site.

---

## 1. One-line summary
A space-based **infrastructure deformation monitoring** service from Estonia (built by Datel AS). It uses free ESA **Sentinel-1 radar (InSAR)** data to measure ground and structure movement at millimetre scale, worldwide and back to 2015. Results come through a web map app, sold as a pay-per-use subscription. It's positioned as an **early warning system** ("Saving Lives by Satellite").

## 2. Positioning and messaging
- **Hero:** Space-based infrastructure monitoring, millimetre-scale, "from 2016". Disaster early warning through satellite radar ground-motion detection.
- **Metaphor:** "Like weather forecasting", but for the ground and structures.
- **Benefits stressed:** worldwide coverage; works 24/7 in any weather and through clouds; a new inspection at least every 12 days; no need to stop traffic or set up tripods; accuracy comparable to geodetic survey; historical analysis for quality assurance of repairs; helps prioritise maintenance budgets.
- **Lifecycle:** useful in the planning, construction and operation stages.
- **Tone:** Engineering and safety-led, technical, with an extensive FAQ.

## 3. Technology and specs (the most useful data on this site)

| Spec | Value |
|---|---|
| Data source | ESA Copernicus **Sentinel-1** C-band SAR (via ESTHub, Estonia's national satellite data centre) |
| Method | Persistent-scatterer style **InSAR** time series (phase analysis over stacked images) |
| Detection threshold | Deformations larger than **1 mm** |
| Accuracy | **6–10 mm** for a single image pair; **1–2 mm** after about a year with 20+ acquisitions |
| Revisit | At least every **12 days** worldwide; **as short as 3 days** in parts of Europe and Canada; under 1 day in the Arctic |
| History | Analysis possible from **January 2015** onwards |
| Pixel / point footprint | **5 m × 20 m**; position (X/Y) accuracy 5–20 m |
| Max point density | 1 point per 100 m² (2 with ascending plus descending orbits) |
| Height precision | about 5–10 m standard deviation (used to tell roofs and bridge decks from ground) |
| Minimum area | Theoretical 100 m²; reliable from about **1,000 m²**; no maximum (SAR scenes cover up to about 10,000 km²) |
| Minimum images | 20+ images for the initial trend analysis |
| New structures | Must be about 6 months past construction (3 months in some cases) |
| Reference | Needs stable reference structures within 10 km |
| Quality metric | Coherence 0–1 (above 0.7 is stable for man-made structures); every analysis is checked by experts |
| Output | Line-of-sight (LOS) displacement projected to the ground, velocity (mm/yr), quality measures; downloadable point data |

**Good targets:** buildings, railways, bridges, dams, docks and piers, bare rock and soil, slopes (landslides, rockfall). Rough, angular surfaces (concrete, metal, rock).
**Poor targets:** wood, forests, water, fields, smooth pavement, constantly moving objects, active construction sites, objects under 100 m². Corner reflectors can be installed to fill gaps.
**Limits they state honestly:** can't catch sudden events (earthquakes, collisions); north–south motion isn't guaranteed; objects hidden by mountains, tall buildings or forest can't be seen.

**Comparisons they publish:** SAR vs LiDAR (all-weather and cheaper, against LiDAR's higher resolution but need for flights and clear weather); SAR vs GPS (area-wide with no ground receivers but relative movement, against GPS's absolute, 24/7 single-point readings).

## 4. App (client platform)
- Web map app: **Map · Orders · Account · Help/manual**; free demo map plus a "Request a demo account" form.
- Colour-coded points: **red** for subsidence (negative), **green** for stable, **blue** for uplift. Thresholds can be adjusted (for example, ±20 mm shown as green).
- Tools: draw/area-average (such as one section of a bridge), time-series graphs per point, single-pair vs trendline analysis, deformation vs velocity views, data download.
- Users can't add their own data layers yet.

## 5. Use cases and industries
Dams · construction sites · power plants (including nuclear, with Tecnatom) · city-wide monitoring for local governments · tunnelling impact · mining impact · railways and transport · bridges · oil and gas reservoirs · landfills · landslide and earthquake zones · illegal construction and illegal mining detection.

**Case studies:**
1. Underground coal mining: Bytom and Chełm Śląski, Poland
2. Oil reservoir deformation: Tengiz field, Kazakhstan
3. Land subsidence (city and port): Mexico City
4. Tunnelling: Saint Petersburg
5. Tailings dam failure (2018): Cadia mine, Newcrest, Australia. Pitched as "could have been detected earlier".
6. Levelling benchmarks: City of Tallinn. 13 of 116 benchmarks needed re-levelling and 6 unstable areas were found; the city saved hundreds of thousands of euros.
7. Bridge monitoring: Vienības Bridge, Daugavpils, Latvia (about 300 m long)
8. Unauthorised mining detection (uses high-res optical plus geospatial analysis)

## 6. Company and credibility
- Built and operated by **Datel AS** (Datel Group, Estonia). The service launched in **April 2018**.
- **Awards and certificates:** Estonian IT Association "Private Sector Act of the Year" (2018); Datel holds **ISO 27001** (2019).
- **Track record:** InSAR support for FEMA and the US Army Corps of Engineers (Hurricane Dorian, 2019); Zagreb earthquake building assessment (2020); ESA contracts (Illegal Construction Detector 2023, Earth Observation Baltic Platform 2024–25, radar elevation models 2025); helped TalTech student satellites; spin-off **ValueSpace** (2022, insurance market).
- **Events:** IAC 2024 and 2026, LEAP 2026 (Riyadh), ITS World Congress, World Nuclear Exhibition.
- **Partners:** European Space Agency (data), Tecnatom (nuclear and engineering, Spain), City of Tallinn (client and reference), Datel (software).
- **Contacts:** sales@sille.space, +372 6263 0000. Named contacts: Aimo Kõva (Business Development Manager) and Oliver Stimmer (Head of space domain).
- **SILLE Badge:** a badge customers can show on websites, sales materials or physically on a building to signal it's "monitored from space". It's a trust and marketing perk.

## 7. Site structure (sitemap)
- Home: hero, "What is SILLE?" video, partners, contacts, demo request form
- Solutions → About SILLE · Why choose SILLE? · SILLE Badge
- Technology → How does it work · FAQ (SILLE) · FAQ (Technology)
- Case Studies (analysis use cases)
- News → Press · Multimedia · Social
- Partners
- Contacts → Datel Group · Request a demo / free quote
- Log in → web app (Map, Orders, Account, Help)
- Footer: Terms, privacy and cookie policy; Facebook, Vimeo and YouTube

## 8. Takeaways for our site
- Their **spec table and honest FAQ** are the strongest content. Technical buyers trust stated limits.
- A **live demo map** is a strong CTA, stronger than a contact form alone.
- The "Badge" idea is clever: it turns customers into marketing.
- Weaknesses to avoid: a thin homepage that relies on video, cut-off teaser text, a dated look, and some broken or placeholder links.
