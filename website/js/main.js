/* NADIR site interactions. No external libraries. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IMG = "img/";

  /* ---------- Preloader (Orbis "Acquiring signal") ---------- */
  (function preloader() {
    const pl = $("#preloader"), bar = $("#plBar"), pct = $("#plPct");
    let p = 0, loaded = false;
    window.addEventListener("load", () => (loaded = true));
    setTimeout(() => (loaded = true), 2600); // never block on slow media
    const step = () => {
      p = Math.min(loaded ? 100 : 90, p + (loaded ? 4 : 1.6));
      bar.style.transform = `scaleX(${p / 100})`;
      pct.textContent = String(Math.round(p)).padStart(3, "0") + "%";
      if (p >= 100) {
        setTimeout(() => { pl.classList.add("done"); document.body.classList.remove("loading"); revealHero(); }, 200);
        return;
      }
      requestAnimationFrame(step);
    };
    if (reduce) { p = 99; }
    requestAnimationFrame(step);
  })();

  /* ---------- Split headings into words (Astro Lab blur word reveal) ---------- */
  $$("[data-split]").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="w" style="transition-delay:${(i * 0.04).toFixed(2)}s">${w}</span>`).join(" ");
  });
  function revealHero() {
    $$(".hero .split-words, .hero .fade-up").forEach((el, i) => setTimeout(() => el.classList.add("in"), 120 + i * 140));
  }

  /* ---------- Reveal on view (Orbis fade-up 30px) ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("fade-up")) : [];
      const idx = Math.max(0, sibs.indexOf(el));
      el.style.transitionDelay = (Math.min(idx, 6) * 0.08).toFixed(2) + "s";
      el.classList.add("in");
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  $$(".fade-up, .split-words, .step").forEach((el) => { if (!el.closest(".hero")) io.observe(el); });

  /* ---------- Lazy, in-view-only video playback ---------- */
  const vio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        if (!reduce) v.play().catch(() => {});
      } else v.pause();
    });
  }, { rootMargin: "200px" });
  $$("video.lazy-video").forEach((v) => vio.observe(v));

  /* ---------- Custom cursor (Orbis Cursor) ---------- */
  const cursorEl = $("#cursor");
  if (cursorEl && window.matchMedia("(hover: hover)").matches) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
    (function loop() { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; cursorEl.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => cursorEl.classList.toggle("hover", !!e.target.closest("a, button, .qtab, .sat-row, .compare")));
  } else if (cursorEl) cursorEl.remove();

  /* ---------- Nav: hide on scroll down, burger ---------- */
  const nav = $("#nav");
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    if (!nav.classList.contains("open")) nav.classList.toggle("hide", y > lastY && y > 200);
    lastY = y;
  }, { passive: true });
  $("#burger").addEventListener("click", () => nav.classList.toggle("open"));
  $$(".nav ul a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

  /* ---------- T-minus (Orbis TMinus, loop mode 94 min) ---------- */
  const tm = $("#tminus");
  const LOOP = 94 * 60;
  const start = Date.now();
  const offset = 37 * 60 + 12;
  setInterval(() => {
    let s = LOOP - ((Math.floor((Date.now() - start) / 1000) + offset) % LOOP);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    tm.textContent = `T-${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }, 250);

  /* ---------- Count-up numbers ---------- */
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || "";
      const t0 = performance.now(), dur = reduce ? 1 : 1400;
      (function tick(now) {
        const k = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
        el.textContent = v + suf;
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => cio.observe(el));

  /* ---------- FAQ accordion ---------- */
  $$(".qa button").forEach((b) => b.addEventListener("click", () => {
    const qa = b.parentElement, open = qa.classList.contains("open");
    $$(".qa.open").forEach((o) => o.classList.remove("open"));
    if (!open) qa.classList.add("open");
  }));

  /* ---------- Contact form (front-end only for now) ---------- */
  $("#contactForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.classList.add("done"); });

  /* =========================================================
     Quantia glass dashboard — Solutions
     ========================================================= */
  const ICONS = {
    defo: '<path d="M2 18l5-6 4 3 5-8 6 9"/><path d="M2 22h20"/>',
    leak: '<path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12z"/>',
    veg: '<path d="M12 22V10"/><path d="M12 10c0-5 4-8 8-8 0 5-3 8-8 8z"/><path d="M12 14C12 9 8 6 4 6c0 5 3 8 8 8z"/>',
    water: '<path d="M2 8c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/><path d="M2 14c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/><path d="M2 20c3 0 3-2 6-2s3 2 6 2 3-2 6-2"/>',
    flood: '<path d="M3 11l9-7 9 7"/><path d="M5 10v5"/><path d="M19 10v5"/><path d="M2 18c3 0 3-2 5-2s3 2 5 2 3-2 5-2 3 2 5 2"/>',
    obj: '<rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M9 3v18"/>',
  };
  const SOL = [
    { k: "defo", name: "Ground movement", title: "Ground & infrastructure deformation", sensor: "Radar · InSAR", bg: "city.jpg",
      desc: "Millimetre-scale settlement and heave on dams, rail, bridges and buildings, tracked pass after pass.",
      specs: [["Measures", "Vertical & lateral movement"], ["Output", "Point map · time series"], ["Works", "Day, night, cloud"]],
      alert: "Embankment section 14 sinking faster than its 12-month trend.", pill: "WATCH",
      legend: [["#e5484d", "Sinking"], ["#47d16c", "Stable"], ["#3e63dd", "Rising"]], chart: "Movement · mm", val: "−4.2 mm/yr", trend: -1, map: "points" },
    { k: "leak", name: "Leaks & emissions", title: "Leak & emissions detection", sensor: "Optical · hyperspectral", bg: "night-clouds.jpg",
      desc: "Methane plumes and liquid hydrocarbon spills picked out by their spectral fingerprint along pipelines and well pads.",
      specs: [["Measures", "Gas & liquid signatures"], ["Output", "Plume outline · rate"], ["Routing", "Work-order ready"]],
      alert: "Possible methane plume 300 m east of compressor station B.", pill: "ALERT",
      legend: [["#f2b544", "Plume"], ["#e5484d", "Spill"], ["rgba(255,255,255,.6)", "Asset"]], chart: "Detections · per month", val: "3 open", trend: 1, map: "plume" },
    { k: "veg", name: "Vegetation", title: "Vegetation & encroachment", sensor: "Optical · multispectral", bg: "capsule-fields.jpg",
      desc: "Tree lines growing into power corridors and rights-of-way, ranked by distance to the asset.",
      specs: [["Measures", "Canopy height & health"], ["Output", "Risk-ranked spans"], ["Cadence", "Seasonal or monthly"]],
      alert: "Span 2-118: canopy within 3 m of conductor.", pill: "RISK",
      legend: [["#47d16c", "Clear"], ["#f2b544", "Close"], ["#e5484d", "Contact risk"]], chart: "Spans at risk", val: "17", trend: 1, map: "corridor" },
    { k: "water", name: "Water quality", title: "Water quality monitoring", sensor: "Optical · multispectral", bg: "capsule-earth.jpg",
      desc: "Algae blooms, sediment and discolouration across reservoirs, rivers and coastal intakes.",
      specs: [["Measures", "Chlorophyll · turbidity"], ["Output", "Concentration maps"], ["Use", "Intake & treatment"]],
      alert: "Chlorophyll rising near the north intake for 3 passes.", pill: "WATCH",
      legend: [["#3e63dd", "Clear"], ["#47d16c", "Algae"], ["#f2b544", "Sediment"]], chart: "Chlorophyll index", val: "+18%", trend: 1, map: "water" },
    { k: "flood", name: "Flood & damage", title: "Flood & disaster damage", sensor: "Radar · SAR", bg: "earth-day.jpg",
      desc: "Flood extent and damaged structures mapped through storm cloud, within hours of the satellite pass.",
      specs: [["Measures", "Water extent · damage"], ["Output", "Extent polygons"], ["Speed", "Hours after a pass"]],
      alert: "Flood extent grew 2.4 km² since the previous pass.", pill: "ALERT",
      legend: [["#7cc7ff", "Flooded"], ["#e5484d", "Damaged"], ["rgba(255,255,255,.6)", "Roads"]], chart: "Flooded area · km²", val: "12.6", trend: 1, map: "flood" },
    { k: "obj", name: "Object detection", title: "Object detection", sensor: "Radar + optical", bg: "port.jpg",
      desc: "Ships, aircraft and vehicles counted automatically, so activity at a site becomes a number you can trend.",
      specs: [["Detects", "Ships · aircraft · vehicles"], ["Output", "Counts · boxes · tracks"], ["Works", "Day, night, cloud"]],
      alert: "Vessels at berth up 22% on the 30-day average.", pill: "INFO",
      legend: [["#7cc7ff", "Vessel"], ["#f2b544", "Vehicle"], ["#47d16c", "Aircraft"]], chart: "Objects · per pass", val: "146", trend: 1, map: "boxes" },
  ];

  const tabs = $("#dashTabs"), dash = $("#dash"), canvas = $("#dashCanvas"), ctx = canvas.getContext("2d");
  tabs.innerHTML = SOL.map((s, i) => `
    <button class="qtab" data-i="${i}">
      <span class="chip"><svg viewBox="0 0 24 24">${ICONS[s.k]}</svg></span>
      <span class="t"><b>${s.name}</b><span>${s.desc}</span></span>
      <span class="prog"></span>
    </button>`).join("");
  let cur = 0, timer = null, paused = false, seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  function chartPath(trend) {
    seed = 7 + cur * 13;
    const pts = [];
    let v = 35;
    for (let i = 0; i <= 24; i++) { v += (rnd() - 0.5) * 8 + trend * 1.2; v = Math.max(8, Math.min(62, v)); pts.push([i * 12.5, 70 - v]); }
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("");
    $("#dashLine").setAttribute("d", d);
    $("#dashArea").setAttribute("d", d + "L300 70L0 70Z");
  }

  let mapT = 0;
  function drawMap() {
    const s = SOL[cur];
    const dpr = Math.min(devicePixelRatio || 1, 2), r = canvas.getBoundingClientRect();
    const W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
    if (!W || !H) return;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    ctx.clearRect(0, 0, W, H);
    seed = 11 + cur * 101;
    const pulse = 0.5 + 0.5 * Math.sin(mapT * 2.4);
    ctx.lineWidth = dpr;
    // subtle grid
    ctx.strokeStyle = "rgba(255,255,255,.06)";
    for (let x = 0; x < W; x += 40 * dpr) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 40 * dpr) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    const L = s.legend.map((l) => l[0]);
    if (s.map === "points") {
      for (let i = 0; i < 260; i++) {
        const x = rnd() * W, y = rnd() * H;
        const d = Math.hypot(x - W * 0.62, y - H * 0.48) / (W * 0.35);
        const c = d < 0.35 ? L[0] : rnd() > 0.85 ? L[2] : L[1];
        ctx.globalAlpha = d < 0.35 ? 0.6 + 0.4 * pulse : 0.75;
        ctx.fillStyle = c; ctx.fillRect(x - 2 * dpr, y - 2 * dpr, 4 * dpr, 4 * dpr);
      }
    } else if (s.map === "plume") {
      ctx.globalAlpha = 0.9; ctx.strokeStyle = L[2]; ctx.lineWidth = 2 * dpr; ctx.setLineDash([6 * dpr, 6 * dpr]);
      ctx.beginPath(); ctx.moveTo(0, H * 0.7); ctx.bezierCurveTo(W * 0.3, H * 0.55, W * 0.6, H * 0.8, W, H * 0.35); ctx.stroke(); ctx.setLineDash([]);
      const px = W * 0.55, py = H * 0.66;
      for (let k = 0; k < 6; k++) {
        const g = ctx.createRadialGradient(px + k * 26 * dpr, py - k * 14 * dpr, 0, px + k * 26 * dpr, py - k * 14 * dpr, (40 + k * 18) * dpr);
        g.addColorStop(0, "rgba(242,181,68,.55)"); g.addColorStop(1, "rgba(242,181,68,0)");
        ctx.globalAlpha = 0.5 + 0.5 * pulse; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      ctx.globalAlpha = 1; ctx.strokeStyle = "#fff"; ctx.lineWidth = dpr; ctx.strokeRect(px - 10 * dpr, py - 10 * dpr, 20 * dpr, 20 * dpr);
      ctx.fillStyle = L[1]; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.ellipse(W * 0.22, H * 0.66, 18 * dpr, 9 * dpr, 0.3, 0, 7); ctx.fill();
    } else if (s.map === "corridor") {
      const segs = 14;
      for (let i = 0; i < segs; i++) {
        const x1 = (i / segs) * W, x2 = ((i + 1) / segs) * W;
        const y1 = H * 0.25 + (i / segs) * H * 0.5, y2 = H * 0.25 + ((i + 1) / segs) * H * 0.5;
        const risk = rnd(); const c = risk > 0.82 ? L[2] : risk > 0.6 ? L[1] : L[0];
        ctx.globalAlpha = c === L[2] ? 0.6 + 0.4 * pulse : 0.9; ctx.strokeStyle = c; ctx.lineWidth = 4 * dpr;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.globalAlpha = 1; ctx.fillRect(x1 - 3 * dpr, y1 - 3 * dpr, 6 * dpr, 6 * dpr);
      }
    } else if (s.map === "water") {
      ctx.globalAlpha = 0.35; ctx.fillStyle = L[0];
      ctx.beginPath(); ctx.moveTo(W * 0.1, H * 0.3); ctx.bezierCurveTo(W * 0.4, H * 0.05, W * 0.9, H * 0.2, W * 0.85, H * 0.6); ctx.bezierCurveTo(W * 0.8, H * 0.95, W * 0.3, H * 0.9, W * 0.15, H * 0.7); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 9; i++) {
        const x = W * (0.3 + rnd() * 0.45), y = H * (0.2 + rnd() * 0.45);
        const g = ctx.createRadialGradient(x, y, 0, x, y, (30 + rnd() * 40) * dpr);
        const c = i < 6 ? "71,209,108" : "242,181,68";
        g.addColorStop(0, `rgba(${c},.7)`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.globalAlpha = 0.55 + 0.45 * pulse; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
    } else if (s.map === "flood") {
      ctx.strokeStyle = L[2]; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.5 * dpr;
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, rnd() * H); ctx.lineTo(W, rnd() * H); ctx.stroke(); }
      ctx.globalAlpha = 0.45 + 0.15 * pulse; ctx.fillStyle = L[0];
      ctx.beginPath(); ctx.moveTo(0, H * 0.55);
      for (let x = 0; x <= W; x += 20 * dpr) ctx.lineTo(x, H * 0.5 + Math.sin(x / (60 * dpr)) * 30 * dpr + rnd() * 20 * dpr);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 14; i++) { ctx.globalAlpha = 0.9; ctx.fillStyle = L[1]; ctx.fillRect(rnd() * W, H * 0.45 + rnd() * H * 0.4, 6 * dpr, 6 * dpr); }
    } else if (s.map === "boxes") {
      for (let i = 0; i < 26; i++) {
        const x = rnd() * (W - 40 * dpr), y = rnd() * (H - 30 * dpr), w = (14 + rnd() * 24) * dpr, h = (8 + rnd() * 10) * dpr;
        const c = L[Math.floor(rnd() * 3)];
        ctx.globalAlpha = 0.95; ctx.strokeStyle = c; ctx.lineWidth = 1.2 * dpr; ctx.strokeRect(x, y, w, h);
        if (i % 5 === 0) { ctx.fillStyle = c; ctx.font = `500 ${9 * dpr}px 'JetBrains Mono', monospace`; ctx.fillText((0.8 + rnd() * 0.19).toFixed(2), x, y - 3 * dpr); }
      }
      // scan line
      const sy = (mapT * 60 * dpr) % H;
      ctx.globalAlpha = 0.6; ctx.strokeStyle = "rgba(124,199,255,.8)"; ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(W, sy); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function setSol(i) {
    cur = i;
    const s = SOL[i];
    $$(".qtab", tabs).forEach((t, j) => {
      t.classList.toggle("active", j === i);
      const p = $(".prog", t); p.style.animation = "none"; void p.offsetWidth; p.style.animation = "";
    });
    const bg = $("#dashBg");
    bg.classList.add("fade");
    setTimeout(() => { bg.style.backgroundImage = `url('${IMG}${s.bg}')`; bg.classList.remove("fade"); }, 260);
    $("#dashCrumb").textContent = s.name;
    $("#dashSensor").textContent = "Sensor · " + s.sensor;
    $("#dashTitle").textContent = s.title;
    $("#dashDesc").textContent = s.desc;
    $("#dashSpecs").innerHTML = s.specs.map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join("");
    $("#dashAlert").textContent = s.alert;
    $("#dashPill").textContent = s.pill;
    $("#dashLegend").innerHTML = s.legend.map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join("");
    $("#dashMapLabel").textContent = "AOI · sample site";
    $("#dashChartLabel").textContent = s.chart;
    $("#dashChartVal").textContent = s.val;
    chartPath(s.trend);
    restart();
  }
  function restart() { clearTimeout(timer); if (!paused && !reduce) timer = setTimeout(() => setSol((cur + 1) % SOL.length), 7000); }
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".qtab"); if (b) setSol(+b.dataset.i); });
  dash.addEventListener("mouseenter", () => { paused = true; dash.classList.add("paused"); clearTimeout(timer); });
  dash.addEventListener("mouseleave", () => { paused = false; dash.classList.remove("paused"); restart(); });
  (function mapLoop(now) { mapT = now / 1000; drawMap(); requestAnimationFrame(mapLoop); })(0);
  setInterval(() => { const d = new Date(); $("#dashUpd").textContent = `Updated ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")} UTC`; }, 1000);
  setSol(0);

  /* =========================================================
     Live constellation list + globe
     ========================================================= */
  const list = $("#satList");
  const globe = window.NadirGlobe && window.NadirGlobe.init($("#globe"), {
    onTick: (sats, sim) => {
      if (!list.children.length) return;
      sats.forEach((s, i) => {
        if (!s._ll) return;
        const row = list.children[i];
        row.querySelector(".lat").textContent = `${Math.abs(s._ll.lat).toFixed(2)}°${s._ll.lat >= 0 ? "N" : "S"}`;
        row.querySelector(".lon").textContent = `${Math.abs(s._ll.lon).toFixed(2)}°${s._ll.lon >= 0 ? "E" : "W"}`;
      });
    },
  });
  if (globe) {
    list.innerHTML = globe.sats.map((s, i) => `
      <div class="sat-row" data-i="${i}">
        <span class="nm">${s.name}</span>
        <span class="st ${s.status === "Operational" ? "ok" : "cm"}">${s.status.toUpperCase()}</span>
        <div class="meta"><span>LAT <b class="lat">--</b></span><span>LON <b class="lon">--</b></span><span>ALT <b>${s.altitude} km</b></span></div>
        <div class="meta"><span>${s.band.toUpperCase()}</span><span>V <b>${globe.speedKms(s).toFixed(2)} km/s</b></span><span>NEXT <b class="nx">T-${String(5 + i * 7).padStart(2, "0")}:00</b></span></div>
      </div>`).join("");
    list.addEventListener("click", (e) => {
      const r = e.target.closest(".sat-row"); if (!r) return;
      const sel = globe.select(+r.dataset.i);
      $$(".sat-row", list).forEach((x, j) => x.classList.toggle("sel", j === sel));
    });
    // next-contact countdowns
    const nx = globe.sats.map((_, i) => 300 + i * 420);
    setInterval(() => {
      $$(".nx", list).forEach((el, i) => {
        nx[i] = nx[i] <= 0 ? 600 + i * 120 : nx[i] - 1;
        el.textContent = `T-${String(Math.floor(nx[i] / 60)).padStart(2, "0")}:${String(nx[i] % 60).padStart(2, "0")}`;
      });
      const d = new Date();
      $("#utc").textContent = d.toISOString().slice(11, 19);
    }, 1000);
  }

  /* =========================================================
     Before / after compare (Orbis ResolutionCompare)
     ========================================================= */
  const cmp = $("#compare"), top = $("#cmpTop"), handle = $("#cmpHandle");
  let dragging = false;
  const setPos = (clientX) => {
    const r = cmp.getBoundingClientRect();
    const p = Math.max(0.02, Math.min(0.98, (clientX - r.left) / r.width));
    top.style.clipPath = `inset(0 0 0 ${p * 100}%)`;
    handle.style.left = p * 100 + "%";
  };
  cmp.addEventListener("pointerdown", (e) => { dragging = true; cmp.setPointerCapture(e.pointerId); setPos(e.clientX); });
  cmp.addEventListener("pointermove", (e) => { if (dragging) setPos(e.clientX); });
  cmp.addEventListener("pointerup", () => (dragging = false));
  // gentle intro sweep so people notice it is interactive
  const cmpIO = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || reduce) return;
    cmpIO.disconnect();
    const r = cmp.getBoundingClientRect(), t0 = performance.now();
    (function sweep(now) {
      if (dragging) return;
      const k = Math.min(1, (now - t0) / 1600);
      setPos(r.left + r.width * (0.5 + 0.22 * Math.sin(k * Math.PI * 2)));
      if (k < 1) requestAnimationFrame(sweep);
    })(t0);
  }, { threshold: 0.5 });
  cmpIO.observe(cmp);

  /* =========================================================
     InSAR deformation map (sample data) with hover read-out
     ========================================================= */
  const dc = $("#defoCanvas"), dctx = dc.getContext("2d"), tip = $("#defoTip"), tipV = $("#defoTipV");
  let pts = [];
  function colorFor(v) {
    const stops = [[-10, [229, 72, 77]], [-5, [242, 181, 68]], [0, [71, 209, 108]], [5, [124, 199, 255]], [10, [62, 99, 221]]];
    for (let i = 0; i < stops.length - 1; i++) {
      const [a, ca] = stops[i], [b, cb] = stops[i + 1];
      if (v <= b) { const t = (v - a) / (b - a); return `rgb(${ca.map((c, j) => Math.round(c + (cb[j] - c) * Math.max(0, t))).join(",")})`; }
    }
    return "rgb(62,99,221)";
  }
  function buildDefo() {
    const dpr = Math.min(devicePixelRatio || 1, 2), r = dc.getBoundingClientRect();
    dc.width = Math.round(r.width * dpr); dc.height = Math.round(r.height * dpr);
    seed = 4242; pts = [];
    const W = r.width, H = r.height;
    const bowl = { x: W * 0.62, y: H * 0.42, r: Math.min(W, H) * 0.22 };
    const lift = { x: W * 0.2, y: H * 0.7, r: Math.min(W, H) * 0.12 };
    for (let i = 0; i < 900; i++) {
      const x = rnd() * W, y = 52 + rnd() * (H - 112);
      const db = Math.hypot(x - bowl.x, y - bowl.y) / bowl.r, dl = Math.hypot(x - lift.x, y - lift.y) / lift.r;
      let v = (rnd() - 0.5) * 1.6;
      if (db < 1) v -= 9.5 * (1 - db * db);
      if (dl < 1) v += 6 * (1 - dl * dl);
      pts.push({ x, y, v: Math.max(-10, Math.min(10, v)), c: 0.55 + rnd() * 0.44 });
    }
    paintDefo(-1);
  }
  function paintDefo(hi) {
    const dpr = dc.width / (dc.getBoundingClientRect().width || 1);
    dctx.clearRect(0, 0, dc.width, dc.height);
    pts.forEach((p, i) => {
      dctx.globalAlpha = hi >= 0 && i !== hi ? 0.75 : 0.95;
      dctx.fillStyle = colorFor(p.v);
      const s = (i === hi ? 9 : 4) * dpr;
      dctx.fillRect(p.x * dpr - s / 2, p.y * dpr - s / 2, s, s);
      if (i === hi) { dctx.globalAlpha = 1; dctx.strokeStyle = "#fff"; dctx.lineWidth = dpr; dctx.strokeRect(p.x * dpr - s, p.y * dpr - s, s * 2, s * 2); }
    });
    dctx.globalAlpha = 1;
  }
  dc.addEventListener("pointermove", (e) => {
    const r = dc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = -1, bd = 18 * 18;
    pts.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = i; } });
    if (best < 0) { tip.classList.remove("on"); paintDefo(-1); return; }
    const p = pts[best];
    tipV.textContent = `${p.v > 0 ? "+" : ""}${p.v.toFixed(1)} mm/yr · coherence ${p.c.toFixed(2)}`;
    let tx = p.x, flip = tx > r.width - 240;
    tip.style.left = (flip ? tx - 250 : tx) + "px"; tip.style.top = p.y + "px";
    tip.classList.add("on"); paintDefo(best);
  });
  dc.addEventListener("pointerleave", () => { tip.classList.remove("on"); paintDefo(-1); });
  buildDefo();
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(buildDefo, 150); });
})();
