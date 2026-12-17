/* Orbit globe — vanilla canvas port of the Orbis Space "OrbitGlobe" code component.
   Lit dotted Earth (1° land mask from Natural Earth 110m), graticule, city lights on the
   night side, satellites on real circular orbits painting imaging swaths, ground stations
   with pulses and dashed downlinks. Drag to rotate. Exposes window.NadirGlobe. */
(function () {
  const MU = 398600.4418, RE = 6371, WE = 7.2921159e-5, D2R = Math.PI / 180;

  const SATS = [
    { name: "SAR-1", band: "X-band", inclination: 97.5, altitude: 525, raan: 10, phase: 0, status: "Operational" },
    { name: "SAR-2", band: "X-band", inclination: 97.4, altitude: 510, raan: 40, phase: 120, status: "Operational" },
    { name: "SAR-3", band: "C-band", inclination: 97.4, altitude: 510, raan: 40, phase: 210, status: "Operational" },
    { name: "OPT-1", band: "Hyperspectral", inclination: 97.6, altitude: 560, raan: 100, phase: 60, status: "Commissioning" },
    { name: "OPT-2", band: "Multispectral", inclination: 97.5, altitude: 540, raan: 160, phase: 300, status: "Operational" },
  ];
  const STATIONS = [
    { name: "Svalbard", lat: 78.2, lon: 15.4 },
    { name: "Lisbon", lat: 38.7, lon: -9.1 },
    { name: "Alaska", lat: 64.8, lon: -147.7 },
    { name: "Punta Arenas", lat: -53.2, lon: -70.9 },
  ];
  const CITIES = [[40.7,-74],[34,-118.2],[41.9,-87.6],[29.8,-95.4],[19.4,-99.1],[-23.5,-46.6],[-34.6,-58.4],[4.7,-74.1],[51.5,-0.1],[48.9,2.3],[52.5,13.4],[40.4,-3.7],[41.9,12.5],[55.8,37.6],[41,29],[30,31.2],[24.7,46.7],[25.2,55.3],[28.6,77.2],[19.1,72.9],[12.97,77.6],[22.6,88.4],[13.8,100.5],[1.35,103.8],[-6.2,106.8],[14.6,121],[22.3,114.2],[31.2,121.5],[39.9,116.4],[37.6,127],[35.7,139.7],[-33.9,151.2],[-37.8,145],[6.5,3.4],[-26.2,28],[-1.3,36.8],[33.6,-7.6],[47.6,-122.3],[39.7,-105],[32.8,-96.8]];

  const C = {
    land: "#E9EDF1", ocean: "#13202C", glow: "#7CC7FF", accent: "#F2B544",
    station: "#7CC7FF", text: "#E9EDF1", mono: "'JetBrains Mono', ui-monospace, Menlo, monospace",
  };

  let LAND = null;
  function landDots() {
    if (LAND) return LAND;
    const tmp = [];
    let bin = "";
    try { bin = atob(window.NADIR_LANDMASK || ""); } catch (e) { bin = ""; }
    for (let i = 0; i < bin.length; i++) {
      const byte = bin.charCodeAt(i);
      if (!byte) continue;
      for (let b = 0; b < 8; b++) if (byte & (128 >> b)) {
        const idx = i * 8 + b;
        tmp.push(89.5 - Math.floor(idx / 360), -179.5 + (idx % 360));
      }
    }
    return (LAND = new Float32Array(tmp));
  }
  function ringLatLon(s, t, u) {
    const i = s.inclination * D2R, O = s.raan * D2R;
    const x = Math.cos(O) * Math.cos(u) - Math.sin(O) * Math.sin(u) * Math.cos(i);
    const y = Math.sin(O) * Math.cos(u) + Math.cos(O) * Math.sin(u) * Math.cos(i);
    const z = Math.sin(u) * Math.sin(i);
    let lon = Math.atan2(y, x) / D2R - (WE * t) / D2R;
    lon = ((((lon + 180) % 360) + 360) % 360) - 180;
    return { lat: Math.asin(Math.max(-1, Math.min(1, z))) / D2R, lon };
  }
  function satLatLon(s, t) {
    const a = RE + s.altitude;
    const n = Math.sqrt(MU / (a * a * a));
    return ringLatLon(s, t, s.phase * D2R + n * t);
  }
  function speedKms(s) { return Math.sqrt(MU / (RE + s.altitude)); }
  function dist(a1, o1, a2, o2) {
    const p1 = a1 * D2R, p2 = a2 * D2R, dl = (o2 - o1) * D2R;
    return Math.acos(Math.min(1, Math.max(-1, Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl)))) / D2R;
  }
  function hash(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }

  function init(canvas, opts) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    opts = opts || {};
    let sim = 1500, view = -12, clock = 0, tilt = 16, raf = 0, last = performance.now(), visible = true;
    let selected = -1, dragging = false, dragX = 0, dragY = 0, vel = 0;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    canvas.addEventListener("pointerdown", (e) => { dragging = true; dragX = e.clientX; dragY = e.clientY; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragX, dy = e.clientY - dragY;
      dragX = e.clientX; dragY = e.clientY;
      view -= dx * 0.35; vel = -dx * 0.35;
      tilt = Math.max(-40, Math.min(60, tilt + dy * 0.2));
    });
    const end = () => { dragging = false; };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.style.cursor = "grab";

    function draw(W, H, unit) {
      const cx = W / 2, cy = H / 2;
      const R = Math.max(10, Math.min(W * 0.4, H * 0.38));
      const l0 = view * D2R, p0 = tilt * D2R, sp0 = Math.sin(p0), cp0 = Math.cos(p0);
      const lx = -0.55, ly = 0.42, lz = 0.72;
      const proj = (lat, lon, k) => {
        const pp = lat * D2R, dl = lon * D2R - l0, cpp = Math.cos(pp);
        const x = cpp * Math.sin(dl);
        const y = cp0 * Math.sin(pp) - sp0 * cpp * Math.cos(dl);
        const z = sp0 * Math.sin(pp) + cp0 * cpp * Math.cos(dl);
        const hidden = z * k < 0 && Math.sqrt(x * x + y * y) * k < 1;
        return { x: cx + x * R * k, y: cy - y * R * k, z, nx: x, ny: y, hidden };
      };
      const A = (a) => { ctx.globalAlpha = Math.max(0, Math.min(1, a)); };
      const line = (pts, color, w, a, dash, off) => {
        if (pts.length < 4) return;
        A(a); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.setLineDash(dash || []); ctx.lineDashOffset = off || 0;
        ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
        for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
        ctx.stroke(); ctx.setLineDash([]);
      };
      const glow = (x, y, r, color, a) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
        A(a); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      };
      const rect = (x, y, w, h, color, a) => { A(a); ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };
      const disc = (x, y, r, color, a) => { A(a); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
      const ring = (x, y, r, color, w, a) => { A(a); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); };
      const text = (x, y, s, color, size) => { A(1); ctx.fillStyle = color; ctx.font = `500 ${size}px ${C.mono}`; ctx.fillText(s, x, y); };

      // stars
      for (let i = 0; i < 160; i++) {
        const x = hash(i + 1) * W, y = hash(i + 91) * H;
        if ((x - cx) ** 2 + (y - cy) ** 2 < R * R * 1.3) continue;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(clock * (0.6 + hash(i + 7) * 1.4) + i));
        const s = (hash(i + 33) > 0.9 ? 1.6 : 1) * unit;
        rect(x, y, s, s, "#E9EDF1", 0.12 + 0.4 * hash(i + 5) * tw);
      }
      // sphere
      const halo = ctx.createRadialGradient(cx, cy, R * 0.98, cx, cy, R * 1.18);
      halo.addColorStop(0, C.glow); halo.addColorStop(1, "rgba(0,0,0,0)");
      A(0.35); ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2); ctx.fill();
      const og = ctx.createRadialGradient(cx + lx * R * 0.45, cy - ly * R * 0.45, R * 0.05, cx, cy, R);
      og.addColorStop(0, C.ocean); og.addColorStop(1, "rgba(3,5,8,1)");
      A(1); ctx.fillStyle = og; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ring(cx, cy, R, C.glow, Math.max(1, R / 220), 0.55);
      // graticule
      for (let lat = -60; lat <= 60; lat += 30) {
        let seg = [];
        for (let lon = -180; lon <= 180; lon += 3) {
          const q = proj(lat, lon, 1);
          if (q.z < 0.02) { line(seg, C.land, 0.6 * unit, 0.06); seg = []; continue; }
          seg.push(q.x, q.y);
        }
        line(seg, C.land, 0.6 * unit, 0.06);
      }
      for (let lon = -180; lon < 180; lon += 30) {
        let seg = [];
        for (let lat = -88; lat <= 88; lat += 3) {
          const q = proj(lat, lon, 1);
          if (q.z < 0.02) { line(seg, C.land, 0.6 * unit, 0.06); seg = []; continue; }
          seg.push(q.x, q.y);
        }
        line(seg, C.land, 0.6 * unit, 0.06);
      }
      // land, lit by the sun
      const dots = landDots();
      const ds = Math.max(0.9 * unit, (R / 125) * 0.92);
      ctx.fillStyle = C.land;
      for (let k = 0; k < dots.length; k += 2) {
        const q = proj(dots[k], dots[k + 1], 1);
        if (q.z <= 0.03) continue;
        const lam = q.nx * lx + q.ny * ly + q.z * lz;
        const day = Math.min(1, Math.max(0, (lam + 0.12) / 0.42));
        ctx.globalAlpha = (0.1 + 0.85 * day) * (0.45 + 0.55 * q.z);
        const s = ds * (0.6 + 0.4 * q.z);
        ctx.fillRect(q.x - s / 2, q.y - s / 2, s, s);
      }
      // city lights on the night side
      CITIES.forEach(([la, lo], i) => {
        const q = proj(la, lo, 1);
        if (q.z <= 0.05) return;
        const lam = q.nx * lx + q.ny * ly + q.z * lz;
        const night = Math.min(1, Math.max(0, (0.1 - lam) / 0.35));
        if (night <= 0.02) return;
        const tw = 0.7 + 0.3 * Math.sin(clock * 2.2 + i * 1.7);
        glow(q.x, q.y, R * 0.035, C.accent, 0.55 * night * tw);
        disc(q.x, q.y, Math.max(0.8 * unit, R * 0.0045), "#FFE2A8", 0.9 * night);
      });
      // stations
      STATIONS.forEach((st, i) => {
        const q = proj(st.lat, st.lon, 1);
        if (q.z <= 0.02) return;
        const ph = (clock * 0.8 + i * 0.37) % 1;
        ring(q.x, q.y, (3 + ph * 14) * unit, C.station, unit, 0.6 * (1 - ph));
        disc(q.x, q.y, 2.6 * unit, C.station, 0.95);
        text(q.x + 7 * unit, q.y + 3.5 * unit, st.name.toUpperCase(), C.station, 9 * unit);
      });
      // satellites
      SATS.forEach((s, si) => {
        const isSel = selected === si, dim = selected >= 0 && !isSel ? 0.35 : 1;
        const k = 1 + Math.max(0.08, (s.altitude / RE) * 1.7);
        let front = [], back = [];
        for (let j = 0; j <= 140; j++) {
          const ll = ringLatLon(s, sim, (j / 140) * 2 * Math.PI);
          const q = proj(ll.lat, ll.lon, k);
          if (q.hidden) { if (front.length > 3) line(front, C.text, 0.8 * unit, (isSel ? 0.5 : 0.16) * dim); front = []; back.push(q.x, q.y); }
          else { if (back.length > 3) line(back, C.text, 0.8 * unit, 0.05 * dim); back = []; front.push(q.x, q.y); }
        }
        line(front, C.text, 0.8 * unit, (isSel ? 0.5 : 0.16) * dim);
        line(back, C.text, 0.8 * unit, 0.05 * dim);
        // swath
        const N = 70; let prev = null;
        for (let j = N; j >= 0; j--) {
          const ll = satLatLon(s, sim - j * 22);
          const q = proj(ll.lat, ll.lon, 1);
          const ok = q.z > 0.04;
          if (prev && prev.ok && ok) {
            const f = 1 - j / N;
            line([prev.x, prev.y, q.x, q.y], C.accent, R * 0.05 * (0.5 + 0.5 * q.z), 0.1 * f * dim);
            line([prev.x, prev.y, q.x, q.y], C.accent, 1.2 * unit, 0.55 * f * dim);
          }
          prev = { x: q.x, y: q.y, ok };
        }
        const ll = satLatLon(s, sim);
        const q = proj(ll.lat, ll.lon, k), g = proj(ll.lat, ll.lon, 1);
        s._ll = ll;
        if (!q.hidden) {
          if (g.z > 0.04) {
            const bg = ctx.createLinearGradient(q.x, q.y, g.x, g.y);
            bg.addColorStop(0, C.accent); bg.addColorStop(1, "rgba(0,0,0,0)");
            A(0.75 * dim); ctx.strokeStyle = bg; ctx.lineWidth = Math.max(1.2 * unit, R * 0.012);
            ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(g.x, g.y); ctx.stroke();
            glow(g.x, g.y, R * 0.06, C.accent, 0.5 * dim);
            ring(g.x, g.y, R * 0.026, C.accent, unit, 0.85 * dim);
          }
          glow(q.x, q.y, (isSel ? 26 : 16) * unit, C.accent, 0.6 * dim);
          const sz = 5 * unit;
          rect(q.x - sz / 2, q.y - sz / 2, sz, sz, C.accent, dim);
          rect(q.x - sz * 1.9, q.y - sz * 0.22, sz * 1.15, sz * 0.44, C.accent, dim);
          rect(q.x + sz * 0.75, q.y - sz * 0.22, sz * 1.15, sz * 0.44, C.accent, dim);
          text(q.x + 10 * unit, q.y - 8 * unit, s.name, C.text, 9.5 * unit);
          for (const st of STATIONS) {
            if (dist(ll.lat, ll.lon, st.lat, st.lon) > 14) continue;
            const sq = proj(st.lat, st.lon, 1);
            if (sq.z <= 0.02) continue;
            line([q.x, q.y, sq.x, sq.y], C.station, 1.2 * unit, 0.9, [4 * unit, 5 * unit], -clock * 30 * unit);
          }
        }
      });
      ctx.globalAlpha = 1;
    }

    function frame(now) {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speed = reduce ? 0.12 : 1;
      sim += dt * 40 * speed;
      if (!dragging) { view += dt * 3 * speed + vel; vel *= 0.92; }
      clock += dt;
      if (selected >= 0 && !dragging && SATS[selected]._ll) {
        // ease the view toward the followed satellite
        const target = SATS[selected]._ll.lon;
        let d = ((target - view + 540) % 360) - 180;
        view += d * Math.min(1, dt * 1.5);
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      const W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
      try { draw(W, H, dpr); } catch (e) { /* keep looping */ }
      if (opts.onTick) opts.onTick(SATS, sim);
      raf = requestAnimationFrame(frame);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      }).observe(canvas);
    }
    raf = requestAnimationFrame(frame);
    return {
      sats: SATS,
      select(i) { selected = selected === i ? -1 : i; return selected; },
      speedKms,
    };
  }
  window.NadirGlobe = { init };
})();
