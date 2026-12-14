const { chromium } = require("playwright"); const path=require("path");
const OUT=process.argv[2]||"/tmp/sdshots"; require("fs").mkdirSync(OUT,{recursive:true});
(async()=>{ const b=await chromium.launch({executablePath:process.env.CHROME,args:["--no-sandbox"]}); const errs=[];
 const shots=[
  ["card-all-offers","all",async()=>{ const c=window.card, r=c.shadowRoot; const add=[...r.querySelectorAll("button")].find(x=>(x.getAttribute("aria-label")||"").match(/(Auf die Liste|Add to list): (Bananen|Bananas)$/)); if(add){ add.click(); await new Promise(s=>setTimeout(s,800)); } }],
  ["card-shopping-list","shop",async()=>{}],
  ["card-watch-list","watch",async()=>{ const c=window.card, r=c.shadowRoot; for (const w of (document.documentElement.lang==="de"?["Kaffee","Butter"]:["Coffee","Butter"])) { const inp=r.querySelector("input"); inp.value=w; inp.dispatchEvent(new Event("input",{bubbles:true})); const btn=[...r.querySelectorAll("button")].find(x=>/^(Merken|Watch|Remember|Save)$/.test(x.textContent.trim())); btn&&btn.click(); await new Promise(s=>setTimeout(s,500)); } }],
 ];
 for (const lang of ["de","en"]) for (const dark of [true,false]) for (const [name,tab,fn] of shots) {
  const p=await b.newPage({viewport:{width:492,height:900},deviceScaleFactor:2,locale:lang});
  p.on("pageerror",e=>errs.push(name+": "+e.message));
  await p.goto("file://"+path.join(__dirname,"sd.html")+`?lang=${lang}&dark=${dark?1:0}&tab=${tab}`); await p.waitForTimeout(1200);
  await p.evaluate(`(${fn.toString()})()`); await p.waitForTimeout(600);
  const h=await p.evaluate(()=>Math.ceil(document.body.scrollHeight)); await p.setViewportSize({width:492,height:Math.min(Math.max(h,400),1600)}); await p.waitForTimeout(200);
  await p.screenshot({path:path.join(OUT,`${name}-${lang}${dark?"":"-light"}.png`)}); await p.close(); }
 await b.close(); console.log(errs.length?errs.join("\n"):"ok"); })();
