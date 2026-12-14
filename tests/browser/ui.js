// Klickt sich in einem echten Browser durch die Oberfläche der Angebots-Karte: jeder Reiter, „Meine Einkaufsliste“
// (＋/− und Abhaken), die Merkliste und der Karten-Editor. Fehler auf der Seite oder falsche Mengen auf der Liste
// lassen den Test scheitern.
//   npm i playwright && node tests/browser/ui.js        (CHROME=/pfad/zu/chrome wählt einen vorhandenen Browser)
const { chromium } = require("playwright");
const path = require("path");

(async () => {
  const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ["--no-sandbox"] });
  const p = await b.newPage({ viewport: { width: 420, height: 900 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.stack.split("\n").slice(0, 3).join(" ← ").slice(0, 300)));
  await p.goto("file://" + path.join(__dirname, "offers.html") + "?items=30&off=120");
  await p.waitForTimeout(1500);
  const bad = await p.evaluate(async () => {
    const c = window.card; const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const bad = [];
    const root = c.shadowRoot || c; const text = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");
    const until = async (fn, ms = 4000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (fn()) return true; await wait(50); } return false; };
    const summaryOf = (word) => (window.__items() || []).filter((i) => i.status !== "completed").map((i) => i.summary).find((s) => s.split(/\s+/).includes(word));
    // 1. jeder Reiter zeigt etwas
    const tabs = [...root.querySelectorAll(".tabs button")];
    if (tabs.length < 3) bad.push("weniger als drei Reiter: " + tabs.length);
    for (let i = 0; i < tabs.length; i++) {
      const btn = root.querySelectorAll(".tabs button")[i], name = text(btn);
      btn.click(); await wait(150);
      const on = root.querySelector(".tabs button.on");
      if (!on || text(on).split(" ")[1] !== name.split(" ")[1]) bad.push("Reiter wird nicht aktiv: " + name);
      if (text(root.querySelector("ha-card")).length < 40) bad.push("Reiter leer: " + name);
    }
    // 2. Meine Einkaufsliste: ＋ ＋ − auf „Milch“ (steht als „Milch“ auf der Liste) → zweimal, dann wieder einmal
    c._tab = "shop"; c._render(); await wait(150);
    const rowOf = (word) => [...root.querySelectorAll(".lrow")].find((r) => r.querySelector(".n").firstChild.textContent.trim() === word);
    const btnOf = (word, sign) => { const r = rowOf(word); if (!r) throw new Error(`„${word}“ ist aus Meine Einkaufsliste verschwunden`); return r.querySelector(`button[aria-label^="${sign}"]`); };
    const plus = (word) => btnOf(word, "+"), minus = (word) => btnOf(word, "−");
    const shown = (word) => { const r = rowOf(word); return r ? Number(text(r.querySelector(".stepper b"))) : 0; };
    if (!rowOf("Milch")) bad.push("„Milch“ fehlt in Meine Einkaufsliste");
    else try {
      const start = shown("Milch");
      plus("Milch").click(); await until(() => shown("Milch") === start + 1);
      await wait(300);
      plus("Milch").click(); await until(() => shown("Milch") === start + 2); await wait(300);
      minus("Milch").click(); await until(() => shown("Milch") === start + 1); await wait(400);
      if (shown("Milch") !== start + 1) bad.push(`Milch zeigt ${shown("Milch")} statt ${start + 1}`);
      const s = summaryOf("Milch");
      if (!s || !(start + 1 === 1 ? !/\b\d+x\b/.test(s) : s.includes(`${start + 1}x`))) bad.push("Liste in Home Assistant passt nicht: " + s);
      // auf 0 → Eintrag verschwindet
      for (let i = 0; i < start + 1; i++) { minus("Milch").click(); await wait(400); }
      await until(() => !rowOf("Milch"));
      if (rowOf("Milch") || summaryOf("Milch")) bad.push("Milch bei 0 noch da");
    } catch (e) { bad.push(e.message); }
    // Abhaken
    const first = root.querySelector(".lrow .ck");
    if (!first) bad.push("kein Haken in Meine Einkaufsliste");
    else { const n0 = root.querySelectorAll(".lrow").length; first.click(); await until(() => root.querySelectorAll(".lrow").length === n0 - 1); if (root.querySelectorAll(".lrow").length !== n0 - 1) bad.push("Abhaken entfernt die Zeile nicht"); }
    // Liste ohne Notizen (Einkaufsliste von Home Assistant): ＋ muss ohne Beschreibung hinzufügen, sonst lehnt HA ab
    try {
      window.hass.states["todo.demo"].attributes.supported_features = 7;  // anlegen, löschen, ändern – keine Beschreibung
      c._tab = "all"; c._render(); await wait(150);
      const add = [...root.querySelectorAll("button")].find((x) => (x.getAttribute("aria-label") || "").startsWith("Auf die Liste: "));
      const what = add.getAttribute("aria-label").slice(15); const n0 = window.__items().length;
      add.click(); await until(() => window.__items().length > n0, 6000);
      if (window.__items().length <= n0) bad.push("ohne Notizen: „" + what + "“ nicht hinzugefügt");
      else if (window.lastData && "description" in window.lastData) bad.push("ohne Notizen: Beschreibung mitgeschickt");
      delete window.hass.states["todo.demo"].attributes.supported_features;
    } catch (e) { bad.push("ohne Notizen: " + e.message); }
    // 3. Editor baut sich auf
    try {
      const ed = document.createElement("smartdiscounts-card-editor"); ed.hass = window.hass; ed.setConfig({ list: "todo.demo" }); document.body.append(ed); await wait(200);
      if (text(ed.shadowRoot || ed).length < 20 && !(ed.shadowRoot || ed).querySelector("ha-form, select, input")) bad.push("Editor leer");
      ed.remove();
    } catch (e) { bad.push("Editor: " + e.message); }
    return bad;
  });
  const all = [...bad, ...errors.map((e) => "Seitenfehler: " + e)];
  console.log(all.length ? all.join("\n") : "OK");
  await b.close(); process.exit(all.length ? 1 : 0);
})();
