// Prüft „Alle Angebote“ in einem echten Browser: 140 zufällige Schritte (＋, −, Einträge von außen, jetzt/nächste Woche,
// Suche, Kategorie, auf/zu, Ansicht, Gruppierung, neuer Prospekt, Reiter) je Einstellung. Nach jedem Schritt muss die
// Anzeige genauso aussehen wie eine komplett frisch gezeichnete – sonst zeigt eine gemerkte Zeile einen alten Stand.
//   npm i playwright && node tests/browser/fuzz.js        (CHROME=/pfad/zu/chrome wählt einen vorhandenen Browser)
const { chromium } = require("playwright");
const path = require("path");
let failed = 0;
(async()=>{ const b=await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ["--no-sandbox"] });
 for (const q of ["", '?cfg={"group_by":"store"}', '?cfg={"all_view":"tiles"}', '?cfg={"use_bonus":true,"category_source":"store_only"}']) {
 const p=await b.newPage({viewport:{width:400,height:850}}); let err=0; p.on("pageerror",e=>{err++;console.log("PAGEERR",e.message.slice(0,250))});
 await p.goto("file://" + path.join(__dirname, "offers.html") + q); await p.waitForTimeout(1300);
 const r=await p.evaluate(async()=>{ const c=window.card, root=c.shadowRoot; const wait=(ms)=>new Promise(r=>setTimeout(r,ms)); let seed=11; const rnd=(n)=>{ seed=(seed*1103515245+12345)&0x7fffffff; return seed%n; };
  const snap=()=>[...root.querySelectorAll(".lrow,.tl,.shelf h4,.foldh,.onlist .foldh,.catbar")].map(e=>e.className.replace(/\s+/g," ").trim()+"§"+e.textContent.replace(/\s+/g," ")+"§"+(e.querySelector(".stepper b")?e.querySelector(".stepper b").textContent:"")).join("\n");
  const cmp=()=>{ if(c._tab!=="all") return ""; const inc=snap(); const keep=[c._kc,c._allWrap]; c._kc=null; c._allWrap=null; c._render(); const full=snap(); [c._kc,c._allWrap]=keep; c._render(); const back=snap();
    if(inc!==full){ const a=inc.split("\n"),f=full.split("\n"); const i=a.findIndex((x,k)=>x!==f[k]); return "ANDERS bei "+i+": »"+String(a[i]).slice(0,100)+"« statt »"+String(f[i]).slice(0,100)+"«"; } return back===full?"":"nach Zurücksetzen anders"; };
  const refresh=async()=>{ st["todo.demo"]={...st["todo.demo"],last_updated:"r"+Math.random()}; c.hass={...hass}; await wait(40); };
  const bad=[]; let n=0;
  for(let step=0; step<140; step++){ const k=rnd(14); let what="";
    if(k<=2){ const btns=[...root.querySelectorAll(".shelf .stepper button:last-child, .shelf .btn.plus, .shelf .tl .btn")]; if(btns.length){ btns[rnd(btns.length)].click(); what="＋"; const m=cmp(); if(m) bad.push(step+" ＋ sofort: "+m); await wait(80); } }
    else if(k===3){ const btns=[...root.querySelectorAll(".shelf .stepper:not(.zero) button:first-child")]; if(btns.length){ btns[rnd(btns.length)].click(); what="−"; await wait(80); } }
    else if(k===4){ items=items.filter((_,i)=>i!==rnd(items.length)); what="Eintrag weg (Server)"; await refresh(); }
    else if(k===5){ items=[...items,{uid:"s"+step,summary:["Butter","Reis 7","Wein","Tee 99"][rnd(4)],description:"",status:"needs_action"}]; what="Eintrag neu (Server)"; await refresh(); }
    else if(k===6){ c._when=c._when==="next"?"now":"next"; c._render(); what="jetzt/nächste Woche"; }
    else if(k===7){ c._query=["","butt","reis",""][rnd(4)]; c._render(); what="Suche"; }
    else if(k===8){ const chips=[...root.querySelectorAll(".catbar:not(.when) .chip:not(.more)")]; if(chips.length){ chips[rnd(chips.length)].click(); what="Kategorie-Chip"; } }
    else if(k===9){ const f=[...root.querySelectorAll(".foldh")]; if(f.length){ f[rnd(f.length)].click(); what="auf/zu"; } }
    else if(k===10){ c._view=c._view==="list"?"tiles":"list"; c._render(); what="Ansicht"; }
    else if(k===11){ c._group=c._group==="category"?"store":"category"; c._cat=""; c._render(); what="Gruppierung"; }
    else if(k===12){ const s=st["sensor.rewe"]; const d=[...s.attributes.discounts]; d[rnd(d.length)]={...d[0],title:"Neu im Prospekt "+step,price:"2,22 €"}; st["sensor.rewe"]={...s,last_updated:"u"+step,attributes:{...s.attributes,discounts:d}}; c.hass={...hass}; await wait(60); what="Prospekt geändert"; }
    else { c._tab=["shop","watch","all"][rnd(3)]; c._render(); await wait(20); c._tab="all"; c._render(); what="Reiter"; }
    await wait(30); n++; const m=cmp(); if(m) bad.push(step+" "+what+": "+m); }
  await wait(700); const m=cmp(); if(m) bad.push("Ende: "+m);
  return {schritte:n, abweichungen:bad.length, erste:bad.slice(0,3)}; });
 console.log((q||"(Standard)").padEnd(58), JSON.stringify(r), "Fehler:", err); if (r.abweichungen || err) failed = 1; await p.close(); }
 await b.close(); process.exit(failed ? 1 : 0); })();
