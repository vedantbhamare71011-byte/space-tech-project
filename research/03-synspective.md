# Synspective — reference site notes

**URL:** https://www.synspective.com/data/ (plus the linked data, satellite, solutions and company pages)
**Researched:** 15 Dec 2026 (homepage, SAR Data overview, StriX Data, ALOS-4 Data, Data Platform, StriX satellite, StriX constellation, Solutions, Land Displacement Monitoring, Company)
**Note:** Notes are paraphrased for reference. Don't copy their wording into our site.

---

## 1. One-line summary
A Japanese space company (Tokyo Stock Exchange Growth listed) that **builds and operates its own small X-band SAR satellites (StriX)**, sells the **SAR data** (archive, tasking, API), resells **JAXA ALOS-4 L-band** data, and offers **analytics solutions** on top (land displacement, floods, disaster damage, offshore wind, forests, object detection). It covers the full stack: satellites, data, platform and insights.

## 2. Positioning and messaging
- **Home hero:** "Unveil the changing world, boost your decision-making". SAR data for environmental monitoring, for governments and companies, and as a data source for analytics firms.
- **Data page story:** an "Our Data Portfolio" of high-frequency X-band (StriX) plus deep-penetrating L-band (ALOS-4), giving a complete view of change on Earth.
- **SAR education blocks:** works at night and in any weather, through rain, smoke and cloud; can watch ports around the clock, assess floods within hours, and flag landslide risk, all from about 500 km up. "Raw SAR doesn't look like a photo, so the value is in the analysis."
- **Tone:** Corporate, global, engineering-confident. Clean, image-led sections.

## 3. Data products

### 3a. StriX (own constellation, X-band)
- **Band:** X-band, 9.65 GHz; **VV** polarisation; looks left and right; off-nadir 15–45°.
- **Orbit:** about 500 km or higher, sun-synchronous and inclined orbits (a multi-orbit design to see from several directions). Daily revisit is possible now and will increase as the fleet grows.

| Mode | Ground-range res. | Azimuth res. | Swath × length | NESZ |
|---|---|---|---|---|
| Stripmap | 3.6 m (slant 1.8 m) | 2.6 m | 10–30 km (nominal 20) × 50–70 km | −21.7 dB |
| Sliding Spotlight 1 | 0.9 m | 0.9 m | 10 × 10 km | −15.7 dB |
| Sliding Spotlight 2 | 0.46 m | 0.5 m | about 10 km | −15.4 dB |
| Staring Spotlight 1 | 0.9 m | 0.5 m | 10 × 3 km | −17.4 dB |
| Staring Spotlight 3 | 0.46 m | 0.5 m | 10 × 3 km | −17.1 dB |
| Staring Spotlight 2 / 4 | — | 0.25 m | — | — |
| Spotlight Enhanced (newest, 3-look multilook to cut speckle) | 0.46 m | 0.5 m | 10 × 3 km | −17.1 dB |

(Values are at 30° off-nadir. Coverage and resolution trade off against each other.)

- **Product levels and formats:**
  - **CPHD**: phase history before image formation, for teams that run their own processing (CPHD format)
  - **SLC**: amplitude plus phase, for InSAR and change detection (CEOS or SICD)
  - **GRD**: detected and projected to the ellipsoid, north-up (GeoTIFF + XML, COG)
  - **SR-GRD**: super-resolution GRD with reduced sidelobes (GeoTIFF + XML)
  - **ORT**: orthorectified with Copernicus DEM GLO-30 on a fixed UTM grid, available as sigma-naught or gamma-naught (terrain-corrected, good for time series)
  - Spotlight Enhanced comes as GRD only.

### 3b. ALOS-4 / PALSAR-3 (JAXA, L-band; Synspective is an official partner)
- Sun-synchronous, **628 km**, **14-day** revisit, about 24 cm wavelength (about 1.2 GHz).
- Modes: **Stripmap** at 3 / 6 / 10 m with a 100–200 km swath (incidence 30–44°); **ScanSAR** at 25 m with a **700 km** swath; **Spotlight** at 1 × 3 m with a 35 km swath.
- Strengths: penetrates forest canopy and keeps coherence in vegetation, which suits InSAR. Used for biomass, deforestation, mm-level land displacement, crustal deformation, subsidence and infrastructure stability.
- Product levels follow JAXA documentation. Ordering is through a contact request.

### 3c. Synspective Data Platform (limited rollout)
- **Archive service:** search by date and location, preview thumbnails and metadata, quick order and download.
- **Tasking service:** request new acquisitions, track status, download.
- **API service:** archive API, tasking API, download API.
- Pitch: using SAR without needing specialist knowledge. CTAs: Get User Guide, Contact.
- No public pricing anywhere. Gated assets: "Get Product Guide", Product License Terms.

## 4. The StriX satellite
- **100 kg class.** Stowed size 0.8 × 1.0 × 0.8 m; deployed 5.0 × 1.0 × 0.8 m.
- 5 m × 0.8 m deployable slot-array antenna (7 panels), 1 kW RF peak, chirp up to 600 MHz, PRF up to 7 kHz, with propulsion and a design life of about 5 years.
- Claimed to be about 1/10 the size and 1/20 the cost of a conventional SAR satellite, with a 5–6× wider swath per scan.
- Heritage: Japan's government ImPACT programme (2014/FY2015–2019) with the University of Tokyo, Tokyo Tech and JAXA.
- Name: after the Ural owl (*Strix uralensis*), for night vision and the wing-like antenna.
- **Constellation:** target of **30 satellites** by the late 2020s; mass-production facility; 10 Rocket Lab Electron launches contracted (2024). The seventh satellite returned first imagery in Dec 2025.

## 5. Solutions (analytics)
| Code | Solution | What it does |
|---|---|---|
| LDM | Land Displacement Monitoring | InSAR, mm-scale vertical displacement over wide areas for roads, tunnels, rail, construction, ports, airports, dikes, dams, oil, gas and mining. Cheaper and faster than surveys. |
| FDA | Flood Damage Assessment | Rapid flood extent and damage, in any weather, day or night |
| DDA | Disaster Damage Assessment | Change detection after disasters for rescue and recovery |
| OWW | Offshore Wind & Wave | Wave height and wind speed for offshore wind design and operations |
| FIM | Forest Inventory Management | Biomass, logging detection, carbon credit data |
| ODC | Object Detection & Classification | AI detection of ships and aircraft (launched May 2025) |

**Use-case areas on the data page:** infrastructure management · agriculture · environmental monitoring (illegal logging and fishing, carbon) · disaster management · defence and intelligence · maritime.

## 6. Company info
- **Founded:** Feb 2018 by **Dr. Motoyuki Arai** (Founder and CEO), Tokyo, Japan.
- **Subsidiaries:** Singapore (2018), Synspective Japan (2022), Synspective USA (2025). A "Global Growth Team" in Japan, Singapore and the US; staff from 25+ countries.
- **Funding:** ¥10.9B (2019), ¥11.9B (2022), ¥7B (2024), about ¥28.19B in total. **IPO Dec 2024** on the TSE Growth market.
- **Milestones:** LDM released 2020 · StriX-α Dec 2020 · StriX-β Feb 2022 · StriX-1 Sep 2022 · StriX-3 Mar 2024 · Rocket Lab deal Jun 2024 · sixth StriX Dec 2024 · ODC May 2025 · seventh satellite imagery Dec 2025.
- **Recent news:** distributed orbital compute with Ubotica and Phantom Space (Dec 2026); a SAR image blog series (mines, volcanoes, oil hubs).

## 7. Site structure (sitemap)
- Home
- Data → SAR Data overview · StriX Data · ALOS-4 Data · Data Platform
- Solutions → LDM · FDA · DDA · OWW · FIM · ODC
- Satellite → StriX · StriX Constellation · Launch Missions
- Gallery (SAR image gallery)
- News → press, info, use cases, blog (filterable categories)
- Company · IR · Recruit/Careers · Global Growth Team · Press kit · Documents
- Contact (plus a separate sales form host)
- Footer: privacy, security policy, terms, product licence terms; LinkedIn, YouTube and X; JP/EN switch

**Data page section order:** hero with Gallery and Product Guide buttons, "Our Data Portfolio" (two product cards), "SAR satellites for Earth observation" explainer, "Radar tells us more", "Beyond SAR data", six use-case image blocks, latest article, and a contact CTA.

## 8. Takeaways for our site
- The best model for a **data product page**: a portfolio overview, then mode/spec tables, then product levels and formats, then platform (archive, tasking, API), then gallery.
- Strong **SAR explainer** content for non-experts (night, cloud, "doesn't look like a photo").
- An image gallery of striking SAR scenes is great visual material for the UI phase.
- Weaknesses to avoid: specs are spread across many pages, there's no pricing, and the gated product guide adds friction.
