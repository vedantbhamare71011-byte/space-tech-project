# Suggested sitemap and content outline for our space-tech site

Built from the three reference sites (see files 01–03). It's a starting structure for the UI/UX phase. All copy needs to be written in our own words. The reference companies' claims and stats are **theirs**, so don't reuse them as ours.

Working assumption: we're a satellite **data + analytics** brand ("from orbit to action"). Adjust once the offering is confirmed.

---

## 1. Sitemap

```
Home
├── Platform / How it works
│   ├── Technology (SAR · InSAR · Multispectral explained)
│   ├── Data products (modes, resolutions, product levels)
│   └── Platform (Archive · Tasking · API · Dashboard & alerts)
├── Solutions (by capability)
│   ├── Ground & infrastructure deformation (InSAR)
│   ├── Leak & emissions detection (methane, liquids)
│   ├── Vegetation & encroachment monitoring
│   ├── Water quality monitoring
│   ├── Flood & disaster damage assessment
│   └── Object detection (ships, aircraft, vehicles)
├── Industries
│   ├── Oil & Gas / Pipelines
│   ├── Utilities (electric & gas)
│   ├── Water & Wastewater
│   ├── Mining
│   ├── Construction & Civil Infrastructure (bridges, rail, tunnels, dams, ports)
│   ├── Cities & Government
│   ├── Agriculture & Forestry
│   └── Defence, Maritime & Disaster response
├── Satellites / Constellation   (only if we have or showcase a space segment)
├── Resources
│   ├── Case studies
│   ├── Image gallery
│   ├── Insights / Blog
│   ├── FAQ (general + technical)
│   └── Downloads (product guide, spec sheets)
├── Company
│   ├── About (mission, story, timeline)
│   ├── Team
│   ├── Partners
│   ├── News / Press
│   └── Careers
├── Contact / Request a demo
└── Log in (app)
```

## 2. Homepage outline (section by section)
1. **Hero:** an outcome-led headline (for example, "See change on Earth before it becomes a crisis"), a one-line subhead on data plus AI, and two CTAs: **Request a demo** and **Explore data**. Visual: an orbit or satellite animation, or a SAR scene.
2. **Proof bar:** partner and customer logos (ESA, JAXA-type data partners, if real).
3. **The problem, in three points:** what is it, where is it, how big is it (borrowing Satelytics' framing, in our own wording).
4. **How it works, "From orbit to action":** four steps: Satellites capture, then Data is processed, then AI and experts analyse, then Alerts reach your team.
5. **Sensor advantage:** a split card. *Radar (SAR)* sees at night, in any weather and at mm-scale movement. *Optical / spectral* reads chemical fingerprints such as methane, algae and vegetation health.
6. **Solutions grid:** six capability cards (see the sitemap).
7. **Industries carousel:** 6–8 industry tiles with a single-line outcome each.
8. **Key numbers:** our own metrics (resolution, revisit, accuracy, archive depth, area monitored). Render them as static numbers so they don't break.
9. **Interactive demo teaser:** a deformation map with red, green and blue points, or a before/after slider.
10. **Case study highlight:** one featured story with a result metric.
11. **Experts in the loop:** "Scientists, not just software", the team angle.
12. **Testimonials.**
13. **Latest insights:** three posts.
14. **Final CTA:** "Let's solve your toughest monitoring challenge", plus a newsletter signup.
15. **Footer:** sitemap, contact, socials, legal.

## 3. Page templates

### Industry page (Satelytics model)
Hero (industry outcome), then the top 3–4 risks, then one block per use case (problem, how we detect it, benefit, visual or video), then a stats row, a relevant case study, FAQ, CTA.

### Solution / capability page
What it measures, then how it works (a diagram), then a specs table (accuracy, resolution, revisit, minimum area), then outputs (map, alerts, reports, files), then limitations (honest, SILLE-style), then industries using it, then a CTA.

### Data products page (Synspective model)
Portfolio cards (for example X-band high-res, L-band, optical), then imaging modes table (resolution, swath, scene size), then product levels and formats (CPHD, SLC, GRD, ORT, GeoTIFF/COG), then the platform (Archive, Tasking, API), then gallery and product guide CTAs.

### Technology explainer
What SAR is, then what InSAR is, then what multispectral is, then a comparison table (SAR vs optical vs LiDAR vs GPS), then "which sensor for which problem", then a glossary (coherence, LOS, revisit, NESZ, polarisation).

### Case study
Client or location, then the challenge, then the approach (data and method), then results (numbers), then visuals, then a quote, then related solutions.

## 4. Content checklist (what we need to collect or write)
- [ ] Brand name, tagline, mission statement
- [ ] Our offering scope (data / analytics / platform)
- [ ] Specs table (resolution, revisit, accuracy, archive start, coverage)
- [ ] 6 solution descriptions
- [ ] 6–8 industry pages (risks, use cases, outcomes)
- [ ] 3+ case studies with metrics
- [ ] Image gallery (SAR and optical scenes we're licensed to use)
- [ ] FAQ (general and technical), 15–25 questions
- [ ] Team, partners, timeline
- [ ] Testimonials and logos (real only)
- [ ] Legal: privacy, terms, data licence

## 5. Glossary (for site copy and tooltips)
- **SAR:** Synthetic Aperture Radar. An active microwave sensor that images day and night through cloud.
- **InSAR:** Interferometric SAR. Compares radar phase between passes to measure mm-scale movement.
- **X / C / L-band:** radar wavelengths (about 3 cm, 5.6 cm and 24 cm). Longer bands penetrate vegetation better; shorter bands give finer detail.
- **Revisit:** how often a satellite can image the same spot.
- **Swath:** the width of the imaged strip on the ground.
- **Stripmap / Spotlight / ScanSAR:** imaging modes that trade resolution against area.
- **SLC / GRD / ORT:** product levels: complex with phase, ground-range detected, and orthorectified.
- **Coherence:** a 0–1 stability measure for InSAR points.
- **LOS:** line-of-sight displacement, measured along the satellite's viewing direction.
- **Multispectral / hyperspectral:** optical imaging in many bands, including infrared, that detects chemical and biological signatures.
