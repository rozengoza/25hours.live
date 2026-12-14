(() => {
  const pre = document.getElementById("pre");
  if (!pre) return;
  const root = document.documentElement;
  const num = pre.querySelector(".pre__n");
  const t0 = performance.now();
  const MIN = 1700, MAX = 9000;
  let fonts = false, loaded = document.readyState === "complete", morph = false, shown = 0, done = false, tWait = 0;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => (fonts = true)); else fonts = true;
  if (!loaded) window.addEventListener("load", () => (loaded = true), { once: true });
  const hero = () => document.querySelector(".hero__morph");
  const finish = () => {
    if (done) return;
    done = true;
    pre.classList.add("is-done");
    root.classList.remove("pre-lock");
    window.dispatchEvent(new Event("resize"));
    setTimeout(() => pre.classList.add("is-gone"), 1500);
  };
  const tick = (now) => {
    const el = now - t0;
    const h = hero();
    morph = !h || h.classList.contains("morph-on");
    // real progress: fonts 30 + load 40 + hero 3D ready 30, eased in so it never jumps
    let target = (fonts ? 30 : 0) + (loaded ? 40 : 0) + (morph ? 30 : 0);
    // The last 30% is the hero 3D shader compiling. It has no real progress events, so creep
    // slowly toward 95 instead of sitting still, and snap to 100 only when it is truly ready.
    if (fonts && loaded && !morph) {
      if (!tWait) tWait = now;
      target = 70 + 25 * (1 - Math.exp(-(now - tWait) / 3500));
    }
    if (!window.__pre) window.__pre = {};
    if (fonts && !window.__pre.fonts) window.__pre.fonts = Math.round(el);
    if (loaded && !window.__pre.load) window.__pre.load = Math.round(el);
    if (morph && !window.__pre.morph) window.__pre.morph = Math.round(el);
    const cap = Math.min(el / MIN, 1) * 100;
    const goal = el > MAX ? 100 : Math.min(target, cap);
    shown += (goal - shown) * 0.12;
    if (goal >= 100 && shown > 99.4) shown = 100;
    const v = Math.round(shown);
    if (num) num.textContent = String(v);
    pre.style.setProperty("--p", (shown / 100).toFixed(3));
    if (shown >= 100) { setTimeout(finish, 220); return; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
