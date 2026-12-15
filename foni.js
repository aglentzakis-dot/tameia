/*
  Ταμεία
  © 2026 Ανδρέας Μ. Γλεντζάκης (Andreas M. Glentzakis). Με την επιφύλαξη παντός δικαιώματος. All rights reserved.
  Απαγορεύεται η αντιγραφή, τροποποίηση και διάθεση, εν όλω ή εν μέρει, χωρίς προηγούμενη γραπτή άδεια του κατόχου.
  Copying, modification and distribution, in whole or in part, without the owner's prior written permission are prohibited.
*/
const VO_N={μηδεν:0,ενα:1,ενας:1,μια:1,μία:1,δυο:2,δυο:2,τρια:3,τρεις:3,τεσσερα:4,τεσσερις:4,πεντε:5,εξι:6,εφτα:7,επτα:7,οχτω:8,οκτω:8,εννια:9,εννεα:9,δεκα:10,εντεκα:11,ενδεκα:11,δωδεκα:12,δεκατρια:13,δεκατεσσερα:14,δεκαπεντε:15,δεκαεξι:16,δεκαεφτα:17,δεκαεπτα:17,δεκαοχτω:18,δεκαοκτω:18,δεκαεννια:19,δεκαεννεα:19,εικοσι:20,τριαντα:30,σαραντα:40,πενηντα:50,εξηντα:60,εβδομηντα:70,ογδοντα:80,ενενηντα:90,εκατο:100,εκατον:100,διακοσια:200,τριακοσια:300,τετρακοσια:400,πεντακοσια:500,εξακοσια:600,εφτακοσια:700,επτακοσια:700,οχτακοσια:800,οκτακοσια:800,εννιακοσια:900,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twenty:20,thirty:30,forty:40,fifty:50,hundred:100};function voWords(e){const o=[];let t=null,n=0;const r=d=>d>=1e3?1e3:d>=100?100:d>=10?10:1,c=()=>{t!=null&&(o.push(String(t)),t=null,n=0)};for(const d of e.split(/\s+/)){const a=norm(d).replace(/[^a-zα-ω]/g,"");if((a==="χιλια"||a==="χιλιαδες"||a==="thousand")&&t!=null&&t<1e3){t*=1e3,n=1e3;continue}if(a==="χιλια"||a==="thousand"){t!=null&&c(),t=1e3,n=1e3;continue}if(a in VO_N){const i=VO_N[a],l=r(i);t!=null&&l<n?(t+=i,n=l):(c(),t=i,n=l);continue}c(),o.push(d)}return c(),o.join(" ")}function voParse(e,o){let t=" "+String(e||"").replace(/\s+/g," ").trim()+" ";t=voWords(t);let n=" "+norm(t)+" ",r=o||"out",c=!1;/\s(εσοδο|εισπραξη|εισπραξα|πηρα|μπηκαν|πιστωση|income)\s/.test(n)&&(r="in",c=!0),/\s(εξοδο|πληρωσα|εδωσα|expense)\s/.test(n)&&(r="out",c=!0);let d=new Date;/\s(χθες|χτες|yesterday)\s/.test(n)?d=new Date(Date.now()-864e5):/\s(προχθες|προχτες)\s/.test(n)&&(d=new Date(Date.now()-2*864e5));let a=null;/\sμετρητα\s|\scash\s/.test(n)?a="cash":/\s(καρτα|card)\s/.test(n)?a="card":/\s(τραπεζα|bank)\s/.test(n)&&(a="bank");let i=0,l;const s="(\\d{1,3}(?:[.\\s]\\d{3})+|\\d+)",u=m=>+String(m).replace(/[.\s]/g,"");if(l=new RegExp(s+"\\s*(?:ευρω|€|euro|eur|евро)?\\s+(?:και|κι|and|und|e|y|et|si|dhe|и)\\s+μισο").exec(n))i=u(l[1])+.5;else if(l=new RegExp(s+"\\s*(?:ευρω|€|euro|eur|евро)?\\s+(?:και|κι|and|und|e|y|et|si|dhe|и)\\s+(\\d{1,2})(?!\\d)").exec(n))i=u(l[1])+ +l[2]/100;else if(l=/(\d+)[,.](\d{1,2})(?!\d)/.exec(n))i=+l[1]+ +(l[2].length===1?l[2]+"0":l[2])/100;else if(l=new RegExp(s+"\\s*(?:ευρω|€|euro|eur|евро)(?![α-ωa-z])").exec(n))i=u(l[1]);else{const m=[...n.matchAll(new RegExp(s,"g"))];m.length&&(i=u(m[m.length-1][1]))}i=rnd(i);const f=/^(und|e|y|et|si|dhe|и|евро|και|κι|ευρω|ευρώ|€|eur|euro|λεπτα|λεπτά|cents?|μισο|εσοδο|εξοδο|εισπραξη|εισπραξα|πηρα|μπηκαν|πληρωσα|εδωσα|πιστωση|χθες|χτες|προχθες|προχτες|σημερα|μετρητα|καρτα|τραπεζα|με|για|το|τον|την|τα|στο|στη|στην|απο|income|expense|yesterday|today|cash|card|bank|and|for|the)$/,p=t.replace(/\d+([.,\s]\d+)*/g," ").split(/\s+/).filter(m=>m&&!f.test(norm(m).replace(/[^a-zα-ω€]/g,""))).join(" ").replace(/[.,;:!?]+$/,"").trim();return{amount:i,dir:r,desc:p,date:d,acct:a,said:c}}const VO_EXTRA=[[/γουιντ|ουιντ|γουϊντ/,"wind"],[/κοσμοτε|κοσμοτη/,"cosmote"],[/βονταφον|βοντα φον/,"vodafone"],[/νοβα/,"nova"],[/(^|\s)σελλ?(\s|$)/,"shell"],[/μπι πι|μπιπι/,"bp"],[/(^|\s)εκο(\s|$)/,"eko"],[/αβιν/,"avin"],[/λιντλ|λιντελ/,"lidl"],[/νετφλιξ/,"netflix"],[/σποτιφαι/,"spotify"],[/ιφουντ|ι φουντ|εφουντ/,"efood"],[/γουολτ|βολτ/,"wolt"],[/μασουτης/,"masoutis"],[/μαι μαρκετ|μάι μάρκετ/,"my market"],[/τσατ τζι πι τι|τσατζιπιτι/,"chatgpt"],[/γκουγκλ/,"google"],[/αμαζον/,"amazon"],[/ικεα/,"ikea"],[/τζαμπο/,"jumbo"],[/ζαρα/,"zara"]];function voMatch(e,o){if(!e)return null;const t=atText(e),n=pkinds().filter(s=>s.dir===o),r=t.split(" ").filter(s=>s.length>1),c=s=>s.slice(0,Math.max(4,Math.min(s.length-1,6))),d=s=>{if(s=atText(s),!s)return!1;if(s===t||r.some(f=>s===f))return!0;const u=s.split(" ").filter(f=>f.length>=3);return u.length>0&&u.every(f=>r.some(p=>p===f||p.length>=4&&f.length>=4&&c(p)===c(f)))};for(const s of n)for(const u of s.subs||[])if(d(u)||d(T(u)))return{kind:s.id,sub:u};for(const s of n)if(d(s.name)||d(T(s.name)))return{kind:s.id,sub:""};const a=atKey(e),i=(PB().atLearn||{})[o+"|"+a];if(a&&i&&!/^t:/.test(i)){const[s,...u]=i.split("|");if(n.some(f=>f.id===s))return{kind:s,sub:u.join("|")}}let l=t;VO_EXTRA.forEach(([s,u])=>{s.test(l)&&(l+=" "+u)});for(const s of AT_RULES){if(s[1]&&s[1]!==o||!s[0].test(l)||s[2]==="atm"||s[2]==="dep")continue;const u=atResolve(s[2],s[3],o);if(u)return u}for(const s of n)for(const u of s.subs||[]){const f=atText(u);if(r.some(p=>p.length>=4&&f.startsWith(p)))return{kind:s.id,sub:u}}return null}const voLearn=(e,o,t,n)=>{const r=atKey(e);if(!r)return;const c=PB();(c.atLearn||(c.atLearn={}))[o+"|"+r]=t+"|"+(n||"")};function voAcct(e,o){if(!(typeof tbHasBank!="function"||!tbHasBank())){if(e.acct==="cash")return"cash";if(e.acct==="card"||e.acct==="bank"){const t=tbAccts().filter(r=>r.id!=="cash"&&!r.closed),n=e.acct==="card"&&t.find(r=>r.kind==="card")||t.find(r=>r.kind!=="card")||t[0];if(n)return n.id}return tbDefault(o,e.dir)}}function voSave(e,o){const t=o.sub||"",n=t||T(pKind(o.kind).name);if(S.settings.voiceForm){pEntryForm(null,e.dir,{kind:o.kind,sub:t,amount:e.amount.toFixed(2).replace(".",","),date:e.date.toISOString(),note:e.note||"",acct:voAcct(e,o.kind),acctSet:!!e.acct,__fresh:!0,__back:()=>voSheet(e.dir)});return}const r={id:uid(),dir:e.dir,kind:o.kind,sub:t,amount:e.amount,date:e.date.toISOString(),note:e.note||"",createdAt:Date.now(),voice:1};if(PB().ent.find(a=>a.voice&&!a.del&&a.dir===r.dir&&a.kind===r.kind&&(a.sub||"")===t&&Math.abs(a.amount-r.amount)<.005&&(a.note||"")===r.note&&Date.now()-(a.createdAt||0)<1e4)){closeSheet(),render();return}const d=voAcct(e,o.kind);d&&(r.acct=d),PB().ent.push(r),persist(),closeSheet(),render(),undoToast(T("Πέρασε: {k} {a}",{k:(pSubIc(o.kind,t)||pKind(o.kind).emoji||"")+" "+n,a:money(e.amount)})+(e.dir==="in"?" ("+T("έσοδο")+")":""),()=>{const a=PB().ent,i=a.indexOf(r);i>=0&&a.splice(i,1),persist(),render()})}function voHandle(e,o){const t=voParse(e,o);if(!(t.amount>0))return toast(T("Δεν άκουσα ποσό. Πες π.χ. «Τηλέφωνο 35 και 26».")),!1;if(!t.desc)return toast(T("Πες και τι είναι, π.χ. «Τηλέφωνο 35 και 26».")),!1;t.note=t.desc.charAt(0).toUpperCase()+t.desc.slice(1);let n=voMatch(t.desc,t.dir);if(!n&&!t.said){const r=t.dir==="in"?"out":"in",c=voMatch(t.desc,r);c&&(t.dir=r,n=c)}return n?((norm(n.sub||"")===norm(t.desc)||norm(T(pKind(n.kind).name))===norm(t.desc))&&(t.note=""),voSave(t,n),!0):(toast(T("Πού να μπει το «{d}»; Διάλεξε μία φορά, την επόμενη το ξέρω.",{d:t.desc})),pCatPicker(t.dir,(r,c)=>{voLearn(t.desc,t.dir,r,c),voSave(t,{kind:r,sub:c})},()=>voSheet(t.dir)),!0)}const VO_LANG={el:"el-GR",en:"en-US",sq:"sq-AL",bg:"bg-BG",ro:"ro-RO",de:"de-DE",it:"it-IT",es:"es-ES",fr:"fr-FR"},voSR=()=>window.SpeechRecognition||window.webkitSpeechRecognition||null;let voRec=null,voCur=null;function voSheet(e){const o={done:!1};voCur=o,openSheet({title:"🎤 "+(e==="in"?T("Πες το έσοδο"):T("Πες το έξοδο")),cancelLabel:T("Άκυρο"),saveLabel:"✓ "+T("Πέρασέ το"),saveStyle:"amber",onCancel:()=>{voStop(),pNewFlow(e)},body:`<div class="vobox"><button type="button" class="vomic" id="vo_mic" aria-label="${esc(T("Μίλα"))}">🎤</button>
      <div class="vost" id="vo_st">${voSR()?T("Μίλα τώρα…"):T("Πάτα το 🎤 του πληκτρολογίου και πες το.")}</div></div>
      <label for="vo_txt">${T("Τι άκουσα (μπορείς να το διορθώσεις)")}</label>
      <input id="vo_txt" autocomplete="off" placeholder="${esc(T("π.χ. Τηλέφωνο 35 και 26"))}">
      <p class="note">${T("Πες τι είναι και πόσο: «Τηλέφωνο 35 και 26», «ΔΕΗ 80 ευρώ», «Λαϊκή 12 και μισό μετρητά», «χθες καφές 3,50». Για έσοδο πες «έσοδο μισθός 1250».")}</p>
      <label class="toggle"><input type="checkbox" id="vo_form" ${S.settings.voiceForm?"checked":""}>${T("Να ανοίγει πρώτα η φόρμα (αλλιώς περνάει αμέσως, με «Αναίρεση»)")}</label>
      ${voSR()?`<p class="note" style="margin-top:6px">🔒 ${T("Η φωνή γίνεται κείμενο από την υπηρεσία φωνής του κινητού (θέλει διαδίκτυο). Τα ποσά και τα στοιχεία σου μένουν στο κινητό.")}</p>`:""}`,onSave:()=>{if(o.done)return"replaced";const t=val("vo_txt");return t?(voStop(),o.done=!0,voHandle(t,e)===!1&&(o.done=!1),"replaced"):(toast(T("Πες ή γράψε π.χ. «Τηλέφωνο 35 και 26».")),!1)}}),$("#vo_form").onchange=t=>{S.settings.voiceForm=t.target.checked,write()},$("#vo_mic").onclick=()=>voListen(e),voSR()?voListen(e):setTimeout(()=>{const t=$("#vo_txt");t&&t.focus()},150)}function voStop(){try{voRec&&voRec.abort()}catch{}voRec=null;const e=$("#vo_mic");e&&e.classList.remove("on")}function voListen(e){const o=voSR(),t=$("#vo_st"),n=$("#vo_txt"),r=$("#vo_mic");if(!o){n&&n.focus();return}voStop();const c=new o;voRec=c,c.lang=VO_LANG[LANG]||"el-GR",c.interimResults=!0,c.maxAlternatives=1,c.continuous=!1;let d="",a=!1;if(n){const i=()=>{a||(a=!0,voStop(),t&&(t.textContent=T("Διόρθωσε και πάτα «Πέρασέ το».")))};n.onfocus=i,n.onpointerdown=i,n.oninput=i}c.onstart=()=>{r&&r.classList.add("on"),t&&(t.textContent=T("Μίλα τώρα…"))},c.onresult=i=>{if(a)return;let l="";for(let s=i.resultIndex;s<i.results.length;s++){const u=i.results[s];u.isFinal?d+=u[0].transcript:l+=u[0].transcript}n&&(n.value=(d+" "+l).trim())},c.onerror=i=>{r&&r.classList.remove("on"),t&&(t.textContent=i.error==="not-allowed"||i.error==="service-not-allowed"?T("Δεν δόθηκε άδεια για το μικρόφωνο. Πάτα το 🎤 του πληκτρολογίου και πες το."):i.error==="network"?T("Χρειάζεται διαδίκτυο για τη φωνή. Πάτα το 🎤 του πληκτρολογίου και πες το."):i.error==="no-speech"?T("Δεν άκουσα τίποτα. Πάτα το 🎤 και ξαναπές το."):T("Πάτα το 🎤 και ξαναπές το."))},c.onend=()=>{if(voRec!==c||a)return;voRec=null,r&&r.classList.remove("on");const i=(n&&n.value||"").trim();if(d.trim()&&i){t&&(t.textContent="✓ "+i);const l=voCur;setTimeout(()=>{!l||l.done||voCur!==l||$("#vo_txt")&&$("#vo_txt").value.trim()===i&&(l.done=!0,closeSheet(),voHandle(i,e))},500)}else t&&!/Δεν|Χρειάζεται/.test(t.textContent)&&(t.textContent=T("Πάτα το 🎤 και πες το."))};try{c.start()}catch{t&&(t.textContent=T("Πάτα το 🎤 του πληκτρολογίου και πες το.")),n&&n.focus()}}const voBtnHTML0=e=>`<button type="button" class="vobtn" data-voice="${e}"><span class="vomi">🎤</span><span><b>${T("Πες το")}</b><small>${e==="in"?T("π.χ. «Μισθός 1250»"):T("π.χ. «Τηλέφωνο 35 και 26»")}</small></span></button>`,voBtnHTML=e=>voBtnHTML0(e)+(e==="out"&&typeof rcBtnHTML=="function"&&typeof RC_SHOW<"u"&&RC_SHOW?rcBtnHTML(e):"");document.addEventListener("click",e=>{const o=e.target.closest&&e.target.closest("[data-voice]");o&&(e.stopImmediatePropagation(),e.preventDefault(),voSheet(o.dataset.voice))},!0),window.addEventListener("popstate",()=>voStop()),(()=>{const e=document.createElement("style");e.textContent=`
.vobtn{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 12px;padding:12px 14px;border-radius:16px;border:2px solid color-mix(in srgb,var(--accent) 70%,var(--line));background:color-mix(in srgb,var(--accent) 16%,var(--card));color:var(--ink);text-align:left;font:inherit}
.vobtn .vomi{flex:none;width:44px;height:44px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:22px}
.vobtn b{display:block;font-size:16.5px}.vobtn small{display:block;color:var(--muted);font-size:13px;font-weight:600}
.vobox{display:flex;flex-direction:column;align-items:center;gap:8px;margin:6px 0 10px}
.vomic{width:84px;height:84px;border-radius:50%;border:0;background:var(--accent);font-size:38px;box-shadow:0 4px 14px rgba(0,0,0,.15)}
.vomic.on{animation:vopulse 1.2s infinite}@keyframes vopulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--accent) 70%,transparent)}100%{box-shadow:0 0 0 22px transparent}}
.vost{font-weight:700;color:var(--muted);text-align:center;min-height:20px}`,document.head.appendChild(e)})();const VO_TR=()=>[T("έσοδο")];function voBookOk(e){try{return e==="personal"?!0:!(typeof bkCanOpen=="function"&&!bkCanOpen(e)||isXB(e)&&xbRaw(e).tpl==="central"||typeof proFor=="function"&&!proFor(e))}catch{return!0}}function voShortcut(){try{const e=new URLSearchParams(location.search),o=e.get("do");if(!o)return;history.replaceState(null,"",location.pathname+(e.get("lang")?"?lang="+e.get("lang"):"")),voBookOk(pBookId)||setBook("personal"),o==="voice"?voSheet("out"):o==="in"||o==="out"||o==="receipt"&&!(typeof RC_SHOW<"u"&&RC_SHOW)?pNewFlow(o==="in"?"in":"out"):o==="receipt"&&typeof rcSheet=="function"?rcSheet("out"):o==="sms"&&typeof atSmsSheet=="function"&&atSmsSheet("")}catch{}}window.addEventListener("load",()=>setTimeout(voShortcut,950)),(function(){if(typeof pEntryForm!="function")return;const e=pEntryForm;pEntryForm=function(o,t,n){const r=!o&&n&&n.__fresh&&String(n.amount||"").trim()!=="",c=e.apply(this,arguments);if(r){const d=($("#shTitle")||{}).textContent,a=()=>{try{if(($("#shTitle")||{}).textContent!==d||!$("#modal").classList.contains("open"))return;clearTimeout(sheetSnapT),sheetSnap=null,sheetDirty=!0;const i=$("#sSave");i&&(i.classList.remove("idle"),i.classList.add("pulseSave"))}catch{}};a(),setTimeout(a,0),setTimeout(a,350)}return c}})();

/* 1.9.103: το πεδίο που γράφεις δεν κρύβεται ποτέ πίσω από τη μπάρα «Αποθήκευση / Επόμενο» ή το πληκτρολόγιο.
   Αφού ανοίξει (ή αλλάξει) το πληκτρολόγιο, το παράθυρο κυλά ώστε όλο το πεδίο να φαίνεται πάνω από τη μπάρα.
   Ισχύει σε κάθε φόρμα, και στις ερωτήσεις που ανοίγουν από πάνω (π.χ. «Πόσα εισπράχθηκαν», «Δεν φτάνουν τα μετρητά»). */
(function(){
  function isField(a){return a&&a.tagName&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!/^(checkbox|radio|hidden|button|submit)$/.test(a.type||"")}
  function scroller(a){let p=a.parentElement;while(p&&p!==document.body){const cs=getComputedStyle(p);if(/(auto|scroll)/.test(cs.overflowY)&&p.scrollHeight>p.clientHeight+2)return p;p=p.parentElement}return null}
  function overlays(){// οι ερωτήσεις πάνω από τη φόρμα κάθονται μέσα στο ορατό κομμάτι της οθόνης (πάνω από το πληκτρολόγιο)
    const vv=window.visualViewport;["kAsk","tbCash"].forEach(id=>{const o=document.getElementById(id);if(!o)return;
      if(vv){o.style.top=vv.offsetTop+"px";o.style.height=vv.height+"px";o.style.bottom="auto"}const c=o.firstElementChild;if(c)c.style.maxHeight=(vv?vv.height:innerHeight)-24+"px",c.style.overflowY="auto"})}
  function fix(){overlays();const a=document.activeElement;if(!isField(a))return;const sc=scroller(a);if(!sc)return;
    const vv=window.visualViewport,r=a.getBoundingClientRect(),sr=sc.getBoundingClientRect();
    let bottom=Math.min(sr.bottom,vv?vv.offsetTop+vv.height:innerHeight);
    ["kbBar","shFoot"].forEach(id=>{const x=document.getElementById(id);if(!x||x.hidden||!x.offsetHeight||getComputedStyle(x).display==="none")return;const xr=x.getBoundingClientRect();if(xr.top<bottom&&xr.bottom>sr.top+40)bottom=xr.top});
    const top=Math.max(sr.top,vv?vv.offsetTop:0)+8,lim=bottom-10;
    if(r.bottom>lim){// να φαίνεται και η ετικέτα πάνω από το πεδίο, αν χωρά
      const room=lim-top,want=Math.min(r.height+34,room);sc.scrollTop+=r.bottom-lim+Math.max(0,(room-want)/3)}
    else if(r.top<top)sc.scrollTop-=top-r.top+24}
  let t1=0;const later=()=>{clearTimeout(t1);t1=setTimeout(fix,140)};
  document.addEventListener("focusin",e=>{if(!isField(e.target))return;[120,380,750].forEach(ms=>setTimeout(fix,ms))},true);
  if(window.visualViewport){visualViewport.addEventListener("resize",later);visualViewport.addEventListener("scroll",later)}
  window.addEventListener("resize",later);
  new MutationObserver(()=>{if(document.getElementById("kAsk")||document.getElementById("tbCash"))overlays()}).observe(document.body,{childList:true});
})();

/* 1.9.104 — αλλαγή κατηγορίας/υποκατηγορίας σε κίνηση: το «Αποθήκευση» ανάβει αμέσως */
(function(){
  if(typeof pEntryForm!="function")return;
  const orig=pEntryForm;
  pEntryForm=function(t,e,n){
    const r=orig.apply(this,arguments);
    try{
      const o=Object.assign({},t||{dir:e||"out",kind:null,sub:""},n||{});
      const b=document.getElementById("shBody");
      if(b&&document.getElementById("p_cat")&&!document.getElementById("p_kv")){
        const h=document.createElement("input");h.type="hidden";h.id="p_kv";
        h.value=[o.dir||"",o.kind||"",o.sub||""].join("|");b.appendChild(h);
      }
      setTimeout(()=>{try{sheetLive()}catch{}},160);
    }catch{}
    return r;
  };
})();

/* 1.9.105 — «Σου χρωστάνε»: «Αιτιολογία» αντί για «Για τι», λεπτομέρειες με πάτημα, λογαριασμοί τράπεζας στην υπενθύμιση */
(function(){
  const TR={
    "Χωρίς αιτιολογία":{en:"No reason given",bg:"Без основание",de:"Kein Verwendungszweck",es:"Sin concepto",fr:"Sans motif",it:"Nessuna causale",ro:"Fără motiv",sq:"Pa arsye"},
    "Αρχικό ποσό":{en:"Original amount",bg:"Първоначална сума",de:"Ursprünglicher Betrag",es:"Importe inicial",fr:"Montant initial",it:"Importo iniziale",ro:"Suma inițială",sq:"Shuma fillestare"},
    "Έδωσε ήδη":{en:"Already paid",bg:"Вече платено",de:"Bereits gezahlt",es:"Ya pagado",fr:"Déjà payé",it:"Già pagato",ro:"Deja plătit",sq:"Paguar tashmë"},
    "Μένουν":{en:"Remaining",bg:"Остават",de:"Offen",es:"Pendiente",fr:"Reste",it:"Restano",ro:"Rămân",sq:"Mbeten"},
    "Πάτα πάνω σε μια οφειλή για να δεις την αιτιολογία και τις λεπτομέρειες.":{en:"Tap a debt to see the reason and details.",bg:"Докосни дълг, за да видиш основанието и подробностите.",de:"Tippe auf eine Forderung, um Verwendungszweck und Details zu sehen.",es:"Toca una deuda para ver el concepto y los detalles.",fr:"Touche une dette pour voir le motif et les détails.",it:"Tocca un debito per vedere la causale e i dettagli.",ro:"Atinge o datorie ca să vezi motivul și detaliile.",sq:"Prek një borxh për të parë arsyen dhe hollësitë."},
    "Λογαριασμός για κατάθεση στο μήνυμα":{en:"Bank account for payment in the message",bg:"Банкова сметка за плащане в съобщението",de:"Bankkonto für die Zahlung in der Nachricht",es:"Cuenta para el pago en el mensaje",fr:"Compte pour le paiement dans le message",it:"Conto per il pagamento nel messaggio",ro:"Cont pentru plată în mesaj",sq:"Llogaria për pagesë në mesazh"},
    "Διάλεξε όσους λογαριασμούς θέλεις να δει ο άλλος για να σου καταθέσει. Θα θυμάμαι την επιλογή σου.":{en:"Choose the accounts the other person should see to pay you. Your choice is remembered.",bg:"Избери сметките, които другият да види, за да ти плати. Изборът се запомня.",de:"Wähle die Konten, die die andere Person sehen soll, um dir zu zahlen. Deine Auswahl wird gemerkt.",es:"Elige las cuentas que verá la otra persona para pagarte. Se recordará tu elección.",fr:"Choisis les comptes que l'autre personne verra pour te payer. Ton choix est mémorisé.",it:"Scegli i conti che l'altra persona vedrà per pagarti. La scelta viene ricordata.",ro:"Alege conturile pe care le vede celălalt ca să te plătească. Alegerea se reține.",sq:"Zgjidh llogaritë që do të shohë tjetri për të të paguar. Zgjedhja ruhet."},
    "Μπορείς να καταθέσεις σε:":{en:"You can pay into:",bg:"Можеш да платиш по:",de:"Du kannst überweisen an:",es:"Puedes ingresar en:",fr:"Tu peux verser sur :",it:"Puoi versare su:",ro:"Poți plăti în:",sq:"Mund të paguash në:"},
    "Αποστολή":{en:"Send",bg:"Изпрати",de:"Senden",es:"Enviar",fr:"Envoyer",it:"Invia",ro:"Trimite",sq:"Dërgo"},
    "Τους λογαριασμούς τους προσθέτεις όσους θέλεις από την «🏦 Τράπεζα» κάθε ταμείου.":{en:"Add as many accounts as you like from “🏦 Bank” in each cash book.",bg:"Добавяш колкото искаш сметки от „🏦 Банка“ на всяка каса.",de:"Konten fügst du beliebig über „🏦 Bank“ in jeder Kasse hinzu.",es:"Añade las cuentas que quieras desde «🏦 Banco» de cada caja.",fr:"Ajoute autant de comptes que tu veux depuis « 🏦 Banque » de chaque caisse.",it:"Aggiungi tutti i conti che vuoi da «🏦 Banca» di ogni cassa.",ro:"Adaugi oricâte conturi din „🏦 Bancă” a fiecărei case.",sq:"Shto sa llogari të duash nga «🏦 Banka» e çdo arke."}
  };
  const tr=(k,p)=>{let s=k;if(typeof LANG!="undefined"&&LANG!=="el"){const x=TR[k];s=x?(x[LANG]||x.en):T(k)}else if(!TR[k])s=T(k);if(p)for(const a in p)s=s.split("{"+a+"}").join(p[a]);return s};
  const esc2=v=>typeof esc=="function"?esc(v):String(v);
  const day=d=>{try{return new Date(d).toLocaleDateString(LOC(),{day:"numeric",month:"long",year:"numeric"})}catch{return""}};

  const install=()=>{
  /* 1) «Για τι» → «Αιτιολογία» */
  if(typeof owForm=="function"){
    const of=owForm;
    owForm=function(){const r=of.apply(this,arguments);try{const l=document.querySelector('label[for="ow_note"]');if(l)l.textContent=T("Αιτιολογία")}catch{}return r};
  }

  /* 2) πάτημα στην οφειλή → αιτιολογία και λεπτομέρειες */
  if(typeof owSheet=="function"){
    const os=owSheet;
    owSheet=function(){
      const r=os.apply(this,arguments);
      try{
        const b=document.getElementById("shBody");if(!b)return r;
        if(b.querySelector(".owrow[data-owid]")){
          const n=document.createElement("p");n.className="note";n.style.margin="4px 2px 0";n.textContent="👆 "+tr("Πάτα πάνω σε μια οφειλή για να δεις την αιτιολογία και τις λεπτομέρειες.");
          const first=b.querySelector(".owrow[data-owid]");first.parentNode.insertBefore(n,first);
          b.querySelectorAll(".owrow[data-owid]").forEach(x=>{x.style.cursor="pointer";x.setAttribute("role","button");x.tabIndex=0});
        }
        const prev=b.onclick;
        b.onclick=ev=>{
          const row=ev.target.closest&&ev.target.closest(".owrow[data-owid]");
          if(row&&!ev.target.closest("button")){
            const o=owList().find(z=>z.id===row.dataset.owid);if(!o)return;
            const open=row.querySelector(".owdet");
            b.querySelectorAll(".owdet").forEach(d=>d.remove());
            if(open)return;
            const d=document.createElement("div");d.className="owdet";
            d.style.cssText="flex-basis:100%;margin-top:6px;padding:8px 10px;border-radius:10px;background:var(--bg,#F4F6F8);font-size:14px;line-height:1.45";
            const kv=(a,v,st)=>`<div style="display:flex;gap:10px;justify-content:space-between"><span style="color:var(--muted,#5B6B7B)">${a}</span><b style="text-align:right;${st||""}">${v}</b></div>`;
            d.innerHTML=`<div style="font-weight:700;margin-bottom:4px">📝 ${esc2(T("Αιτιολογία"))}</div><div style="white-space:pre-wrap;margin-bottom:8px">${o.note?esc2(o.note):'<i style="color:var(--muted,#5B6B7B)">'+esc2(tr("Χωρίς αιτιολογία"))+"</i>"}</div>`
              +kv(esc2(T("Από πότε")),esc2(day(o.date)))
              +kv(esc2(tr("Αρχικό ποσό")),money(+o.amount||0))
              +(+o.paid>0?kv(esc2(tr("Έδωσε ήδη")),money(+o.paid)):"")
              +kv(esc2(tr("Μένουν")),money(owLeft(o)),"color:#B91C1C");
            row.appendChild(d);
            return;
          }
          if(prev)return prev.call(b,ev);
        };
      }catch{}
      return r;
    };
  }

  /* 3) λογαριασμοί τράπεζας (όσοι θέλει ο χρήστης) μέσα στην υπενθύμιση */
  const allAccts=()=>{const out=[],seen=new Set();let ids=[];try{ids=visBooks()}catch{ids=[]}if(typeof pBookId!="undefined"&&!ids.includes(pBookId))ids.unshift(pBookId);
    for(const id of ids){let bo=null;try{bo=bookObj(id)}catch{}const L=bo&&Array.isArray(bo.accts)?bo.accts:[];
      for(const a of L){if(!a||a.id==="cash"||a.closed||!a.iban)continue;const k=tbIbanClean(a.iban);if(!k||seen.has(k))continue;seen.add(k);out.push({k,name:a.name||a.bank||"",bank:a.bank||"",holder:a.holder||"",iban:a.iban})}}
    return out};
  const acctLines=L=>L.length?"\n\n"+tr("Μπορείς να καταθέσεις σε:")+"\n"+L.map(a=>[a.holder&&T("Δικαιούχος")+": "+a.holder,a.bank,"IBAN: "+tbIbanFmt(a.iban)].filter(Boolean).join("\n")).join("\n\n"):"";
  async function shareText(t){try{if(navigator.share){await navigator.share({text:t});return}}catch(n){if(n&&n.name==="AbortError")return}try{await navigator.clipboard.writeText(t),toast(T("Το μήνυμα αντιγράφηκε· επικόλλησέ το στο Viber, στο WhatsApp ή σε SMS."))}catch{alert(t)}}
  if(typeof owRemind=="function"&&typeof tbIbanClean=="function"){
    const orr=owRemind;
    owRemind=async function(e){
      if(!e)return;
      const A=allAccts();if(!A.length)return orr.apply(this,arguments);
      const st=S.settings||(S.settings={});
      let sel=Array.isArray(st.owIbans)?st.owIbans.filter(k=>A.some(a=>a.k===k)):null;
      if(!sel)sel=[A[0].k];
      const body=()=>{const L=A.filter(a=>sel.includes(a.k));return `<p class="note" style="margin-top:0">${esc2(tr("Διάλεξε όσους λογαριασμούς θέλεις να δει ο άλλος για να σου καταθέσει. Θα θυμάμαι την επιλογή σου."))}</p>
        <label style="margin-top:4px">${esc2(tr("Λογαριασμός για κατάθεση στο μήνυμα"))}</label>
        ${A.map(a=>`<label class="toggle" style="margin:6px 0"><input type="checkbox" data-owib="${a.k}" ${sel.includes(a.k)?"checked":""}> 🏦 ${esc2(a.name||a.bank)} <span style="color:var(--muted,#5B6B7B);font-weight:600">…${a.k.slice(-4)}</span></label>`).join("")}
        <p class="note" style="margin:4px 2px 10px">${esc2(tr("Τους λογαριασμούς τους προσθέτεις όσους θέλεις από την «🏦 Τράπεζα» κάθε ταμείου."))}</p>
        <div id="ow_prev" style="white-space:pre-wrap;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);font-size:14px">${esc2(owRemindText(e)+acctLines(L))}</div>`};
      openSheet({title:"📨 "+T("Υπενθύμιση")+" · "+esc2(e.name),cancelLabel:T("Πίσω"),onCancel:owSheet,saveLabel:"📨 "+tr("Αποστολή"),saveStyle:"amber",dirtyFn:()=>!0,body:body(),
        onSave:()=>{st.owIbans=sel.slice();try{write()}catch{}const L=A.filter(a=>sel.includes(a.k));shareText(owRemindText(e)+acctLines(L));setTimeout(owSheet,60);return"replaced"}});
      const b=document.getElementById("shBody");
      b&&b.addEventListener("change",ev=>{const c=ev.target.closest&&ev.target.closest("[data-owib]");if(!c)return;sel=A.filter(a=>{const x=b.querySelector(`[data-owib="${a.k}"]`);return x&&x.checked}).map(a=>a.k);const p=document.getElementById("ow_prev");if(p)p.textContent=owRemindText(e)+acctLines(A.filter(a=>sel.includes(a.k)))});
    };
  }
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install);else install();
})();

/* 1.9.106 — «Μεταφορά από τον προηγούμενο μήνα» σε όλα τα ταμεία (εκτός Κοινοχρήστων) */
(function(){
  const TR={
    "{m}: περίσσεψαν {a}":{en:"{m}: {a} left over",bg:"{m}: остават {a}",de:"{m}: {a} übrig",es:"{m}: sobraron {a}",fr:"{m} : il reste {a}",it:"{m}: avanzati {a}",ro:"{m}: au rămas {a}",sq:"{m}: tepruan {a}"},
    "Τι να γίνει με αυτά τα χρήματα;":{en:"What should happen to this money?",bg:"Какво да стане с тези пари?",de:"Was soll mit dem Geld passieren?",es:"¿Qué hacemos con este dinero?",fr:"Que faire de cet argent ?",it:"Cosa fare con questi soldi?",ro:"Ce facem cu acești bani?",sq:"Çfarë të bëhet me këto para?"},
    "➡️ Μεταφορά σε αυτόν τον μήνα ως έσοδο":{en:"➡️ Carry into this month as income",bg:"➡️ Прехвърли в този месец като приход",de:"➡️ In diesen Monat als Einnahme übertragen",es:"➡️ Pasar a este mes como ingreso",fr:"➡️ Reporter sur ce mois comme recette",it:"➡️ Riporta in questo mese come entrata",ro:"➡️ Reportează în luna aceasta ca venit",sq:"➡️ Kaloje në këtë muaj si të ardhur"},
    "🏦 Κατάθεση σε τράπεζα":{en:"🏦 Deposit to bank",bg:"🏦 Внеси в банка",de:"🏦 Auf die Bank einzahlen",es:"🏦 Ingresar en el banco",fr:"🏦 Déposer à la banque",it:"🏦 Versa in banca",ro:"🏦 Depune la bancă",sq:"🏦 Depozito në bankë"},
    "✕ Τίποτα":{en:"✕ Nothing",bg:"✕ Нищо",de:"✕ Nichts",es:"✕ Nada",fr:"✕ Rien",it:"✕ Niente",ro:"✕ Nimic",sq:"✕ Asgjë"},
    "Να μεταφέρεται αυτόματα κάθε μήνα":{en:"Carry over automatically every month",bg:"Прехвърляй автоматично всеки месец",de:"Jeden Monat automatisch übertragen",es:"Pasar automáticamente cada mes",fr:"Reporter automatiquement chaque mois",it:"Riporta automaticamente ogni mese",ro:"Reportează automat în fiecare lună",sq:"Kaloje automatikisht çdo muaj"},
    "Φαίνεται μόνο στον μήνα. Δεν μπαίνει στις αναφορές ούτε στο αρχείο για τον λογιστή, για να μη μετρηθεί δύο φορές.":{en:"Shown only in the month. It is not added to reports or the accountant file, so it isn't counted twice.",bg:"Показва се само в месеца. Не влиза в отчетите и във файла за счетоводителя, за да не се брои два пъти.",de:"Nur im Monat sichtbar. Nicht in Berichten oder der Datei für den Steuerberater, damit nichts doppelt zählt.",es:"Solo se ve en el mes. No entra en los informes ni en el archivo para el gestor, para no contarlo dos veces.",fr:"Visible seulement dans le mois. N'entre ni dans les rapports ni dans le fichier pour le comptable, pour ne pas compter deux fois.",it:"Visibile solo nel mese. Non entra nei report né nel file per il commercialista, per non contarlo due volte.",ro:"Se vede doar în lună. Nu intră în rapoarte și nici în fișierul pentru contabil, ca să nu se numere de două ori.",sq:"Shfaqet vetëm në muaj. Nuk hyn në raporte as në skedarin për kontabilistin, që të mos numërohet dy herë."},
    "μαζί με {a} από τον προηγούμενο μήνα":{en:"including {a} from last month",bg:"включително {a} от предишния месец",de:"inkl. {a} aus dem Vormonat",es:"incluye {a} del mes anterior",fr:"dont {a} du mois précédent",it:"compresi {a} dal mese precedente",ro:"inclusiv {a} din luna trecută",sq:"përfshirë {a} nga muaji i kaluar"},
    "Υπόλοιπο {m}":{en:"Balance {m}",bg:"Остатък {m}",de:"Rest {m}",es:"Saldo {m}",fr:"Solde {m}",it:"Saldo {m}",ro:"Sold {m}",sq:"Mbetja {m}"},
    "Μεταφορά από τον προηγούμενο μήνα":{en:"Carry-over from last month",bg:"Прехвърляне от предишния месец",de:"Übertrag aus dem Vormonat",es:"Arrastre del mes anterior",fr:"Report du mois précédent",it:"Riporto dal mese precedente",ro:"Report din luna trecută",sq:"Kalim nga muaji i kaluar"},
    "Αυτόματη μεταφορά: ναι":{en:"Automatic carry-over: on",bg:"Автоматично прехвърляне: да",de:"Automatischer Übertrag: an",es:"Arrastre automático: sí",fr:"Report automatique : oui",it:"Riporto automatico: sì",ro:"Report automat: da",sq:"Kalim automatik: po"}
  };
  const tr=(k,p)=>{let s=k;if(typeof LANG!="undefined"&&LANG!=="el"){const x=TR[k];s=x?(x[LANG]||x.en):T(k)}if(p)for(const a in p)s=s.split("{"+a+"}").join(p[a]);return s};
  const e2=v=>typeof esc=="function"?esc(v):String(v);
  const ymOf=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
  const mLbl=d=>{try{return d.toLocaleDateString(LOC(),{month:"long"})+" "+d.getFullYear()}catch{return ymOf(d)}},mNom=d=>{try{return d.toLocaleDateString(LOC(),{month:"long",year:"numeric"})}catch{return ymOf(d)}};
  const isKoin=()=>{try{return isXB(pBookId)&&xbRaw(pBookId).tpl==="koin"}catch{return!1}};
  const dec=()=>{const b=PB();return b.carry&&typeof b.carry=="object"?b.carry:(b.carry={})};
  const monthEnt=s=>{const e=new Date(s.getFullYear(),s.getMonth()+1,1);return(PB().ent||[]).filter(x=>{const d=new Date(x.date);return d>=s&&d<e})};
  /* τι μπαίνει σε έναν μήνα από τον προηγούμενο */
  function carryIn(s,depth){
    if(depth>36)return 0;
    const p=new Date(s.getFullYear(),s.getMonth()-1,1),k=dec()[ymOf(s)],m=k&&k.m||(PB().carryAuto?"carry":"");
    if(m!=="carry")return 0;
    const l=left(p,depth+1);return l>.004?l:0;
  }
  function left(s,depth){const E=monthEnt(s);return rnd(pSum(E,"in")-pSum(E,"out")+carryIn(s,depth||0))}
  function monthStart(){try{const[t,e]=periodRange();if(!t||t.getDate()!==1)return null;if(e){const n=new Date(t.getFullYear(),t.getMonth()+1,1);if(+e!==+n)return null}else{const now=new Date;if(t.getMonth()!==now.getMonth()||t.getFullYear()!==now.getFullYear())return null}return t}catch{return null}}
  let pendingBank=null;

  const SEC_NAME="↪️ Μεταφορά μήνα";
  const SEC_TR={en:"↪️ Month carry-over",bg:"↪️ Прехвърляне на месеца",de:"↪️ Monatsübertrag",es:"↪️ Arrastre del mes",fr:"↪️ Report du mois",it:"↪️ Riporto del mese",ro:"↪️ Report lunar",sq:"↪️ Kalimi i muajit"};
  const install=()=>{
    if(typeof vPersonal0!="function")return;
    try{if(typeof PSEC_DEF!="undefined"&&!PSEC_DEF.includes("carry"))PSEC_DEF.unshift("carry");if(typeof PSEC_NAME!="undefined")PSEC_NAME.carry=SEC_NAME;if(typeof EN!="undefined")EN[SEC_NAME]=SEC_TR.en}catch{}
    try{const st=document.createElement("style");st.textContent=".cyx .btn{box-sizing:border-box;min-width:0!important;max-width:100%;width:100%;margin:0!important;white-space:normal;line-height:1.25;padding-left:10px;padding-right:10px}.cyx>div[style*=grid]{grid-template-columns:minmax(0,1fr)!important}.cyx .cyrow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,auto);gap:6px}";document.head.appendChild(st)}catch{}
    const orig=vPersonal0;
    vPersonal0=function(){
      try{if(typeof LANG!="undefined"&&LANG!=="el"&&window.LANGPACK&&LANGPACK[LANG]&&!LANGPACK[LANG][SEC_NAME])LANGPACK[LANG][SEC_NAME]=SEC_TR[LANG]||SEC_TR.en}catch{}
      let h=orig.apply(this,arguments);
      try{
        if(isKoin())return h;
        const s=monthStart();if(!s)return h;
        const ym=ymOf(s),p=new Date(s.getFullYear(),s.getMonth()-1,1);
        if(pendingBank&&pendingBank.ym===ym&&(PB().trf||[]).length>pendingBank.n){dec()[ym]={m:"bank"};pendingBank=null;try{persist()}catch{}}
        const k=dec()[ym],cin=carryIn(s,0),E=monthEnt(s),c=pSum(E,"in"),o=pSum(E,"out");
        if(cin>.004){
          const ncl=`<b class="in">${money0(rnd(c+cin))}</b><small class="cowk">↪️ ${e2(tr("μαζί με {a} από τον προηγούμενο μήνα",{a:money0(cin)}))}</small>`;
          const line=`<button type="button" class="cyline" data-cyx="undo" style="display:flex;gap:8px;align-items:center;width:100%;margin:8px 0 0;padding:8px 12px;border:1.5px dashed #E7B416;border-radius:12px;background:rgba(245,190,40,.08);font:inherit;font-size:13.5px;color:var(--ink);text-align:left"><span style="flex:1">↪️ ${e2(tr("Μεταφορά από τον προηγούμενο μήνα"))}: <b>+${money0(cin)}</b>${PB().carryAuto?` · <small style="color:var(--muted,#5B6B7B)">${e2(tr("Αυτόματη μεταφορά: ναι"))}</small>`:""}</span><u style="color:#2468B5;font-weight:700">${e2(T("Αλλαγή"))}</u></button>`;
          {const j=h.indexOf('<div class="twobtn" style="padding:10px 0 0">');if(j>=0)h=h.slice(0,j)+line+h.slice(j)}
          h=h.replace(/<b class="in">[^<]*<\/b>/,ncl);
          const b=rnd(c+cin-o);
          h=h.replace(/(<i class="pdot b"><\/i>[^<]*<\/span>)<b style="color:[^"]*">[^<]*<\/b>/,`$1<b style="color:${b<0?"var(--red)":"#2468B5"}">${money0(b)}</b>`);
        }
        const pl=left(p,0),hasPrev=monthEnt(p).length>0||carryIn(p,0)>0;
        if((k&&k.m==="ask"||!k&&!PB().carryAuto)&&pl>.004&&hasPrev){
          const card=`<div class="cyx" style="margin:0;padding:12px;box-sizing:border-box;max-width:100%;border:1.5px solid #E7B416;border-radius:14px;background:rgba(245,190,40,.10)">
            <div style="font-weight:800;font-size:15.5px">↪️ ${e2(tr("{m}: περίσσεψαν {a}",{m:mNom(p),a:money0(pl)}))}</div>
            <div style="font-size:13.5px;color:var(--muted,#5B6B7B);margin:2px 0 8px">${e2(tr("Τι να γίνει με αυτά τα χρήματα;"))}</div>
            <div style="display:grid;gap:6px">
              <button type="button" class="btn softin" data-cyx="carry" style="width:100%">${e2(tr("➡️ Μεταφορά σε αυτόν τον μήνα ως έσοδο"))}</button>
              <div class="cyrow"><button type="button" class="btn ghost" data-cyx="bank">${e2(tr("🏦 Κατάθεση σε τράπεζα"))}</button><button type="button" class="btn ghost" data-cyx="no">${e2(tr("✕ Τίποτα"))}</button></div>
            </div>
            <label class="toggle" style="margin:8px 0 0"><input type="checkbox" data-cyx="auto" ${PB().carryAuto?"checked":""}>${e2(tr("Να μεταφέρεται αυτόματα κάθε μήνα"))}</label>
            <p class="note" style="margin:4px 2px 0">${e2(tr("Φαίνεται μόνο στον μήνα. Δεν μπαίνει στις αναφορές ούτε στο αρχείο για τον λογιστή, για να μη μετρηθεί δύο φορές."))}</p></div>`;
          const i=h.indexOf("\u0000S:");
          h=i>=0?h.slice(0,i)+"\u0000S:carry\u0000"+card+h.slice(i):h;
        }
        /* «Καθαρή εικόνα» του τρέχοντος μήνα */
        try{
          if(typeof pNetPer!="undefined"&&pNetPer==="m"){
            const now=new Date,cs=new Date(now.getFullYear(),now.getMonth(),1),cn=carryIn(cs,0);
            if(cn>.004){
              const smp=money(1234.5),m=smp.match(/1(\D?)234(\D)5/),gs=m?m[1]:".",ds=m?m[2]:",";
              const parse=t=>{let x=t.replace(/\s/g,"");if(gs)x=x.split(gs.replace(/\s/,"")||"\u0000").join("");x=x.replace(ds,".").replace(/[^\d.\-−]/g,"").replace("−","-");return+x};
              h=h.replace(/(<div class="kv tap" data-act="pNetList" data-v="in"[^>]*>[\s\S]*?<\/div>)/,`$1<div class="kv"><span>↪️ ${e2(tr("Μεταφορά από τον προηγούμενο μήνα"))}</span><b class="money">+ ${money(cn)}</b></div>`);
              h=h.replace(/(<div class="kv pbig"><span>[^<]*<\/span>)<b style="color:[^"]*">([^<]*)<\/b>/,(all,a,v)=>{const n=parse(v);if(isNaN(n))return all;const L=rnd(n+cn);return `${a}<b style="color:${L<0?"var(--red)":"var(--green)"}">${money(L)}</b>`});
            }
          }
        }catch{}
      }catch(err){}
      return h;
    };
    document.addEventListener("click",ev=>{
      const t=ev.target.closest&&ev.target.closest("[data-cyx]");if(!t||t.tagName==="INPUT")return;
      ev.preventDefault();ev.stopPropagation();
      const s=monthStart();if(!s)return;const ym=ymOf(s),p=new Date(s.getFullYear(),s.getMonth()-1,1),a=t.dataset.cyx;
      if(a==="carry"||a==="no"){dec()[ym]={m:a};persist();render();return}
      if(a==="undo"){dec()[ym]={m:"ask"};persist();render();return}
      if(a==="bank"){
        if(typeof tbTrfForm!="function")return;
        if(typeof isPro=="function"&&!isPro()&&typeof proGate=="function"&&!proGate("books"))return;
        pendingBank={ym,n:(PB().trf||[]).length};
        const amt=left(p,0);tbTrfForm("dep");
        setTimeout(()=>{const x=document.getElementById("tt_a"),n=document.getElementById("tt_n");
          if(x){x.value=String(amt).replace(".",",");x.dispatchEvent(new Event("input",{bubbles:true}))}
          if(n&&!n.value){n.value=tr("Υπόλοιπο {m}",{m:mLbl(p)});n.dispatchEvent(new Event("input",{bubbles:true}))}},80);
      }
    },!0);
    document.addEventListener("change",ev=>{
      const t=ev.target.closest&&ev.target.closest('input[data-cyx="auto"]');if(!t)return;
      PB().carryAuto=!!t.checked;{const s0=monthStart();if(s0&&t.checked){const d=dec(),y=ymOf(s0);if(d[y]&&d[y].m==="ask")d[y]={m:"carry"}}}persist();render();
    },!0);
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install);else install();
})();


/* 1.9.121 — «Έσοδα» / «Έξοδα» ›: τελευταίες καταχωρήσεις από ΟΛΟΥΣ τους μήνες (κατά σειρά καταχώρησης),
   για να βρίσκεις μια κίνηση που μπήκε με ημερομηνία παλιού μήνα */
(function(){
  const TR={
    "🕘 Τελευταίες καταχωρήσεις · όλοι οι μήνες":{en:"🕘 Latest entries · all months",bg:"🕘 Последни записи · всички месеци",de:"🕘 Neueste Einträge · alle Monate",es:"🕘 Últimos registros · todos los meses",fr:"🕘 Dernières saisies · tous les mois",it:"🕘 Ultime registrazioni · tutti i mesi",ro:"🕘 Ultimele înregistrări · toate lunile",sq:"🕘 Regjistrimet e fundit · të gjithë muajt"},
    "Με τη σειρά που τις έγραψες, ακόμα κι αν έχουν ημερομηνία άλλου μήνα. Πάτα μία για διόρθωση ή σβήσιμο.":{en:"In the order you entered them, even if dated in another month. Tap one to fix or delete it.",bg:"По реда на въвеждане, дори с дата от друг месец. Докосни, за да коригираш или изтриеш.",de:"In der Reihenfolge der Eingabe, auch mit Datum eines anderen Monats. Tippen zum Korrigieren oder Löschen.",es:"En el orden en que los escribiste, aunque tengan fecha de otro mes. Toca uno para corregirlo o borrarlo.",fr:"Dans l'ordre de saisie, même datées d'un autre mois. Touche pour corriger ou supprimer.",it:"Nell'ordine di inserimento, anche con data di un altro mese. Tocca per correggere o eliminare.",ro:"În ordinea introducerii, chiar dacă au data altei luni. Atinge pentru corectare sau ștergere.",sq:"Sipas radhës që i shkrove, edhe me datë të një muaji tjetër. Prek për ta korrigjuar ose fshirë."},
    "άλλος μήνας":{en:"other month",bg:"друг месец",de:"anderer Monat",es:"otro mes",fr:"autre mois",it:"altro mese",ro:"altă lună",sq:"muaj tjetër"},
    "γράφτηκε":{en:"entered",bg:"въведено",de:"erfasst",es:"anotado",fr:"saisi",it:"inserito",ro:"introdus",sq:"shkruar"},
    "Όλοι οι μήνες":{en:"All months",bg:"Всички месеци",de:"Alle Monate",es:"Todos los meses",fr:"Tous les mois",it:"Tutti i mesi",ro:"Toate lunile",sq:"Të gjithë muajt"},
    "🕘 Καταχωρήσεις με ημερομηνία":{en:"🕘 Entries dated",bg:"🕘 Записи с дата",de:"🕘 Einträge vom",es:"🕘 Registros con fecha",fr:"🕘 Saisies datées",it:"🕘 Registrazioni con data",ro:"🕘 Înregistrări din",sq:"🕘 Regjistrime me datë"},
    "Δεν υπάρχει καταχώρηση με ημερομηνία αυτού του μήνα.":{en:"No entry dated in this month.",bg:"Няма запис с дата от този месец.",de:"Kein Eintrag mit Datum in diesem Monat.",es:"No hay registros con fecha de este mes.",fr:"Aucune saisie datée de ce mois.",it:"Nessuna registrazione con data di questo mese.",ro:"Nicio înregistrare din această lună.",sq:"Asnjë regjistrim me datë në këtë muaj."}
  };
  const RCM={in:"",out:""};
  const ymOf=v=>{const t=new Date(v);return isNaN(t)?"":t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")};
  const mLbl=ym=>{try{const[y,m]=ym.split("-").map(Number),s=new Date(y,m-1,1).toLocaleDateString(LOC(),{month:"long",year:"numeric"});return s.charAt(0).toUpperCase()+s.slice(1)}catch{return ym}};
  const tr=k=>{try{if(typeof LANG!="undefined"&&LANG!=="el"){const x=TR[k];return x?(x[LANG]||x.en):T(k)}}catch{}return k};
  const d=v=>{try{return new Date(v).toLocaleDateString(LOC(),{day:"numeric",month:"numeric",year:"2-digit"})}catch{return""}};
  const install=()=>{
    if(typeof vPersonal0!="function"||vPersonal0.__rc)return;
    const o=vPersonal0;
    vPersonal0=function(){
      let h=o.apply(this,arguments);
      try{
        if(typeof pf=="undefined"||!pf||!pf.dir)return h;
        const dir=pf.dir,[r0,r1]=periodRange();
        const A=(PB().ent||[]).filter(e=>!e.del&&(dir==="in")===pIn(e)),ms=[...new Set(A.map(e=>ymOf(e.date)).filter(Boolean))].sort().reverse(),sel=ms.includes(RCM[dir])?RCM[dir]:"";
        const L=A.filter(e=>!sel||ymOf(e.date)===sel).sort((a,b)=>(b.createdAt||+new Date(b.date)||0)-(a.createdAt||+new Date(a.date)||0)).slice(0,sel?300:12);
        if(!A.length)return h;
        const out=e=>{const t=new Date(e.date);return(r0&&t<r0)||(r1&&t>=r1)};
        const box=`<div class="panel" style="margin:10px 0 0;padding:10px 12px"><div style="font-weight:800">${esc(sel?tr("🕘 Καταχωρήσεις με ημερομηνία")+" "+mLbl(sel):tr("🕘 Τελευταίες καταχωρήσεις · όλοι οι μήνες"))}</div>
          ${ms.length>1?`<select data-rcm="${dir}" aria-label="${esc(tr("Όλοι οι μήνες"))}" style="width:100%;margin:6px 0 4px;padding:9px 10px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;font-size:15px;font-weight:700"><option value="">${esc(tr("Όλοι οι μήνες"))}</option>${ms.map(m=>`<option value="${m}" ${m===sel?"selected":""}>${esc(mLbl(m))}</option>`).join("")}</select>`:""}
          <p class="note" style="margin:2px 0 6px">${esc(tr("Με τη σειρά που τις έγραψες, ακόμα κι αν έχουν ημερομηνία άλλου μήνα. Πάτα μία για διόρθωση ή σβήσιμο."))}</p>${L.length?"":`<p class="note">${esc(tr("Δεν υπάρχει καταχώρηση με ημερομηνία αυτού του μήνα."))}</p>`}
          ${L.map(e=>{let nm="";try{nm=pKName(e.kind)}catch{}return`<button type="button" data-rcent="${esc(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 2px;border:0;border-top:1px solid var(--line);background:none;font:inherit;color:var(--ink);text-align:left">
            <span style="flex:1;min-width:0"><b style="font-size:14.5px">${esc(d(e.date))}${e.sub?" · "+esc(e.sub):""}</b>${out(e)?` <small style="display:inline-block;padding:1px 6px;border-radius:999px;background:rgba(245,190,40,.25);color:#8A5A00;font-weight:800">⚠ ${esc(tr("άλλος μήνας"))}</small>`:""}
            <small style="display:block;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc([nm,e.note].filter(Boolean).join(" · "))}${e.createdAt?" · ✍️ "+esc(tr("γράφτηκε"))+" "+esc(d(e.createdAt)):""}</small></span>
            <b style="color:${dir==="in"?"var(--green)":"var(--red)"};white-space:nowrap">${dir==="in"?"+":"−"}${money(e.amount)}</b> <span style="color:var(--muted)">✏️</span></button>`}).join("")}</div>`;
        const i=h.indexOf('<div class="twobtn" style="padding:10px 0 0">'),j=i>=0?h.indexOf("</div>",i):-1;
        h=j>=0?h.slice(0,j+6)+box+h.slice(j+6):h+box;
      }catch{}
      return h;
    };
    vPersonal0.__rc=1;
  };
  document.addEventListener("change",ev=>{const s=ev.target.closest&&ev.target.closest("[data-rcm]");if(!s)return;RCM[s.dataset.rcm]=s.value;const y=window.scrollY;try{render()}catch{}requestAnimationFrame(()=>{const n=document.querySelector(`[data-rcm="${s.dataset.rcm}"]`);n?n.scrollIntoView({block:"start"}):window.scrollTo(0,y)})},!0);
  document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-rcent]");if(!b)return;ev.preventDefault();ev.stopPropagation();const e=(PB().ent||[]).find(x=>x.id===b.dataset.rcent);e&&pEntryForm(e,e.dir)},!0);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install);else install();
})();

/* 1.9.124 — φόρμα κίνησης: ποσό με κόμμα, «Εξόφληση υπολοίπου» μέσα σε είσπραξη κοινοχρήστων, «Αποθήκευση» που δεν μοιάζει κλειδωμένο */
(function(){
  try{const s=document.createElement("style");s.textContent=".btn.idle{opacity:.62!important;filter:none!important}";document.head.appendChild(s)}catch{}
  const TR={"💶 Εξόφληση υπολοίπου {c}: {a}":{en:"💶 Pay remaining balance {c}: {a}",bg:"💶 Плати остатъка {c}: {a}",de:"💶 Restbetrag begleichen {c}: {a}",es:"💶 Pagar saldo pendiente {c}: {a}",fr:"💶 Régler le solde {c} : {a}",it:"💶 Salda il residuo {c}: {a}",ro:"💶 Achită restul {c}: {a}",sq:"💶 Paguaj mbetjen {c}: {a}"},
    "Αυτή είναι μια πληρωμή που έχει ήδη καταχωρηθεί. Για νέα είσπραξη πάτα το κουμπί παραπάνω.":{en:"This payment is already recorded. For a new payment use the button above.",bg:"Това плащане вече е записано. За ново плащане използвай бутона отгоре.",de:"Diese Zahlung ist bereits erfasst. Für eine neue Zahlung den Knopf oben benutzen.",es:"Este pago ya está registrado. Para un pago nuevo usa el botón de arriba.",fr:"Ce paiement est déjà enregistré. Pour un nouveau paiement, utilise le bouton ci-dessus.",it:"Questo pagamento è già registrato. Per un nuovo pagamento usa il pulsante sopra.",ro:"Această plată este deja înregistrată. Pentru o plată nouă folosește butonul de mai sus.",sq:"Kjo pagesë është regjistruar tashmë. Për pagesë të re përdor butonin sipër."}};
  const tr=(k,p)=>{let s=k;try{if(typeof LANG!="undefined"&&LANG!=="el"){const x=TR[k];s=x?(x[LANG]||x.en):k}}catch{}if(p)for(const a in p)s=s.split("{"+a+"}").join(p[a]);return s};
  const install=()=>{
    if(typeof pEntryForm!="function"||pEntryForm.__p124)return;
    const o=pEntryForm;
    pEntryForm=function(e){
      const r=o.apply(this,arguments);
      try{
        const am=document.getElementById("p_amount");
        if(am&&/^\d+\.\d{1,2}$/.test(am.value))am.value=(+am.value).toFixed(2).replace(".",",");
        if(e&&e.id&&e.kind==="kapt"&&typeof isXB=="function"&&isXB(pBookId)&&xbRaw(pBookId).tpl==="koin"){
          const t=pBookId,a=kData(t).apts.find(x=>norm(x.code)===norm(e.sub||""));
          const ow=a?kOwe(t,a.id):0;
          if(a&&ow>.004){
            const b=document.getElementById("shBody"),w=document.createElement("div");
            w.innerHTML=`<button type="button" class="btn amber" id="p_payrest" style="width:100%;margin:0 0 6px">${esc(tr("💶 Εξόφληση υπολοίπου {c}: {a}",{c:a.code,a:money(ow)}))}</button><p class="note" style="margin:0 2px 12px">${esc(tr("Αυτή είναι μια πληρωμή που έχει ήδη καταχωρηθεί. Για νέα είσπραξη πάτα το κουμπί παραπάνω."))}</p>`;
            b&&b.insertBefore(w,b.firstChild);
            document.getElementById("p_payrest").onclick=()=>{const L=kData(t).issues.filter(i=>kRowOwe(i,a.id)>.004).sort((x,y)=>String(x.ym).localeCompare(String(y.ym)));if(!L.length)return;closeSheet();kPay(t,L[0],a.id,()=>kAptCard(t,a.id));setTimeout(()=>{const x=document.getElementById("kq_a");x&&(x.value=String(ow).replace(".",","))},40)};
          }
        }
      }catch{}
      return r;
    };
    pEntryForm.__p124=1;
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install);else install();
})();

/* 1.9.135 — Ρυθμίσεις: «📤 Στείλε την εφαρμογή σε κάποιον» (κοινός κανόνας GlenApps), με κίτρινη τελεία μέχρι να το δεις */
(()=>{
  const TRS={
    "Στείλε την εφαρμογή σε κάποιον":{en:"Send the app to someone",bg:"Изпрати приложението на някого",de:"App an jemanden senden",es:"Enviar la app a alguien",fr:"Envoyer l'appli à quelqu'un",it:"Invia l'app a qualcuno",ro:"Trimite aplicația cuiva",sq:"Dërgoja aplikacionin dikujt"},
    "με Viber, WhatsApp, μήνυμα ή email":{en:"by Viber, WhatsApp, text or email",bg:"с Viber, WhatsApp, SMS или имейл",de:"per Viber, WhatsApp, SMS oder E-Mail",es:"por Viber, WhatsApp, SMS o correo",fr:"par Viber, WhatsApp, SMS ou e-mail",it:"con Viber, WhatsApp, SMS o email",ro:"prin Viber, WhatsApp, SMS sau e-mail",sq:"me Viber, WhatsApp, SMS ose email"},
    "Στείλε":{en:"Send",bg:"Изпрати",de:"Senden",es:"Enviar",fr:"Envoyer",it:"Invia",ro:"Trimite",sq:"Dërgo"},
    "Αντιγραφή συνδέσμου":{en:"Copy link",bg:"Копирай връзката",de:"Link kopieren",es:"Copiar enlace",fr:"Copier le lien",it:"Copia link",ro:"Copiază linkul",sq:"Kopjo lidhjen"},
    "Ο σύνδεσμος αντιγράφηκε.":{en:"Link copied.",bg:"Връзката е копирана.",de:"Link kopiert.",es:"Enlace copiado.",fr:"Lien copié.",it:"Link copiato.",ro:"Link copiat.",sq:"Lidhja u kopjua."},
    "Ο άλλος ανοίγει τον σύνδεσμο και την εγκαθιστά στο κινητό του, όπως κάθε εφαρμογή. Ξεκινά δωρεάν, με δικά του, άδεια στοιχεία: τα δικά σου δεν στέλνονται ποτέ.":{en:"The other person opens the link and installs it on their phone like any app. It starts free, with their own empty data: yours is never sent.",bg:"Другият отваря връзката и я инсталира на телефона си като всяко приложение. Започва безплатно, със собствени празни данни: твоите никога не се изпращат.",de:"Die andere Person öffnet den Link und installiert die App wie jede andere. Sie startet kostenlos mit eigenen, leeren Daten: deine werden nie gesendet.",es:"La otra persona abre el enlace y la instala en su móvil como cualquier app. Empieza gratis, con sus propios datos vacíos: los tuyos nunca se envían.",fr:"L'autre personne ouvre le lien et l'installe sur son téléphone comme toute appli. Elle démarre gratuitement, avec ses propres données vides : les tiennes ne sont jamais envoyées.",it:"L'altra persona apre il link e la installa sul telefono come ogni app. Parte gratis, con i propri dati vuoti: i tuoi non vengono mai inviati.",ro:"Celălalt deschide linkul și o instalează pe telefon ca orice aplicație. Pornește gratuit, cu propriile date goale: ale tale nu se trimit niciodată.",sq:"Tjetri hap lidhjen dhe e instalon në telefon si çdo aplikacion. Fillon falas, me të dhënat e veta bosh: tuajat nuk dërgohen kurrë."},
    "Ό,τι είναι Pro το ξεκλειδώνει ο καθένας με το δικό του κλειδί. Το δικό σου κλειδί δεν μεταφέρεται.":{en:"Pro features are unlocked by each person with their own key. Your key is not transferred.",bg:"Pro всеки отключва със собствен ключ. Твоят ключ не се прехвърля.",de:"Pro schaltet jede Person mit ihrem eigenen Schlüssel frei. Dein Schlüssel wird nicht übertragen.",es:"Lo Pro lo desbloquea cada uno con su propia clave. Tu clave no se transfiere.",fr:"Le Pro se déverrouille avec la clé de chacun. Ta clé n'est pas transférée.",it:"Le funzioni Pro si sbloccano con la propria chiave. La tua chiave non viene trasferita.",ro:"Pro se deblochează cu cheia fiecăruia. Cheia ta nu se transferă.",sq:"Pro e zhbllokon secili me çelësin e vet. Çelësi yt nuk transferohet."}
  };
  const tr=s=>{try{const L=typeof LANG!=="undefined"?LANG:"el";return L==="el"?s:(TRS[s]&&TRS[s][L])||T(s)}catch{return s}};
  const SEEN=()=>(typeof KEY!=="undefined"?KEY:"tameia")+"-seen-sendapp",seen=()=>{try{return localStorage.getItem(SEEN())==="1"}catch{return!0}},mark=()=>{try{localStorage.setItem(SEEN(),"1")}catch{}};
  const url=()=>"https://tameia.glenapps.gr/?apo=stalthike";
  const msg=()=>T("Δοκίμασε τα Ταμεία: προσωπικά, εταιρεία, κοινόχρηστα πολυκατοικίας και όσα ταμεία θέλεις, σε μία εφαρμογή. Ο πρώτος μήνας είναι δωρεάν.");
  function gearDot(){try{const g=document.getElementById("gearBtn");if(!g)return;if(!seen()){if(!g.querySelector(".newdot")){const d=document.createElement("span");d.className="newdot";g.appendChild(d)}if(!g.classList.contains("hasnew")){g.classList.add("hasnew");g.dataset.sadot="1"}}else if(g.dataset.sadot){delete g.dataset.sadot;if(!g.dataset.fpdot)g.classList.remove("hasnew")}}catch{}}
  function sheet(){mark();gearDot();const u=url(),m=msg(),full=m+"\n"+u,enc=encodeURIComponent(full);
    openSheet({title:"📤 "+tr("Στείλε την εφαρμογή σε κάποιον"),cancelLabel:T("Πίσω"),onCancel:()=>settingsSheet(),body:`
      <p class="note" style="margin-top:0">${esc(tr("Ο άλλος ανοίγει τον σύνδεσμο και την εγκαθιστά στο κινητό του, όπως κάθε εφαρμογή. Ξεκινά δωρεάν, με δικά του, άδεια στοιχεία: τα δικά σου δεν στέλνονται ποτέ."))}</p>
      <div class="panel" style="padding:10px 12px;margin:8px 0;word-break:break-word"><b>${esc(u)}</b></div>
      ${navigator.share?`<button type="button" class="btn amber" id="sa_share" style="width:100%">📤 ${esc(tr("Στείλε"))}</button>`:""}
      <div class="twobtn" style="margin-top:8px"><a class="btn ghost" href="viber://forward?text=${enc}" style="border:1.5px solid var(--line);text-align:center">Viber</a><a class="btn ghost" href="https://wa.me/?text=${enc}" target="_blank" rel="noopener" style="border:1.5px solid var(--line);text-align:center">WhatsApp</a></div>
      <div class="twobtn" style="margin-top:8px"><a class="btn ghost" href="sms:?body=${enc}" style="border:1.5px solid var(--line);text-align:center">💬 ${esc(T("Μήνυμα"))}</a><a class="btn ghost" href="mailto:?subject=${encodeURIComponent(T("Ταμεία"))}&body=${enc}" style="border:1.5px solid var(--line);text-align:center">✉️ Email</a></div>
      <button type="button" class="btn ghost" id="sa_copy" style="width:100%;margin-top:8px;border:1.5px solid var(--line)">📋 ${esc(tr("Αντιγραφή συνδέσμου"))}</button>
      <p class="note" style="margin-top:10px">⭐ ${esc(tr("Ό,τι είναι Pro το ξεκλειδώνει ο καθένας με το δικό του κλειδί. Το δικό σου κλειδί δεν μεταφέρεται."))}</p>`});
    const s=document.getElementById("sa_share");s&&(s.onclick=async()=>{try{await navigator.share({title:T("Ταμεία"),text:m,url:u})}catch{}});
    const c=document.getElementById("sa_copy");c&&(c.onclick=async()=>{try{await navigator.clipboard.writeText(full);toast(tr("Ο σύνδεσμος αντιγράφηκε."))}catch{prompt("",u)}});
  }
  window.sendAppSheet=sheet;
  function install(){gearDot();if(typeof settingsSheet!="function"||settingsSheet.__sa)return;const o=settingsSheet;settingsSheet=function(){const r=o.apply(this,arguments);try{const b=document.getElementById("shBody"),ref=b&&(b.querySelector('[data-act="efmApps"]')||b.querySelector('[data-act="about"]'));if(ref&&typeof setRow=="function"&&!b.querySelector("[data-saopen]")){const w=document.createElement("div");w.innerHTML=setRow("__sa","📤",tr("Στείλε την εφαρμογή σε κάποιον"),tr("με Viber, WhatsApp, μήνυμα ή email"));const row=w.firstElementChild;if(row){row.removeAttribute("data-act");row.dataset.saopen="1";row.style.cursor="pointer";if(!seen()){const d=document.createElement("span");d.className="newdot";row.appendChild(d)}ref.parentNode.insertBefore(row,ref)}}}catch{}return r};settingsSheet.__sa=1}
  document.addEventListener("click",ev=>{const x=ev.target.closest&&ev.target.closest("[data-saopen]");if(!x)return;ev.preventDefault();ev.stopPropagation();sheet()},!0);
  const obs=()=>{const g=document.getElementById("gearBtn");if(!g)return!1;try{new MutationObserver(gearDot).observe(g,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]})}catch{}return!0};obs()||document.addEventListener("DOMContentLoaded",obs);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(install,0));else setTimeout(install,0);
})();


/* 1.9.137 — (α) η «Αποθήκευση» δεν κρύβεται μετά από επιλογή ημερομηνίας/ώρας· (β) στα Κοινόχρηστα τα «＋ Έσοδο / ＋ Έξοδο» πάνω πάνω */
(()=>{
  const isTxt=e=>!!e&&(e.tagName==="TEXTAREA"||e.tagName==="INPUT"&&/^(text|search|email|tel|number|url|password|)$/.test(e.type||"")&&!e.readOnly);
  const refresh=()=>[60,250,600].forEach(n=>setTimeout(()=>{try{const a=document.activeElement;if(!isTxt(a)){document.body.classList.remove("typing","kbon");const k=document.getElementById("kbBar");k&&(k.hidden=!0)}updateKbBar();updateStickBar();fitViewport()}catch{}},n));
  document.addEventListener("pointerdown",ev=>{const x=ev.target.closest&&ev.target.closest("[data-datefor],[data-clockfor],[data-clearfor],select,#modal input[type=date],#modal input[type=time]");if(!x)return;const a=document.activeElement;if(isTxt(a)&&a!==x){try{a.blur()}catch{}}refresh()},!0);
  document.addEventListener("change",ev=>{const t=ev.target;if(t&&t.matches&&t.matches('#modal input[type=date],#modal input[type=time],#modal select'))refresh()},!0);
  window.addEventListener("focus",refresh);document.addEventListener("visibilitychange",()=>{document.hidden||refresh()});
  const install=()=>{
    if(typeof vPersonal0!="function"||vPersonal0.__ka)return;const o=vPersonal0;
    vPersonal0=function(){let h=o.apply(this,arguments);try{if(isXB(pBookId)&&xbRaw(pBookId).tpl==="koin"){const m='<div class="twobtn" style="padding:10px 0 0">',i=h.indexOf(m),j=i>=0?h.indexOf("</div>",i):-1;j>=0&&(h=h.slice(0,i)+h.slice(j+6))}}catch{}return h};vPersonal0.__ka=1;
    if(typeof koinPanelHTML=="function"&&!koinPanelHTML.__ka){const k=koinPanelHTML;koinPanelHTML=function(){let h=k.apply(this,arguments);try{const m='⚙️</button></div>',i=h.indexOf(m);i>=0&&(h=h.slice(0,i+m.length)+`<div class="twobtn kaddtop" style="margin:10px 0 4px"><button class="btn softin" data-act="pNew" data-dir="in">+ ${T("Έσοδο")}</button><button class="btn softout" data-act="pNew" data-dir="out">+ ${T("Έξοδο")}</button></div>`+h.slice(i+m.length))}catch{}return h};koinPanelHTML.__ka=1}
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(install,0));else setTimeout(install,0);
})();

/* 1.9.138 — η «Καταχώρηση» κρυβόταν όσο έμενε «επιλεγμένο» το πεδίο ημερομηνίας/ώρας μετά το ημερολόγιο του κινητού: η μπάρα πληκτρολογίου ισχύει μόνο για πεδία κειμένου */
(()=>{const txt=e=>!!e&&(e.tagName==="TEXTAREA"||e.tagName==="INPUT"&&/^(text|search|email|tel|number|url|password|)$/.test(e.type||"")&&!e.readOnly);
 const fix=()=>{try{const a=document.activeElement;if(!txt(a)){document.body.classList.remove("kbon");const k=document.getElementById("kbBar");k&&(k.hidden=!0)}}catch{}};
 const W=()=>{if(typeof updateKbBar!="function"||updateKbBar.__dt)return;const o=updateKbBar;updateKbBar=function(){const r=o.apply(this,arguments);fix();return r};updateKbBar.__dt=1};
 W();document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",W);
 document.addEventListener("change",ev=>{const t=ev.target;if(t&&t.tagName==="INPUT"&&/^(date|time|datetime-local|month)$/.test(t.type)&&t.closest("#modal")){setTimeout(()=>{try{document.activeElement===t&&t.blur()}catch{}fix()},50)}},!0);
 document.addEventListener("focusin",ev=>{const t=ev.target;if(t&&t.tagName==="INPUT"&&!txt(t))setTimeout(fix,0)},!0);
 document.addEventListener("focusout",()=>setTimeout(fix,80),!0);
})();

/* 1.9.139 — (α) «📤 Στείλε» σε κάθε εφαρμογή μέσα στο «Οι εφαρμογές μας»· (β) όποιος ανοίγει σύνδεσμο που του στάλθηκε βλέπει «Κάνε εγκατάσταση» */
(()=>{
  const TR={
    "Στείλε":{en:"Send",bg:"Изпрати",de:"Senden",es:"Enviar",fr:"Envoyer",it:"Invia",ro:"Trimite",sq:"Dërgo"},
    "Ο σύνδεσμος αντιγράφηκε.":{en:"Link copied.",bg:"Връзката е копирана.",de:"Link kopiert.",es:"Enlace copiado.",fr:"Lien copié.",it:"Link copiato.",ro:"Link copiat.",sq:"Lidhja u kopjua."},
    "Κάνε εγκατάσταση":{en:"Install it",bg:"Инсталирай го",de:"Installieren",es:"Instálala",fr:"Installe-la",it:"Installala",ro:"Instaleaz-o",sq:"Instaloje"},
    "Κάποιος σου έστειλε τα Ταμεία. Κάνε εγκατάσταση για να ανοίγουν με ένα πάτημα από την αρχική οθόνη, σαν κανονική εφαρμογή, και να δουλεύουν και χωρίς σύνδεση.":{en:"Someone sent you Ταμεία. Install it to open it with one tap from the home screen, like a normal app, and use it offline too.",bg:"Някой ти изпрати Ταμεία. Инсталирай, за да се отваря с едно докосване от началния екран и да работи и без връзка.",de:"Jemand hat dir Ταμεία geschickt. Installiere die App, damit sie mit einem Tippen vom Startbildschirm startet und auch offline läuft.",es:"Alguien te envió Ταμεία. Instálala para abrirla con un toque desde la pantalla de inicio y usarla sin conexión.",fr:"Quelqu'un t'a envoyé Ταμεία. Installe-la pour l'ouvrir d'un geste depuis l'écran d'accueil et l'utiliser hors ligne.",it:"Qualcuno ti ha inviato Ταμεία. Installala per aprirla con un tocco dalla schermata iniziale e usarla anche offline.",ro:"Cineva ți-a trimis Ταμεία. Instaleaz-o ca să se deschidă cu o atingere de pe ecranul principal și să meargă și offline.",sq:"Dikush të dërgoi Ταμεία. Instaloje që të hapet me një prekje nga ekrani kryesor dhe të punojë edhe pa lidhje."},
    "Αργότερα":{en:"Later",bg:"По-късно",de:"Später",es:"Más tarde",fr:"Plus tard",it:"Più tardi",ro:"Mai târziu",sq:"Më vonë"}
  };
  const tr=s=>{try{const L=typeof LANG!=="undefined"?LANG:"el";return L==="el"?s:(TR[s]&&TR[s][L])||T(s)}catch{return s}};
  const tag=u=>{try{const x=new URL(u);if(!/(\.glenapps\.gr|aglentzakis-dot\.github\.io)$/.test(x.hostname))return u;x.searchParams.set("apo","stalthike");return x.toString()}catch{return u}};
  async function send(name,text,u){const full=(text?name+": "+text:name)+"\n"+u;try{if(navigator.share){await navigator.share({title:name,text:text?name+": "+text:name,url:u});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(full);toast(tr("Ο σύνδεσμος αντιγράφηκε."))}catch{prompt("",u)}}
  function deco(root){(root||document).querySelectorAll(".efm-page .efm-card").forEach(c=>{if(c.querySelector(".efm-snd"))return;const a=c.querySelector("a.efm-go");if(!a)return;const b=document.createElement("button");b.type="button";b.className="efm-tg efm-snd";b.textContent="📤 "+tr("Στείλε");b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();const nm=(c.querySelector(".efm-tx b")||{}).textContent||"GlenApps",tx=(c.querySelector(".efm-tx span")||{}).textContent||"";send(nm,tx,tag(a.href))};const tg=c.querySelector(".efm-tg");tg?tg.parentNode.insertBefore(b,tg):c.appendChild(b)})}
  try{new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.nodeType===1&&(n.matches(".efm-page,.efm-card")||n.querySelector&&n.querySelector(".efm-card"))){deco();return}}).observe(document.documentElement,{childList:!0,subtree:!0})}catch{}
  const st=document.createElement("style");st.textContent=".efm-card{position:relative}.efm-card .efm-snd{margin-right:6px}.efm-card:has(.efm-snd){}.efm-page .efm-card .efm-snd{border-color:#E5B93C!important;color:var(--ink,#1b1b1b)!important}";document.head.appendChild(st);
  /* προτροπή εγκατάστασης για όποιον άνοιξε σύνδεσμο που του στάλθηκε */
  function invite(){try{const u=new URL(location.href);if(u.searchParams.get("apo")!=="stalthike")return;u.searchParams.delete("apo");history.replaceState(null,"",u.pathname+(u.search?u.search:"")+u.hash);if(typeof standalone=="function"&&standalone())return;setTimeout(()=>{try{if(document.getElementById("modal")&&document.getElementById("modal").classList.contains("open"))return;openSheet({title:"📲 "+tr("Κάνε εγκατάσταση"),cancelLabel:tr("Αργότερα"),body:`<p style="margin-top:0">${esc(tr("Κάποιος σου έστειλε τα Ταμεία. Κάνε εγκατάσταση για να ανοίγουν με ένα πάτημα από την αρχική οθόνη, σαν κανονική εφαρμογή, και να δουλεύουν και χωρίς σύνδεση."))}</p><button type="button" class="btn amber" id="inv_go" style="width:100%">📲 ${esc(tr("Κάνε εγκατάσταση"))}</button>`});const g=document.getElementById("inv_go");g&&(g.onclick=()=>{closeSheet();typeof doInstallSmart=="function"&&doInstallSmart()})}catch{}},1200)}catch{}}
  document.readyState==="complete"?invite():window.addEventListener("load",invite);
})();
