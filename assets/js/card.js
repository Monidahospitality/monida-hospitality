{
  const C = window.MONIDA;
  const $ = (s) => document.querySelector(s);
  const fullName = `${C.name.first} ${C.name.last}`;

  // Analytics hook — no tracker is loaded at launch; this only fires a DOM event.
  const track = (name) => document.dispatchEvent(new CustomEvent("monida:track", { detail: { name } }));
  document.addEventListener("click", (e) => { const el = e.target.closest("[data-ev]"); if (el) track(el.dataset.ev); });

  const toast = (msg) => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600); };

  // ---- Fill from config ----
  $("#who").textContent = fullName;
  if (C.title) $("#role").textContent = C.title;
  if (C.linkedin) {
    const li = $("#f-li"); const a = document.createElement("a");
    a.href = C.linkedin; a.target = "_blank"; a.rel = "noopener"; a.innerHTML = li.innerHTML;
    a.querySelector("span").textContent = "LinkedIn"; li.replaceWith(a);
  }
  if (!C.staging) $("#badge").remove();

  // ---- vCard 3.0 (only confirmed fields; CRLF; escaped) ----
  const esc = (v) => String(v).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
  function vcard() {
    const L = ["BEGIN:VCARD", "VERSION:3.0",
      `N:${esc(C.name.last)};${esc(C.name.first)};;;`, `FN:${esc(fullName)}`, `ORG:${esc(C.company)}`];
    if (C.title) L.push(`TITLE:${esc(C.title)}`);
    L.push(`TEL;TYPE=CELL,VOICE:${C.phoneE164}`, `EMAIL;TYPE=INTERNET,WORK:${C.email}`, `URL:${C.siteUrl}`);
    if (C.linkedin) L.push(`X-SOCIALPROFILE;TYPE=linkedin:${C.linkedin}`);
    L.push("END:VCARD");
    return L.join("\r\n");
  }

  // ---- Downloads (work on the live site; some in-app previews block downloads) ----
  function download(blob, filename) {
    try {
      const url = URL.createObjectURL(blob); const a = document.createElement("a");
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch (e) { toast("Download blocked in this preview — it works on the live site."); }
  }
  $("#save").addEventListener("click", () => {
    download(new Blob([vcard()], { type: "text/vcard;charset=utf-8" }), `${C.name.first}_${C.name.last}_Monida.vcf`);
    toast("Contact file downloaded — open it to add to Contacts.");
  });

  // ---- QR codes (generated in the browser; no outside service) ----
  const modes = {
    card: { data: () => C.cardUrl, title: "Scan to open the digital card", note: "Always up to date — use this one on printed cards and email signatures." },
    vcard: { data: vcard, title: "Scan to save contact", note: "Most phone cameras offer “Add to Contacts”. If not, use the Save button above." }
  };
  let current = "card", lastSvg = "";

  function qrSvg(text) {
    const q = qrcode(0, "M"); q.addData(unescape(encodeURIComponent(text)), "Byte"); q.make();
    const n = q.getModuleCount(), quiet = 4, size = n + quiet * 2; let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + quiet} ${r + quiet}h1v1h-1z`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fbfaf6"/><path d="${d}" fill="#112130"/></svg>`;
  }
  function render() {
    const m = modes[current]; lastSvg = qrSvg(m.data());
    $("#qr").innerHTML = lastSvg; $("#qr").setAttribute("aria-label", m.title);
    $("#qr-text").innerHTML = ""; const s = document.createElement("strong"); s.textContent = m.title;
    $("#qr-text").append(s, document.createTextNode(m.note));
    document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.q === current)));
  }
  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => { current = b.dataset.q; render(); }));

  const fileBase = () => `Monida_QR_${current === "card" ? "card-link" : "contact"}${C.staging ? "_STAGING" : ""}`;
  $("#dl-svg").addEventListener("click", () => download(new Blob([lastSvg], { type: "image/svg+xml" }), fileBase() + ".svg"));
  $("#dl-png").addEventListener("click", () => {
    const img = new Image(), px = 1024;
    img.onload = () => {
      const cv = document.createElement("canvas"); cv.width = cv.height = px;
      const g = cv.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(img, 0, 0, px, px);
      cv.toBlob((b) => b ? download(b, fileBase() + ".png") : toast("PNG export not available here."), "image/png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(lastSvg);
  });

  render();
}
