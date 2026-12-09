{
  const C = window.MONIDA;
  const $ = (s) => document.querySelector(s);
  const track = (name) => document.dispatchEvent(new CustomEvent("monida:track", { detail: { name } }));
  document.addEventListener("click", (e) => { const el = e.target.closest("[data-ev]"); if (el) track(el.dataset.ev); });

  // ---- Services (edit copy here) ----
  const ICONS = {
    mgmt: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    pip: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    reno: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>',
    rev: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>'
  };
  const SERVICES = [
    { icon: "mgmt", title: "Hotel Management",
      problem: "Inconsistent execution, staffing pressure and no dependable daily routines.",
      approach: "Hands-on oversight, SOPs, front-desk and housekeeping discipline, staff accountability and clear reporting.",
      outcome: "Better operational control and a more consistent guest experience." },
    { icon: "pip", title: "Franchise & PIP Consulting",
      problem: "Costly PIPs, unclear priorities, tight deadlines and hard brand-transition decisions.",
      approach: "PIP review, scope and priority assessment, conversion planning, budget considerations and brand-standard support.",
      outcome: "Clarity on what matters first and more control over project decisions." },
    { icon: "reno", title: "Hotel Renovations",
      problem: "Overruns, delays, uncoordinated contractors and too many rooms out of order.",
      approach: "Planning and sequencing, room-turn scheduling, vendor coordination, budget and scope tracking.",
      outcome: "More organized projects and protected day-to-day operations." },
    { icon: "rev", title: "Revenue & OTA Management",
      problem: "Heavy OTA reliance, commission pressure and thin net booking profit.",
      approach: "Rate review, channel-mix analysis, distribution strategy and direct-booking opportunities.",
      outcome: "Better-informed pricing and a stronger focus on net revenue." }
  ];
  const escH = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  $("#svc-grid").innerHTML = SERVICES.map((s) => `
    <article class="sc">
      <div class="sc-h"><i><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon]}</svg></i><h3>${escH(s.title)}</h3></div>
      <dl>
        <div><dt>The problem</dt><dd>${escH(s.problem)}</dd></div>
        <div><dt>Our approach</dt><dd>${escH(s.approach)}</dd></div>
        <div><dt>The outcome</dt><dd>${escH(s.outcome)}</dd></div>
      </dl>
      <a href="tel:${C.phoneE164}" data-ev="phone_click">Talk about ${escH(s.title.toLowerCase())} →</a>
    </article>`).join("");

  // ---- Hero board tabs: Priorities / How it fits (auto-rotates until the visitor interacts) ----
  const board = $("#board"), tabs = [...board.querySelectorAll('[role="tab"]')], sub = $("#bsub");
  const subs = { "t-pri": "This quarter", "t-fit": "Revenue on a solid base" };
  function show(id) {
    tabs.forEach((t) => { const on = t.id === id; t.setAttribute("aria-selected", String(on)); $("#" + t.getAttribute("aria-controls")).classList.toggle("on", on); });
    sub.textContent = subs[id];
  }
  let rot = null;
  const stopRot = () => { clearInterval(rot); rot = null; };
  tabs.forEach((t) => t.addEventListener("click", () => { stopRot(); show(t.id); }));
  board.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const i = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"), n = tabs[(i + 1) % tabs.length];
    stopRot(); show(n.id); n.focus();
  });
  // Always land on "Our focus" — including when returning via the Back button
  show("t-fit");
  window.addEventListener("pageshow", (e) => { if (e.persisted) show("t-fit"); });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    rot = setInterval(() => show(tabs.find((t) => t.getAttribute("aria-selected") !== "true").id), 6500);
    board.addEventListener("pointerenter", stopRot, { once: true });
  }

  // ---- Revenue / Cost / Compliance: live charts ----
  // Each chart draws left-to-right with a leading dot, then the dot blinks; the cycle repeats while visible.
  const pillars = $("#pillars");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const charts = [...pillars.querySelectorAll(".viz")].map((viz) => {
    const path = viz.querySelector(".lead"), pts = [], L = path.getTotalLength();
    for (let i = 0; i <= 160; i++) { const q = path.getPointAtLength((L * i) / 160); pts.push([q.x, q.y]); }
    return { viz, reveal: viz.querySelector(".reveal"), dot: viz.querySelector(".live"), pts };
  });
  const at = (pts, x) => { let i = 1; while (i < pts.length - 1 && pts[i][0] < x) i++;
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], t = x1 === x0 ? 0 : (x - x0) / (x1 - x0); return y0 + (y1 - y0) * t; };
  function place(c, p) {
    const W = c.viz.clientWidth - 32, H = c.viz.clientHeight - 42, end = c.pts[c.pts.length - 1][0], x = p * end;
    c.dot.style.left = 16 + (x / 300) * W + "px"; c.dot.style.top = 16 + (at(c.pts, x) / 140) * H + "px";
    c.reveal.style.clipPath = `inset(-20px ${(1 - (x + 2) / 300) * 100}% -20px -20px)`;
  }
  const DRAW = 2400, HOLD = 6200, STAGGER = 300, ease = (k) => 1 - Math.pow(1 - k, 3);
  let raf = 0, timer = 0, running = false;
  function cycle() {
    pillars.classList.add("rs"); pillars.classList.remove("in"); void pillars.offsetWidth; pillars.classList.remove("rs"); pillars.classList.add("in");
    charts.forEach((c) => { c.dot.classList.remove("blink"); c.dot.classList.add("on"); place(c, 0); });
    const t0 = performance.now();
    const frame = (t) => {
      let done = 0;
      charts.forEach((c, i) => { const k = Math.min(1, Math.max(0, (t - t0 - i * STAGGER) / DRAW)); place(c, ease(k));
        if (k >= 1) { done++; c.dot.classList.add("blink"); } });
      if (done < charts.length) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    timer = setTimeout(() => running && cycle(), DRAW + STAGGER * 2 + HOLD);
  }
  const stop = () => { running = false; cancelAnimationFrame(raf); clearTimeout(timer); };
  function finalState() { pillars.classList.add("in"); charts.forEach((c) => { c.dot.classList.add("on"); place(c, 1); }); }
  if (reduce || !("IntersectionObserver" in window)) finalState();
  else {
    new IntersectionObserver((es) => {
      const vis = es.some((e) => e.isIntersecting);
      if (vis && !running) { running = true; cycle(); } else if (!vis && running) stop();
    }, { threshold: 0.25 }).observe(pillars);
    window.addEventListener("resize", () => { if (!running) return; charts.forEach((c) => c.dot.classList.contains("blink") && place(c, 1)); });
  }

  // ---- Fill confirmed details from config ----
  if (C.title) $("#about-title").textContent = C.title;
  if (C.serviceArea) $("#area").textContent = C.serviceArea;
  if (C.linkedin) { const a = document.createElement("a"); a.href = C.linkedin; a.target = "_blank"; a.rel = "noopener"; a.textContent = "LinkedIn"; $("#li-foot").replaceWith(a); }

  // ---- Inquiry form (Formspree). Hidden on the live site until an ID is set. ----
  const form = $("#inq"), msg = $("#msg"), send = $("#send");
  if (C.formspreeId) { form.hidden = false; $("#pv").remove(); }
  else if (C.staging) { form.hidden = false; send.disabled = true; }   // design preview only, visibly disconnected

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); msg.className = "msg"; msg.textContent = "";
    if (!C.formspreeId) { msg.className = "msg err"; msg.textContent = "This form isn't connected yet — please call or text."; return; }
    const bad = [...form.querySelectorAll("[required]")].find((f) => !f.value.trim());
    if (bad) { msg.className = "msg err"; msg.textContent = `Please fill in “${form.querySelector(`label[for=${bad.id}]`).textContent}”.`; bad.focus(); return; }
    send.disabled = true; send.textContent = "Sending…";
    try {
      const r = await fetch(`https://formspree.io/f/${encodeURIComponent(C.formspreeId)}`, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error(r.status);
      form.reset(); msg.className = "msg ok"; msg.textContent = "Thanks — Pankaj will be in touch shortly."; track("form_submit");
    } catch (err) {
      msg.className = "msg err"; msg.textContent = "Sorry, that didn't send. Please call or text (415) 900-6186.";
    } finally { send.disabled = false; send.textContent = "Send details"; }
  });
}
