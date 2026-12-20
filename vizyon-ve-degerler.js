// Draws the fine terracotta line that links the four journey stages in reading order (01 → 02 → 03 → 04).
// Purely decorative: without JS the numbered stages still read in order.
(() => {
  const wrap = document.querySelector('.vd-steps-wrap');
  if (!wrap) return;
  const svg = wrap.querySelector('.vd-path');
  const arts = [...wrap.querySelectorAll('.vd-step-art')];
  const NS = 'http://www.w3.org/2000/svg';
  let drawnSegments = 3; // all segments visible unless the reveal sequence runs

  function draw() {
    // layout offsets (not getBoundingClientRect): they ignore the reveal transform, so the line never shifts
    // (walk up to the wrapper: a step's reveal transform makes the step itself the offset parent while it runs)
    const offset = el => { let x = 0, y = 0; for (let e = el; e && e !== wrap; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y]; };
    const r = arts.map(a => {
      const [x, y] = offset(a), w = a.offsetWidth, h = a.offsetHeight;
      // anchor slightly inside the torn paper: the line tucks under its edge
      const ix = w * 0.18, iy = h * 0.18;
      return { l: x + ix, r: x + w - ix, t: y + iy, b: y + h - iy, cx: x + w / 2, cy: y + h / 2 };
    });
    if (r.some(x => !x.cx)) return;
    const twoCols = Math.abs(r[0].t - r[1].t) < 20;
    const segs = [];
    if (twoCols) {
      const [a, b, c, d] = r;
      const lift = Math.max(40, (a.t - 0) * 0.6);
      segs.push([[a.cx, a.t], [a.cx + 40, a.t - lift], [b.cx - 40, b.t - lift], [b.cx, b.t]]);           // 01 → 02 over the top
      const lane = (b.b + c.t) / 2 + 12;
      segs.push([[b.cx, b.b], [b.cx - 20, lane + 30], [c.cx + 160, lane - 20], [c.cx, c.t]]);             // 02 → 03 through the gap between rows
      const low = Math.max(c.b, wrap.clientHeight) + 28;
      segs.push([[c.cx, c.b], [c.cx + 60, low + 20], [d.l - 120, low + 10], [d.l, d.cy]]);                // 03 → 04 beneath, rising into 04
    } else {
      for (let i = 0; i < r.length - 1; i++) {
        const a = r[i], b = r[i + 1], m = (a.b + b.t) / 2;
        segs.push([[a.cx, a.b], [a.cx - 10, m], [b.cx - 10, m], [b.cx, b.t]]);
      }
    }
    svg.replaceChildren();
    for (const [p0, c1, c2, p1] of segs) {
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', `M${p0} C${c1} ${c2} ${p1}`);
      path.setAttribute('pathLength', '1');
      // a redraw (resize) keeps segments that were already revealed, without replaying them
      if (svg.children.length < drawnSegments) path.classList.add('is-drawn', 'no-anim');
      svg.append(path);
    }
  }
  arts.forEach(a => { if (!a.complete) a.addEventListener('load', draw, { once: true }); });
  new ResizeObserver(draw).observe(wrap);
  draw();

  // Journey steps: revealed strictly one at a time, 01 → 02 → 03 → 04, once.
  // A step starts only after the previous one has finished (650 ms) plus a 50 ms pause, and only once it has
  // reached the viewport (or been scrolled past); otherwise the sequence waits for the user to scroll to it.
  // The line segment leading to a step draws while that step fades in.
  // Content is hidden only when JS runs and motion is allowed: without JS / with reduced motion all is visible.
  const stepEls = [...wrap.querySelectorAll('.vd-step')];
  const REVEAL_MS = 650, PAUSE_MS = 50;
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    drawnSegments = 0;
    wrap.classList.add('vd-reveal');
    svg.querySelectorAll('path').forEach(p => p.classList.remove('is-drawn', 'no-anim'));
    let next = 0, busy = false;
    const reached = el => el.getBoundingClientRect().top < window.innerHeight - Math.min(120, window.innerHeight * 0.15);
    const tick = () => {
      if (busy || next >= stepEls.length || !reached(stepEls[next])) return;
      busy = true;
      stepEls[next].classList.add('is-in');
      if (next > 0) {                                   // segment (next-1 → next) draws in sync with this step
        const seg = svg.querySelectorAll('path')[next - 1];
        if (seg) seg.classList.add('is-drawn');
        drawnSegments = next;
      }
      next += 1;
      setTimeout(() => { busy = false; if (next >= stepEls.length) { io.disconnect(); removeEventListener('scroll', tick); } tick(); }, REVEAL_MS + PAUSE_MS);
    };
    const io = new IntersectionObserver(tick, { threshold: [0, 0.2, 0.5] });
    stepEls.forEach(s => io.observe(s));
    addEventListener('scroll', tick, { passive: true });
  }
})();
