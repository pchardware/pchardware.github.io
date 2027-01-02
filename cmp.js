




















"use strict";



if (X.M && X.M.Cmp && !X.pub) {
  window.__xcmpTeam = function (s) {
    var a = X.ac && X.ac();
    if (!a || !a.t || !s.length) return Promise.resolve(null);
    return fetch(X.url + "/cmp", { method: "POST", body: JSON.stringify({ t: a.t, s: s }) }).then(function (r) { return r.ok ? r.json() : null }, function () { return null });
  };
  if (window.__xcmpCnt) window.__xcmpCnt();    
  return T;
}
if (window.__xcmpCk) window.removeEventListener("click", window.__xcmpCk, true);
var esc = X.esc, MAX = 8, P = "#1a73e8";
var NOTE = "Las características se muestran a modo informativo y pueden contener errores. Antes de comprar, confirma con nosotros los datos que sean decisivos para ti.";
var KEY = "xcmp:" + String(document.baseURI || location.href).split(/[?#]/)[0];
var ICMP = "M4 8h13M14 4l4 4-4 4M20 16H7M10 12l-4 4 4 4";
function ico(d, s) { s = s || 16; return '<svg viewBox="0 0 24 24" style="width:' + s + "px;height:" + s + 'px;stroke-width:2" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="' + d + '"/></svg>' }
function sel() { try { var a = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(a) ? a.filter(function (s) { return typeof s == "string" }) : [] } catch (e) { return [] } }
function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)) } catch (e) {} xsPut(a) }
function has(s) { return sel().indexOf(s) >= 0 }

var st = document.getElementById("xcmpSt"); if (st) st.remove();
st = document.createElement("style"); st.id = "xcmpSt";
st.textContent =
  ".xcmpb svg,#xcmpPill svg,#xcmpWin svg{margin:0;vertical-align:middle;flex:none}" +
  ".card .pic .xcmpb{position:absolute;right:8px;bottom:8px;z-index:2;width:32px;height:32px;border-radius:50%;border:1px solid var(--line,#e5e7eb);background:var(--card,#fff);color:#98a2b3;display:inline-flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.12)}" +
  ".card .pic .xcmpb:hover{color:#475467}.card .pic .xcmpb[aria-pressed=true]{color:" + P + ";border-color:" + P + "}" +
  ".xpx .xcmpf[aria-pressed=true]{color:" + P + "}" +

  

  "#xcmpPill{position:fixed;left:14px;bottom:14px;z-index:60;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:44px;min-width:44px;max-width:calc(100vw - 96px);padding:0 11px;border-radius:999px;border:2px solid #fff;background:" + P + ";color:#fff;font:700 14.5px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 0 0 1px rgba(26,115,232,.3),0 4px 14px rgba(16,24,40,.3)}" +
  "#xcmpPill .xcmpL{max-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.3;transition:max-width .28s ease,margin .28s ease}#xcmpPill.xcmp-x .xcmpL{max-width:280px;margin:0 4px 0 8px}" +
  "@media(hover:hover){#xcmpPill:hover .xcmpL{max-width:280px;margin:0 4px 0 8px}}" +
  "body.czon #xcmpPill{display:none}" +    
  "#xcmpPill:hover{background:#1557b0}" +
   
  "#xcmpPill{transition:transform .25s ease,opacity .2s ease}#xcmpPill.xcmp-hid{transform:translateY(90px);opacity:0;pointer-events:none}" +
  "@media(prefers-reduced-motion:reduce){#xcmpPill,#xcmpPill .xcmpL{transition:none}}" +
  


  ".two.xcq{display:flex}.two.xcq>.btn{flex:none;width:46px;padding:0;gap:0;font-size:0}.two.xcq>.btn svg{margin:0}" +
  ".two.xcq>.pcmp{flex:1;min-width:0;display:flex}" +
  ".pcmp svg{margin:0;flex:none}" +
  ".pcmp .xcbx{flex:1;min-width:0;display:flex;height:46px;border-radius:10px;border:1px solid var(--bd,#d0d5dd);background:var(--card,#fff);overflow:hidden}" +
  ".pcmp .xcbx.on{border-color:" + P + ";background:rgba(26,115,232,.07)}" +
  ".pcmp .xcsn{flex:1;min-width:0;border:0;background:none;display:flex;align-items:center;gap:8px;padding:0 8px 0 10px;color:var(--ink,#1f2328);font-family:inherit;font-weight:700;font-size:14px;line-height:1;cursor:pointer;white-space:nowrap;overflow:hidden}" +
  ".pcmp .xcbx.on .xcsn{color:" + P + "}" +
  ".pcmp .xckn{width:36px;height:22px;border-radius:999px;background:#c4cad3;position:relative;flex:none;transition:background .15s}" +
  ".pcmp .xckn::after{content:'';position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:left .15s}" +
  ".pcmp .xcbx.on .xckn{background:" + P + "}.pcmp .xcbx.on .xckn::after{left:17px}" +
  ".pcmp .xqf{display:flex;margin-left:auto}.pcmp .xqf i{width:24px;height:24px;border-radius:50%;border:2px solid var(--card,#fff);background:#fff center/cover no-repeat;box-shadow:0 0 0 1px rgba(0,0,0,.1);margin-left:-9px;flex:none}.pcmp .xqf i:first-child{margin-left:0}" +
  ".pcmp .xqf i.xad{background:transparent;border:1.5px dashed #9aa1ab;box-shadow:none}.pcmp .xqf i.xme{box-shadow:0 0 0 1.5px " + P + "}" +
  ".pcmp .xqv{flex:none;border:0;background:" + P + ";color:#fff;font-family:inherit;font-weight:700;font-size:14px;padding:0 10px 0 12px;display:flex;align-items:center;gap:3px;cursor:pointer;white-space:nowrap;overflow:hidden;max-width:110px;transition:max-width .28s ease,padding .28s ease}.pcmp .xqv:hover{background:#1557b0}" +
  ".pcmp .xqv.xin0{max-width:0;padding-left:0;padding-right:0}" +
  "@media(prefers-reduced-motion:reduce){.pcmp .xqv,.pcmp .xckn,.pcmp .xckn::after{transition:none}}" +
  "#xcmpPill .xcmpN{position:absolute;top:-8px;right:-6px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#fff;color:#1557b0;font-weight:800;font-size:12px;font-variant-numeric:tabular-nums;box-shadow:0 0 0 1.5px " + P + "}" +
  "#xcmpPill.xcmp-pop{animation:xcmpPop .35s ease-out}@keyframes xcmpPop{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}" +
  "#xcmpPill::after{content:'';position:absolute;inset:-2px;border-radius:999px;pointer-events:none;opacity:0}" +
  "#xcmpPill.xcmp-wave::after{animation:xcmpWave 3.5s ease-out infinite}" +
  "@keyframes xcmpWave{0%{box-shadow:0 0 0 0 rgba(26,115,232,.55);opacity:1}45%{box-shadow:0 0 0 16px rgba(26,115,232,0);opacity:1}100%{box-shadow:0 0 0 16px rgba(26,115,232,0);opacity:0}}" +
  "@media(prefers-reduced-motion:reduce){#xcmpPill.xcmp-wave::after,#xcmpPill.xcmp-pop{animation:none}}" +
  "#xcmpPill.xcmp-full{background:#b45309}#xcmpPill.xcmp-full .xcmpN{color:#b45309;box-shadow:0 0 0 1.5px #b45309}" +
  "#xcmpPill.xcmp-one{background:#fff;color:" + P + ";border-color:" + P + "}#xcmpPill.xcmp-one .xcmpN{background:" + P + ";color:#fff}" +
  "#xcmpBg{position:fixed;inset:0;z-index:63;background:rgba(0,0,0,.35);display:flex;padding:12px;box-sizing:border-box}" +
  "@media(max-width:700px){#xcmpBg{padding:0}#xcmpWin{border-radius:0!important}}" +
  "#xcmpWin{background:#fff;color:#1f2328;flex:1;min-width:0;display:flex;flex-direction:column;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.2);overflow:hidden;font:14px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
  "#xcmpWin *{box-sizing:border-box}#xcmpWin button{font:inherit;color:inherit}" +
  "#xcmpWin .xch{display:flex;align-items:center;gap:8px;padding:12px 12px 10px 18px;border-bottom:1px solid #e5e7eb}" +
  "#xcmpWin .xch b{flex:1;min-width:0;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#xcmpWin .xch b span{font-weight:400;color:#6b7280;font-size:14px}" +
  "#xcmpWin .xchb{border:0;background:none;color:#6b7280;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:13px;padding:6px 8px;border-radius:8px}#xcmpWin .xchb:hover{background:#f3f4f6}" +
   
  "#xcmpWin.xcmp-has{margin:auto;max-height:100%}" +
  "@media(max-width:700px){#xcmpWin.xcmp-has{margin:0;max-width:none!important;max-height:none}}" +
  "#xcmpWin .xcbd{flex:1;min-height:0;overflow:auto;padding:0 22px 20px;container-type:inline-size}" +
  

  "#xcmpWin .xcin{width:fit-content;min-width:100%}" +
  "#xcmpWin .xccap>span{position:sticky;left:0;display:inline-block}" +
  "#xcmpWin .xchx{position:sticky}" +
  "#xcmpWin .xcin>.xcnote,#xcmpWin .xcin>.xcmsg{position:sticky;left:0;box-sizing:border-box;max-width:100cqw}" +
   
  "#xcmpWin .xchb[aria-pressed=true]{color:" + P + "}" +
  

  "#xcmpWin .xch.xcg{border-bottom:0;padding-bottom:2px}" +
  "#xcmpWin .xctab{display:flex;gap:2px;padding:0 12px 0 10px;border-bottom:1px solid #e5e7eb;overflow-x:auto;scrollbar-width:none;flex:none}#xcmpWin .xctab::-webkit-scrollbar{display:none}" +
  "#xcmpWin .xctb{flex:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;background:none;padding:10px 8px 9px;font-size:14px!important;font-weight:600;color:#6b7280!important;cursor:pointer;display:inline-flex;align-items:center;gap:7px;white-space:nowrap}" +
  "#xcmpWin .xctb:hover{color:#111827!important}#xcmpWin .xctb[aria-selected=true]{color:#111827!important;border-bottom-color:" + P + "}" +
  "#xcmpWin .xctb i{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#f1f3f5;color:#6b7280;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}" +
  "#xcmpWin .xctb[aria-selected=true] i{background:" + P + ";color:#fff}" +
  "#xcmpWin.xcmp-tabs{margin:0 auto;max-height:none;align-self:stretch}" +
  "#xcmpWin .xcgh{height:100%;min-height:150px;border:1.5px dashed #d0d5dd;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px;text-align:center;color:#6b7280;font-size:13px;line-height:1.4}#xcmpWin .xcgh svg{color:#98a2b3}" +
  "@media(max-width:700px){#xcmpWin .xchb .xchbt{display:none}#xcmpWin .xcbd{padding:0 14px 16px}}" +
   
  "#xcmpWin .xcv{display:inline-flex;align-items:center;gap:6px;font-variant-numeric:tabular-nums}" +
  "#xcmpWin .xcwin .xcv{color:#15803d;font-weight:600}" +
  "#xcmpWin .xcck{display:inline-flex;flex:none;width:17px;height:17px;border-radius:50%;background:#16a34a;color:#fff;align-items:center;justify-content:center;font-style:normal}#xcmpWin .xcck svg{stroke-width:3!important}" +
  "#xcmpWin .xcbar{display:flex;width:100%;max-width:200px;height:6px;border-radius:3px;background:#f1f3f5;margin-top:7px;overflow:hidden}" +
  "#xcmpWin .xcbar span{display:block;height:100%;border-radius:3px;background:#cfd6df}#xcmpWin .xcwin .xcbar span{background:#22c55e}" +
  

  "#xcmpWin .xcwin:not(.xcess) .xcck{background:none;color:#16a34a;box-shadow:inset 0 0 0 1.6px #16a34a}" +
  "#xcmpWin .xcwin:not(.xcess) .xcv{font-weight:500}#xcmpWin .xcwin:not(.xcess) .xcbar span{background:#86efac}" +
  "#xcmpWin .xcse{display:inline-flex;align-items:center;justify-content:center;flex:none;position:relative;color:#15803d;font-style:normal}" +
  "#xcmpWin .xcse>svg:first-child{position:absolute;inset:0}#xcmpWin .xcse>svg+svg{position:relative;color:#fff}" +
  "#xcmpWin .xcwin.xcess .xcv{font-weight:700;gap:7px;color:#166534}#xcmpWin .xcwin.xcess .xcbar span{background:#15803d}" +
  "#xcmpWin .xclgd{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:#374151;font-weight:600;white-space:nowrap}" +
  "@media(max-width:700px){#xcmpWin .xclgd{font-size:11.5px;white-space:normal;line-height:1.2;flex:none;width:72px}}" +
   
  "#xcmpWin .xcdt{font-style:normal}@media(max-width:700px){#xcmpWin .xch b{line-height:1.25}#xcmpWin .xch b span{display:block;font-size:12.5px;overflow:hidden;text-overflow:ellipsis}#xcmpWin .xcdt{display:none}}" +
   
  "#xcmpWin .xvb tbody td{text-align:right}#xcmpWin .xvb tbody td .xcbar{margin-left:auto}#xcmpWin .xvb tbody tr.xchr td{text-align:left}" +
  "#xcmpWin .xcno{color:#9ca3af;font-size:13px}#xcmpWin .xcv .xcnt{color:#7b8494;font-weight:400}" +
  "#xcmpWin .xcsup{color:#9ca3af;margin-right:6px;vertical-align:middle}#xcmpWin .xcqw{position:relative;display:inline-flex}#xcmpWin .xcqm{display:inline-flex;width:22px;height:22px;border-radius:50%;border:0;background:none;box-shadow:inset 0 0 0 1.5px #c2c8d0;color:#9ca3af;align-items:center;justify-content:center;font:700 12px/1 system-ui,sans-serif;cursor:pointer;padding:0}" +
  "#xcmpWin .xcqp{position:absolute;right:0;top:calc(100% + 6px);z-index:6;display:flex;align-items:center;gap:10px;background:#111827;color:#fff;font-size:12.5px;font-weight:400;border-radius:10px;padding:9px 11px;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.25);text-align:left}" +
  "#xcmpWin .xcqp a{color:#93c5fd;font-weight:600;text-decoration:none}" +
  "#xcmpWin .xcpct{color:#9ca3af;font-weight:400;margin-left:2px}" +
   
  "#xcmpWin .xcsy{display:inline-block;margin-right:5px;color:#374151}#xcmpWin .xcsy svg{width:14px;height:14px;vertical-align:-2px}#xcmpWin .xcsy.ap{color:#6b7280}#xcmpWin .xcv .xcsy{color:inherit}#xcmpWin .xcv .xcsy.ap{opacity:.7}" +
  "#xcmpWin .xcxl .xcsy{margin-bottom:0}" +
  "#xcmpWin .xcleg{margin:8px 0 0;font-size:12px;color:#6b7280}#xcmpWin .xcleg .xcsy{margin-right:3px;color:inherit}" +
  "#xcmpWin .xcxq{margin:8px 0 0;font-size:12.5px;line-height:1.45;color:#1f2937}#xcmpWin .xcxq b{display:block;color:#111827;font-weight:600}" +
  "#xcmpWin .xclb{color:#6b7280}#xcmpWin .xclb[data-xhp]{cursor:pointer}#xcmpWin .xclb[data-xhp]:hover{color:#111827}" +
   
  "#xcmpWin .xcpc{position:relative;display:flex;flex-direction:column;min-width:0}" +
  "#xcmpWin .xcpc.xcnew{animation:xcmpNew 2.4s ease-out}@keyframes xcmpNew{0%,35%{box-shadow:0 0 0 2px " + P + "}100%{box-shadow:0 0 0 2px rgba(26,115,232,0)}}" +
  "#xcmpWin .xcpt{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}" +
  "#xcmpWin .xcpic{display:flex;width:88px;height:88px;border-radius:12px;overflow:hidden;margin-bottom:10px;background:#fff;flex:none}" +
  "#xcmpWin .xcpic img{width:100%;height:100%;object-fit:contain;padding:4px}#xcmpWin .xcpic.xczi{cursor:zoom-in}" +
   
  "#xcmpZoom{position:fixed;inset:0;z-index:70;background:var(--card,#fff);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:16px;box-sizing:border-box}" +
  "#xcmpZoom img{max-width:100%;max-height:100%;object-fit:contain}" +
  "#xcmpZoom button{position:fixed;top:10px;right:10px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(20,23,28,.7);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}" +
  "#xcmpWin .xcty{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#9ca3af}" +
  "#xcmpWin .xcpt a,#xcmpWin .xcnm{color:#111827;text-decoration:none;font-weight:600;font-size:14.5px;line-height:1.3}#xcmpWin .xcpt a:hover{color:" + P + "}" +
  

  "#xcmpWin .xcbr{display:block;font-size:12.5px;font-weight:400;line-height:1.25;color:#6b7280;margin-bottom:3px;min-height:1.25em}#xcmpWin .xcmd{font-weight:700}" +
  "#xcmpWin .xcpr{font-size:20px;font-weight:800;letter-spacing:-.01em;color:#111827;font-variant-numeric:tabular-nums;margin-top:auto;padding-top:2px}" +
  "#xcmpWin .xcrm{position:absolute;top:-2px;right:-4px;border:0;background:rgba(255,255,255,.9);color:#9ca3af;cursor:pointer;padding:6px;border-radius:8px;line-height:0}#xcmpWin .xcrm:hover{background:#f3f4f6;color:#374151}" +
   
  "#xcmpWin .xva{max-width:780px;margin:0 auto}" +
  "#xcmpWin .xvah{position:sticky;top:0;z-index:3;background:#fff;display:grid;grid-template-columns:1fr 56px 1fr;align-items:stretch;padding:20px 0 18px;border-bottom:1px solid #e5e7eb}" +
  "#xcmpWin .xva .xcpc{align-items:center;text-align:center;padding:16px 14px;border-radius:16px;background:#f6f7f9}" +
  "#xcmpWin .xva .xcpt{align-items:center}#xcmpWin .xva .xcpic{width:120px;height:120px}" +
  "#xcmpWin .xva .xcrm{top:8px;right:8px}" +
  "#xcmpWin .xvs{align-self:center;justify-self:center;width:38px;height:38px;border-radius:50%;background:#111827;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;letter-spacing:.04em;box-shadow:0 0 0 5px #fff}" +
  "#xcmpWin .xvacap{display:flex;align-items:center;gap:14px;margin:28px 0 4px;font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#111827}" +
  "#xcmpWin .xvacap:before,#xcmpWin .xvacap:after{content:'';flex:1;height:1px;background:#e5e7eb}" +
  "#xcmpWin .xvr{display:grid;grid-template-columns:1fr 200px 1fr;align-items:center;padding:12px 0;border-bottom:1px solid #f3f4f6}" +
  "#xcmpWin .xvr>div:first-child{display:flex;flex-direction:column;align-items:flex-end;text-align:right;padding-right:6px}" +
  "#xcmpWin .xvr>div:last-child{display:flex;flex-direction:column;align-items:flex-start;padding-left:6px}" +
  "#xcmpWin .xvr>div:first-child .xcv{flex-direction:row-reverse}#xcmpWin .xvr>div:first-child .xcbar{flex-direction:row-reverse}" +
  "#xcmpWin .xvr .xcv{font-size:15px;color:#111827}#xcmpWin .xvr .xcwin .xcv{color:#15803d}" +
  "#xcmpWin .xvm{text-align:center;font-size:12.5px;line-height:1.3;padding:0 12px}" +
  "#xcmpWin .xvr.xcopen{background:#f4f7fd;border-radius:12px 12px 0 0;border-bottom-color:transparent}" +
  "#xcmpWin .xvx{background:#f4f7fd;border-radius:0 0 12px 12px;padding:2px 18px 14px;margin-bottom:6px;border-top:1px solid #e3eaf7}" +
  "@media(max-width:700px){#xcmpWin .xvr{grid-template-columns:1fr 96px 1fr}#xcmpWin .xvm{font-size:11.5px;padding:0 6px}#xcmpWin .xvah{grid-template-columns:1fr 40px 1fr;padding:14px 0}" +
  "#xcmpWin .xva .xcpic{width:84px;height:84px}#xcmpWin .xva .xcpc{padding:12px 8px}#xcmpWin .xvs{width:30px;height:30px;font-size:10.5px}#xcmpWin .xvr .xcv{font-size:14px}#xcmpWin .xcpr{font-size:17px}#xcmpWin .xcpt a{font-size:13.5px}}" +
   
  "#xcmpWin table{border-collapse:separate;border-spacing:0;width:100%;table-layout:fixed}" +
  "#xcmpWin th{text-align:left;font-weight:400;font-size:13px;line-height:1.35;padding:13px 14px 13px 0;vertical-align:middle;position:sticky;left:0;background:#fff;z-index:1;box-shadow:-22px 0 #fff}" +
  "#xcmpWin td{padding:13px 14px;vertical-align:middle;overflow-wrap:anywhere;color:#111827}" +
  "#xcmpWin tbody th,#xcmpWin tbody td{border-top:1px solid #f1f3f5}#xcmpWin td .xcv{font-size:14.5px}" +
  "#xcmpWin thead th,#xcmpWin thead td{position:sticky;top:0;background:#fff;z-index:2;padding:18px 7px 16px;vertical-align:bottom;box-shadow:inset 0 -1px #e5e7eb}#xcmpWin thead th{z-index:3;box-shadow:inset 0 -1px #e5e7eb,-22px 0 #fff}" +
  "#xcmpWin .xccap{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:#111827;padding:30px 0 10px;border-top:0!important}" +
  "#xcmpWin tbody tr:first-child .xccap{padding-top:16px}" +
  "#xcmpWin .xvb thead .xcpc{background:#f6f7f9;border-radius:16px;padding:12px 14px 14px;height:100%;box-sizing:border-box}#xcmpWin .xvb thead td{height:1px}" +
  "#xcmpWin .xvb thead td{vertical-align:top}" +
  "#xcmpWin .xvb .xcpic{width:100%;height:130px}#xcmpWin .xvb .xcrm{top:8px;right:8px}" +
  "@media(max-width:700px){#xcmpWin th{font-size:12.5px;padding-right:10px}#xcmpWin tbody th{box-shadow:-14px 0 #fff}#xcmpWin thead th{box-shadow:inset 0 -1px #e5e7eb,-14px 0 #fff}#xcmpWin td{padding:12px 9px}#xcmpWin .xvb .xcpic{height:86px}#xcmpWin .xvb thead .xcpc{padding:10px}}" +
  "#xcmpWin .xcnote{margin-top:28px;display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:12px;background:#f6f7f9;color:#374151;font-size:12.5px;line-height:1.5}#xcmpWin .xcnote svg{flex:none;color:#6b7280;margin-top:1px}#xcmpWin .xcmsg{padding:28px 0;color:#6b7280;font-size:13px}" +
  "#xcmpWin.xcmp-empty{flex:0 1 400px;margin:auto}#xcmpWin.xcmp-empty .xch{border-bottom:0;padding-bottom:0}" +
  "@media(max-width:700px){#xcmpWin.xcmp-empty{border-radius:14px!important;margin:auto 16px}}" +
  "#xcmpWin .xcempty{display:flex;flex-direction:column;align-items:center;text-align:center;padding:4px 10px 10px}" +
  "#xcmpWin .xcei{display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:#eef4fe;color:" + P + ";margin-bottom:12px}" +
  "#xcmpWin .xcempty b{font-size:16px;color:#1f2328}#xcmpWin .xcempty p{margin:6px 0 18px;color:#6b7280;font-size:13px;line-height:1.5;max-width:300px}" +
  "#xcmpWin .xcbi{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;border:1px solid #e5e7eb;color:#98a2b3;vertical-align:-6px;margin:0 2px}" +
  "#xcmpWin .xcgo{border:0;background:" + P + ";color:#fff!important;font-weight:600;padding:10px 20px;border-radius:999px;cursor:pointer}#xcmpWin .xcgo:hover{filter:brightness(.93)}" +
  "#xcmpWin .xcw{display:inline-block;width:12px;height:12px;border:2px solid #c7d2fe;border-top-color:" + P + ";border-radius:50%;animation:xcmpSp .8s linear infinite;vertical-align:-2px;margin-left:6px}" +
  "@keyframes xcmpSp{to{transform:rotate(360deg)}}" +
  "#xcmpWin .xcsk{display:inline-block;max-width:100%;min-width:40px;height:12px;border-radius:6px;vertical-align:middle;background:#e7eaee;animation:xcmpSk 1.1s ease-in-out infinite alternate}" +
  "#xcmpWin .xccap .xcsk,#xcmpWin .xvacap .xcsk{width:120px!important;height:10px}" +
  "@keyframes xcmpSk{from{opacity:1}to{opacity:.45}}" +
   
  "#xcmpWin [data-xhp]{cursor:pointer}" +
  "#xcmpWin .xcinf{color:#9ca3af;margin-left:4px}#xcmpWin [data-xhp]:hover .xcinf,#xcmpWin .xcopen .xcinf{color:" + P + "}" +
  "#xcmpWin .xchl{text-decoration:underline dotted #9ca3af;text-underline-offset:3px}" +
   
  "#xcmpWin tbody tr.xcopen>th,#xcmpWin tbody tr.xcopen>td,#xcmpWin tbody tr.xchr>th,#xcmpWin tbody tr.xchr>td{background:#f4f7fd}" +
  "#xcmpWin tbody tr.xcopen>th{border-radius:12px 0 0 0;padding-left:12px}#xcmpWin tbody tr.xcopen>td:last-child{border-radius:0 12px 0 0}" +
  "#xcmpWin tbody tr.xchr>th{border-radius:0 0 0 12px}#xcmpWin tbody tr.xchr>td:last-child{border-radius:0 0 12px 0}" +
  "#xcmpWin tbody tr.xchr>th,#xcmpWin tbody tr.xchr>td{border-top:1px solid #e3eaf7;padding-top:12px;padding-bottom:14px;vertical-align:top}" +
  "#xcmpWin tbody tr.xcopen+tr:not(.xchr)>th,#xcmpWin tbody tr.xchr+tr>th,#xcmpWin tbody tr.xchr+tr>td{border-top-color:transparent}" +
  "#xcmpWin .xcxg{margin:0 0 8px;color:#374151;font-size:13px;line-height:1.45}" +
  "#xcmpWin .xcxl{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;font-size:12.5px;line-height:1.45;color:#4b5563}" +
  "#xcmpWin .xcxl b{color:#111827;font-weight:600;max-width:200px}" +
  "#xcmpWin .xcxe{display:flex;align-items:center;gap:6px;margin:12px 0 0;font-size:12.5px;font-weight:700;color:#166534}#xcmpWin .xcxe:first-child{margin:0}" +
  "#xcmpWin .xvx .xcxe{justify-content:center}" +
  "#xcmpWin .xcxg:last-child{margin:0}#xcmpWin .xcxl>div{display:contents}" +
  

  "#xcmpWin .xvx{text-align:center}#xcmpWin .xvx .xcxg,#xcmpWin .xvx .xcxl{max-width:520px;margin-left:auto;margin-right:auto}" +
  "#xcmpWin .xvx .xcxl{display:block}#xcmpWin .xvx .xcxl>div{display:block;margin-top:4px}#xcmpWin .xvx .xcxl b{margin-right:8px}" +
  "#xcmpWin .xvx .xcxg{color:#6b7280;font-size:12.5px}" +
  "#xcmpWin .xvxs{margin:0;font-size:13px;line-height:1.45;color:#374151;max-width:520px;margin:0 auto}" +
  "#xcmpWin .xvxp{display:grid;grid-template-columns:1fr 200px 1fr;font-size:13px;line-height:1.45;color:#374151;margin:2px -18px 0}" +
  "#xcmpWin .xvxp>div:first-child{text-align:right;padding:0 6px 0 16px}#xcmpWin .xvxp>div:last-child{text-align:left;padding:0 16px 0 6px}" +
  "@media(max-width:700px){#xcmpWin .xvxp{grid-template-columns:1fr 24px 1fr;margin:2px -12px 0;font-size:12.5px}}" +
  "@media(max-width:700px){#xcmpWin .xcxl{grid-template-columns:1fr;gap:1px}#xcmpWin .xcxl span{margin-bottom:6px}#xcmpWin .xvx{padding:2px 12px 12px}}" +
  

  "#xcmpWin .xvr{border-bottom:0;padding:11px 0;border-radius:8px}#xcmpWin .xvr.z{background:#f6f7f9}#xcmpWin .xvacap{margin-bottom:8px}" +
  "#xcmpWin tbody th,#xcmpWin tbody td{border-top:0}#xcmpWin tbody tr.z>th,#xcmpWin tbody tr.z>td{background:#f6f7f9}" +
  "#xcmpWin tbody tr.z>th{border-radius:8px 0 0 8px}#xcmpWin tbody tr:not(.xccr)>th{padding-left:12px}#xcmpWin tbody tr.z>td:last-child{border-radius:0 8px 8px 0}" +
  


  "#xcmpWin .xcfoc thead .xcpc,#xcmpWin .xcfoc thead .xcgh,#xcmpWin .xcfoc tbody tr:not(.xcopen):not(.xchr)>*>*,#xcmpWin .xcfoc .xvah>*,#xcmpWin .xcfoc .xvacap,#xcmpWin .xcfoc .xvr:not(.xcopen)>*>*,#xcmpWin .xcfoc>.xcnote{opacity:.25}" +
  "#xcmpWin .xcfoc.xcf0 thead .xcpc,#xcmpWin .xcfoc.xcf0 tbody tr:not(.xcopen):not(.xchr)>*>*,#xcmpWin .xcfoc.xcf0 .xvah>*,#xcmpWin .xcfoc.xcf0 .xvacap,#xcmpWin .xcfoc.xcf0 .xvr:not(.xcopen)>*>*{animation:xcmpFo .2s ease-out}@keyframes xcmpFo{from{opacity:1}}" +
  "@media(prefers-reduced-motion:reduce){#xcmpWin .xcfoc *{animation:none!important}}" +
  "#xcmpWin .xcfoc tbody tr.z:not(.xcopen)>th,#xcmpWin .xcfoc tbody tr.z:not(.xcopen)>td,#xcmpWin .xcfoc .xvr.z:not(.xcopen){background:#fcfcfd}" +
  "#xcmpWin .xcfoc [data-xhp]:hover{opacity:1}" +
  "#xcmpWin tbody tr.xcopen>th,#xcmpWin tbody tr.xcopen>td,#xcmpWin tbody tr.xchr>td{background:#fff;border-top:0}" +
  "#xcmpWin tbody tr.xcopen>th,#xcmpWin tbody tr.xcopen>td{padding-top:20px}" +
  "#xcmpWin .xcopen .xclb,#xcmpWin .xcopen .xclb:hover{font-size:16px;font-weight:700;color:#111827}#xcmpWin tbody tr.xcopen .xcv,#xcmpWin .xvr.xcopen .xcv{font-size:18px}" +
  "#xcmpWin tbody tr.xchr>td{padding:6px 14px 24px 12px}" +
  "#xcmpWin tbody tr.xchr.xcmas>th,#xcmpWin tbody tr.xchr.xcmas>td{padding-bottom:8px}#xcmpWin tbody tr.xcho>th{background:#fff;border-top:0;padding:6px 14px 24px 12px;font-size:12.5px;font-weight:600;color:#111827}" +
  "#xcmpWin .xvb tbody tr.xcho>td{text-align:right;padding-left:7px;font-size:13px;line-height:1.45;color:#4b5563;overflow-wrap:break-word}#xcmpWin .xcxu{margin:0;font-size:14.5px;line-height:1.5;color:#1f2937}" +
  "@media(max-width:700px){#xcmpWin .xvb tbody tr.xcho>td{font-size:12.5px;padding-right:8px}#xcmpWin .xcxu{font-size:13.5px}}" +
  "#xcmpWin .xvr.xcopen{background:#fff;padding-top:20px}#xcmpWin .xvx{background:#fff;border-top:0;padding-top:6px;padding-bottom:24px}" +
  "#xcmpWin .xcxg,#xcmpWin .xvx .xcxg{font-size:17px;line-height:1.5;color:#1f2937}#xcmpWin .xvx .xcxg,#xcmpWin .xvxs{max-width:620px}" +
  "#xcmpWin .xcxq{margin:12px 0 5px}#xcmpWin .xcxl{font-size:13.5px;color:#4b5563}#xcmpWin .xvxs,#xcmpWin .xvxp{font-size:14.5px;color:#1f2937}" +
  "@media(max-width:700px){#xcmpWin .xcopen .xclb,#xcmpWin .xcopen .xclb:hover{font-size:14px}#xcmpWin tbody tr.xcopen .xcv,#xcmpWin .xvr.xcopen .xcv{font-size:16px}#xcmpWin .xcxg,#xcmpWin .xvx .xcxg{font-size:15.5px}#xcmpWin .xvxs,#xcmpWin .xvxp{font-size:13.5px}}" +
  "";
document.head.appendChild(st);

 
var IDX = null, IDXp = null;


var BRD = [];
function brds() {
  return fetch("data/filters.json").then(function (r) { return r.ok ? r.json() : {} }).then(function (d) {
    var o = {};
    Object.keys(d || {}).forEach(function (c) { Object.keys(d[c] || {}).forEach(function (s) {
      var g = d[c][s], i = -1;
      (g.f || []).forEach(function (f, j) { if (f[0] === "Marca") i = j });
      if (i >= 0) Object.keys(g.r || {}).forEach(function (k) { var b = (g.w && g.w[k] && g.w[k][i]) || g.r[k][i]; if (b) o[String(b).toLowerCase()] = 1 });
    }) });
    BRD = Object.keys(o).sort(function (a, b) { return b.length - a.length });
  }).catch(function () {});
}
 
var XT = {};
function xtra(p) {
  var s = p.slug;
  XT[s] = { l: p.Label, pr: p.Price > 0 ? p.Price : null, f: p.Features || [], c: p.SubCategory || p.Category || "", v: "", slug: s, img: p.xi || "", h: p.xh, x: 1 };
  if (IDX && (!IDX[s] || IDX[s].x)) IDX[s] = XT[s];
  if (has(s)) { xsPut(sel()); window.__xcmpCnt() }    
}


window.__xcmpCnt = function () {
  clearTimeout(window.__xcmpCt);
  window.__xcmpCt = setTimeout(function () { var b = document.getElementById("xcmpPill"); if (!b || !b.classList.contains("xcmp-x")) pill() }, 60);
};



var KX = KEY + ":x";
function xsGet() { try { var o = JSON.parse(localStorage.getItem(KX) || "{}"); return o && typeof o == "object" ? o : {} } catch (e) { return {} } }
function xsPut(a) {
  var o = xsGet(), n = {};
  a.forEach(function (s) { var t = XT[s] || o[s]; if (t) n[s] = t });
  try { if (Object.keys(n).length) localStorage.setItem(KX, JSON.stringify(n)); else localStorage.removeItem(KX) } catch (e) {}
}
function xsLoad() {
  if (X.pub && !window.__xcmpTeam) return;    
  var o = xsGet();
  sel().forEach(function (s) { if (!XT[s] && o[s]) { XT[s] = o[s]; if (IDX && !IDX[s]) IDX[s] = o[s] } });
}
function idx() {
  xsLoad();
  if (IDX) return Promise.resolve(IDX);
  if (!IDXp) IDXp = fetch("data/products-index.json").then(function (r) { return r.json() }).then(function (d) {
    var m = {};
    Object.keys(d || {}).forEach(function (c) { Object.keys(d[c] || {}).forEach(function (s) { (d[c][s] || []).forEach(function (p) {
      var k = p.Slug || X.slug(p.Label); m[k] = { l: p.Base || p.Label, pr: p.Price, f: p.Features || [], c: s || c, v: Math.floor((Date.parse(p.Update) || 0) / 1000).toString(36), slug: k };
    }) }) });
    Object.keys(XT).forEach(function (k) { if (!m[k]) m[k] = XT[k] });
    IDX = m; return m;
  }).catch(function () { IDXp = null; return {} });
  return IDXp;
}
function money(n) { return n == null ? "—" : "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 }) }

 
 
function wave(on) {
  wave.on = !!on; clearTimeout(wave.t);
  var b = document.getElementById("xcmpPill");
  if (b) b.classList.toggle("xcmp-wave", wave.on && cur().length > 1);
  if (wave.on) wave.t = setTimeout(function () { wave(false) }, 30000);
}


function cur() { var a = sel(); if (!IDX) return a; var k = curGrp(a); return a.filter(function (s) { return grp(s) === k }) }
function anyPair() { return groups(sel()).some(function (g) { return g.its.length > 1 }) }


function pill(msg, ok) {
  var b = document.getElementById("xcmpPill");
  if (!sel().length) { if (b) b.remove(); var fe0 = document.getElementById("pCmp"); if (fe0 && fe0.getAttribute("data-s")) fichaPaint(fe0.getAttribute("data-s")); return }
  xsLoad();
  if (!IDX) { idx().then(function () { pill(msg, ok) }); return }    
  var a = cur();
  

  if (!b) { b = document.createElement("button"); b.type = "button"; b.id = "xcmpPill"; b.onclick = function () { cur().length > 1 || anyPair() ? open() : pill("Añade otro para comparar") }; b.innerHTML = ico(ICMP, 19) + '<span class="xcmpL"></span><span class="xcmpN"></span>'; document.body.appendChild(b) }
  b.classList.toggle("xcmp-full", !!msg && !ok);
  b.classList.toggle("xcmp-ok", !!msg && !!ok);
  b.classList.toggle("xcmp-one", !msg && a.length < 2);
   
  var k = curGrp(sel()), L = b.querySelector(".xcmpL"), tx = msg || "Comparar" + (k ? " · " + k : ""), was = b.classList.contains("xcmp-x");
  clearTimeout(pill.x); b.classList.toggle("xcmp-x", !!msg); b.setAttribute("aria-label", tx + (msg ? "" : " (" + a.length + ")"));
  if (was && !msg) pill.x = setTimeout(function () { L.textContent = tx }, 300); else L.textContent = tx;
  b.querySelector(".xcmpN").textContent = a.length;
   
  if ((!msg || ok) && b.dataset.n != a.length) {
    b.classList.remove("xcmp-pop"); void b.offsetWidth; b.classList.add("xcmp-pop");
     
    if (b.dataset.n && a.length > +b.dataset.n) wave(a.length > 1);
  }
  if (!b.dataset.n) wave(a.length > 1);
  if (msg || a.length < 2) b.classList.remove("xcmp-wave");
  else if (wave.on) b.classList.add("xcmp-wave");
  b.dataset.n = a.length;
  if (msg) { clearTimeout(pill.t); pill.t = setTimeout(function () { pill() }, 2200) }
  var fe = document.getElementById("pCmp");
  if (fe && fe.getAttribute("data-s")) fichaPaint(fe.getAttribute("data-s")); else pillVis();
}
 
function thumb(s) { var p = IDX && IDX[s]; if (p && p.x) return p.img; return p ? "images/products/" + encodeURIComponent(s) + "-0.webp?v=" + p.v : "" }
function face(s, cls) { var u = thumb(s); return "<i" + (cls ? ' class="' + cls + '"' : "") + (u ? ' style="background-image:url(' + u + ')"' : "") + "></i>" }
function fichaPaint(slug) {
  var el = document.getElementById("pCmp");
  if (!el || el.getAttribute("data-s") !== slug) return;
  if (!IDX) { idx().then(function () { fichaPaint(slug) }); return }
  var on = has(slug), k = grp(slug), mates = sel().filter(function (x) { return x !== slug && grp(x) === k }).slice(-2);
  var f = '<span class="xqf">' + mates.map(function (x) { return face(x) }).join("") + (on ? face(slug, "xme") : '<i class="xad"></i>') + "</span>";
   
  var key = slug + "|" + on + "|" + mates.join(",");
  if (el._k === key && el.firstChild) { pillVis(); return }
  el._k = key;
  var ver = on && mates.length, slide = ver && fichaPaint.was === slug + ":0";    
  fichaPaint.was = slug + ":" + (on ? 1 : 0);
  var row = el.parentNode; if (row && row.classList.contains("two")) {
    row.classList.add("xcq");
    [].forEach.call(row.querySelectorAll(":scope>.btn"), function (b) { if (!b.title) { b.title = b.textContent.trim(); b.setAttribute("aria-label", b.title) } });
  }
  el.innerHTML = '<div class="xcbx' + (on ? " on" : "") + '"><button type="button" class="xcsn" data-xcmp="' + esc(slug) + '" role="switch" aria-checked="' + on + '" title="' +
    (on ? "Quitar del comparador" : "Añadir al comparador") + '"><span class="xckn"></span><b>Comparar</b>' + f + "</button>" +
    (ver ? '<button type="button" class="xqv' + (slide ? " xin0" : "") + '" data-xcmpv="' + esc(slug) + '" title="Abrir el comparador">Ver' + ico("M9 6l6 6-6 6", 15) + "</button>" : "") + "</div>";
  if (X.nwTags) X.nwTags();    
   
  var t = el.querySelector(".xcsn"), q = el.querySelector(".xqf"), v = el.querySelector(".xqv");
  if (v) v.classList.remove("xin0"), v.style.transition = "none";
  while (q && t.scrollWidth > t.clientWidth + 1) { var i = q.querySelector("i:not(.xme):not(.xad)") || q.querySelector("i"); if (!i) { q.remove(); break } i.remove(); if (!q.firstChild) q.remove() }
  if (v) {
    if (slide) { v.classList.add("xin0"); void v.offsetWidth }
    v.style.transition = ""; v.classList.remove("xin0");
  }
  pillVis(); if (slide) setTimeout(pillVis, 320);
}



function pillVis() {
  var b = document.getElementById("xcmpPill"); if (!b) return;
  var el = document.getElementById("pCmp"), hide = false;
  if (el && el.isConnected && el.getAttribute("data-s") && !b.classList.contains("xcmp-full") && !b.classList.contains("xcmp-ok")) {
    var v = el.querySelector(".xqv");
    if (!anyPair()) hide = true;
    else if (v) { var r = v.getBoundingClientRect(); hide = r.width > 0 && r.bottom > 70 && r.top < innerHeight - 80 }
  }
  b.classList.toggle("xcmp-hid", hide);
}
function visSoon() { if (visSoon.r) return; visSoon.r = 1; setTimeout(function () { visSoon.r = 0; pillVis() }, 60) }
if (window.__xcmpSc) { removeEventListener("scroll", window.__xcmpSc); removeEventListener("resize", window.__xcmpSc); removeEventListener("popstate", window.__xcmpSc) }
window.__xcmpSc = visSoon;
addEventListener("scroll", visSoon, { passive: true }); addEventListener("resize", visSoon); addEventListener("popstate", visSoon);






function grp(s) { var p = IDX && IDX[s], r = RES[s], c = (p && p.c) || (r && r.type) || "", g = X.M && X.M.Cmp && X.M.Cmp.g; return g && g[c] || c }
function groups(a) {
  var o = [], by = {};
  a.forEach(function (s) { var k = grp(s); if (!by[k]) { by[k] = { k: k, its: [] }; o.push(by[k]) } by[k].its.push(s) });
  return o.sort(function (x, y) { return x.k.localeCompare(y.k, "es") });
}
function curGrp(a) {
  var G = groups(a), k = getPref("grp");
  if (G.some(function (g) { return g.k === k })) return k;
  return a.length ? grp(a[a.length - 1]) : "";
}
function toggle(s) {
  var a = sel(), i = a.indexOf(s);
  if (i >= 0) { a.splice(i, 1); if (NEWS === s) NEWS = null }
  else {
    var k = grp(s);
    if (a.filter(function (x) { return grp(x) === k }).length >= MAX) { pill("Máximo " + MAX + " " + (k || "") + " para comparar"); return false }
    var other = a.length && curGrp(a) !== k;    
    a.push(s); setPref("grp", k); NEWS = s;
     
    var fp = document.querySelector("#pCmp[data-s]");
    if (other || !fp || !fp.offsetParent) { save(a); pill("Añadido" + (k ? " · " + k : ""), true); return true }
  }
  save(a); pill(); return true;
}
function paintBtns(s) {
  var on = has(s);
  [].forEach.call(document.querySelectorAll("[data-xcmp]"), function (b) {
    if (b.getAttribute("data-xcmp") !== s) return;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.title = on ? "Quitar del comparador" : "Añadir al comparador";
    if (b.classList.contains("xcmpf")) b.innerHTML = ico(ICMP) + (on ? "En comparar" : "Comparar");
  });
  fichaPaint(s);
}
 
window.__xcmpCk = function (e) {
  var vv = e.target && e.target.closest && e.target.closest("[data-xcmpv]");
  if (vv) {    
    e.preventDefault(); e.stopPropagation();
    var vs = vv.getAttribute("data-xcmpv"); setPref("grp", grp(vs)); open(); return;
  }
  var t = e.target && e.target.closest && e.target.closest("[data-xcmp]");
  if (!t) return;
  e.preventDefault(); e.stopPropagation();
  var s = t.getAttribute("data-xcmp");
  idx().then(function () { if (toggle(s)) { paintBtns(s); if (has(s) && X.ev) X.ev("add") } });    
  if (X.nwUsed) X.nwUsed("cmp");    
};
window.addEventListener("click", window.__xcmpCk, true);

 
var cb0 = T.cb, f0 = T.f;
T.cb = function (p) {
  var s = p && p.slug, h = cb0 ? cb0(p) || "" : "";
  if (!s || p.xch) return h;
  

  if (p.xh) { if (p.nf || (X.pub && !window.__xcmpTeam)) return h; xtra(p) }
  visSoon();    
  var on = has(s);
  return h + '<button type="button" class="xcmpb" data-xcmp="' + esc(s) + '" aria-pressed="' + on + '" title="' + (on ? "Quitar del comparador" : "Añadir al comparador") + '">' + ico(ICMP, 17) + "</button>";
};
T.f = function (slug, el, x) {
  if (f0) f0(slug, el);
  if (!el) return;
   
  if (x && x.xh && !x.nf && window.__xcmpTeam) xtra(x);
  if (X.pub) {    
    el.setAttribute("data-s", slug); fichaPaint(slug); return;
  }
  var row = el.querySelector(".xpx");
  if (!row) { row = document.createElement("div"); row.className = "xpx"; el.insertBefore(row, el.firstChild) }
  var b = document.createElement("button"); b.type = "button"; b.className = "xl xcmpf"; b.setAttribute("data-xcmp", slug);
  row.appendChild(b); paintBtns(slug);
};

 
var NEWS = null;    
var RES = {}, BUSY = 0, HOPEN = {}, HROWS = [], QM = [], LNS = [];    


function stat() { return !!(X.pub || (X.M && X.M.Cmp)) }
function fromSpec(s, d) {
  var secs = [], rk = {}, help = {}, ess = [], ord = [];
  ((d && d.SpecS) || []).forEach(function (S) {
    var ks = S.k || [];
    secs.push({ title: S.t || "", note: S.n || "", bars: !!S.b, rows: S.r || [], keys: ks, dflt: S.d || null, asm: S.a || null, cx: S.z || null });
    ks.forEach(function (k, i) {
      if (!k) return;
      if (!S.b && ord.indexOf(k) < 0) ord.push(k);
      if (S.q && typeof S.q[i] == "number") rk[k] = S.q[i];
      var h = S.h && S.h[i];
      if (h && !help[k]) help[k] = { h: h.h || "", o: {} };
      if (h && h.o) h.o.forEach(function (x) { if (x && x[0] != null && !help[k].o[x[0]]) help[k].o[x[0]] = x[1] });
      if (S.e && S.e.indexOf(i) >= 0 && ess.indexOf(k) < 0) ess.push(k);
    });
  });
   
  var s0 = d && d.Es && window.xEs && secs.filter(function (S) { return !S.bars })[0];
  if (s0) {
    s0.rows = [["Estado", xEs.s[d.Es] + (d.Dt ? " · " + d.Dt : "")], ["Caja", (xEs.c[d.Cj] || [""])[0]]].concat(s0.rows);
    s0.keys = ["xest", "xcaj"].concat(s0.keys); ord.unshift("xest", "xcaj");
  }
  return { s: s, secs: secs, rk: rk, none: !d, _h: help, _e: ess, _o: ord };
}
function askPub(a) {
  BUSY = 1;
  var get = X.prod || function (s) { return fetch("data/products/" + encodeURIComponent(s) + ".json").then(function (r) { if (!r.ok) throw r.status; return r.json() }) };
  var tm = window.__xcmpTeam, own = a.filter(function (s) { return !!XT[s] && !!tm }), put = a.filter(function (s) { return own.indexOf(s) < 0 });
  return Promise.all(put.map(function (s) { return get(s).then(function (d) { return fromSpec(s, d) }, function () { return fromSpec(s, null) }) })
    .concat(own.length ? [tm(own)] : [])).then(function (L) {
     
    var D = own.length ? L.pop() : null, TH = {}, TE = [], TO = [];
    own.forEach(function (s) {
      var x = D && (D.items || []).filter(function (y) { return y.s === s })[0];
      L.push(x && !x.none ? { s: s, secs: x.secs || [], rk: x.rk || {}, type: x.type, none: false, _h: {}, _e: [], _o: [] } : fromSpec(s, null));
    });
    if (D) { TH = D.help || {}; TE = D.ess || []; TO = D.order || [] }
    BUSY = 0; RES.err = null;
    var help = {}, ess = [], ord = [];
    L.forEach(function (x) {
      RES[x.s] = x;
      Object.keys(x._h).forEach(function (k) { if (!help[k]) help[k] = x._h[k]; else Object.keys(x._h[k].o).forEach(function (v) { if (!help[k].o[v]) help[k].o[v] = x._h[k].o[v] }) });
      x._e.forEach(function (k) { if (ess.indexOf(k) < 0) ess.push(k) });
       
      x._o.forEach(function (k, i) { if (ord.indexOf(k) >= 0) return; var p = i ? ord.indexOf(x._o[i - 1]) : -1; ord.splice(p + 1, 0, k) });
    });
    Object.keys(TH).forEach(function (k) { if (!help[k]) help[k] = TH[k] });
    TE.forEach(function (k) { if (ess.indexOf(k) < 0) ess.push(k) });
    TO.forEach(function (k) { if (ord.indexOf(k) < 0) ord.push(k) });
    RES.help = help; RES.ess = ess; RES.order = ord;
    if (L.every(function (x) { return x.none })) RES.err = "No se pudo comparar";
  });
}
function ask() {
  var a = sel(), ac = X.ac && X.ac();
  if (a.length && stat()) return askPub(a);
  if (!a.length || !ac || !ac.t) return Promise.resolve();
  BUSY = 1;
  return fetch(X.url + "/cmp", { method: "POST", body: JSON.stringify({ t: ac.t, s: a }) }).then(function (r) { return r.ok ? r.json() : null }).then(function (d) {
    BUSY = 0;
    if (!d || !d.items) { RES.err = "No se pudo comparar"; return }
    RES.err = null; RES.order = d.order || []; RES.help = d.help || {}; RES.ess = d.ess || [];
    

    d.items.forEach(function (x) { RES[x.s] = x });
  }).catch(function () { BUSY = 0; RES.err = "Sin conexión" });
}
function open() {
  if (document.getElementById("xcmpBg")) return;
  if (X.ev) X.ev("open");
  wave(false);
  var bg = document.createElement("div"); bg.id = "xcmpBg";
  bg.innerHTML = '<div id="xcmpWin" role="dialog" aria-label="Comparar"></div>';
  bg.addEventListener("click", function (e) { if (e.target === bg) close() });
  document.body.appendChild(bg);
  document.addEventListener("keydown", onKey);
   
  xsLoad();
  var q = ask();
  paint();
   
  var up = 0;
  if (!BRD.length) brds().then(function () { if (up && BRD.length && document.getElementById("xcmpWin")) paint() });
  Promise.all([idx(), q]).then(function () { up = 1; paint(); if (NEWS) setTimeout(function () { NEWS = null }, 50) });
}
function close() { zoomClose(); var bg = document.getElementById("xcmpBg"); if (bg) bg.remove(); document.removeEventListener("keydown", onKey) }
function onKey(e) { if (e.key === "Escape") { if (document.getElementById("xcmpZoom")) zoomClose(); else if (!focOff()) close() } }
 
var FOC = false;
function focOff() {
  var b = document.querySelector("#xcmpWin .xcbd"); if (!b || !b.querySelector(".xcfoc")) return false;
  var y = b.scrollTop, x = b.scrollLeft; HOPEN = {}; paint();
  b = document.querySelector("#xcmpWin .xcbd"); if (b) { b.scrollTop = y; b.scrollLeft = x }
  return true;
}
 
function zoomOpen(s, v, x) {
  zoomClose();
  var z = document.createElement("div"); z.id = "xcmpZoom";
  var u = "images/products/" + encodeURIComponent(s);
  z.innerHTML = '<img alt="" src="' + (x ? esc(x.split("?")[0]) : u + "-1.webp?v=" + v) + '"><button type="button" aria-label="Cerrar">' + ico("M6 6l12 12M18 6L6 18", 20) + "</button>";
  var im = z.querySelector("img"); im.onerror = function () { im.onerror = null; im.src = x || u + "-0.webp?v=" + v };
  z.onclick = zoomClose; document.body.appendChild(z); if (window.imgZoom) imgZoom(z);
}
function zoomClose() { var z = document.getElementById("xcmpZoom"); if (z) z.remove() }

var SELLO = "M12.00 0.50L14.48 2.73L17.75 2.04L18.79 5.21L21.96 6.25L21.27 9.52L23.50 12.00L21.27 14.48L21.96 17.75L18.79 18.79L17.75 21.96L14.48 21.27L12.00 23.50L9.52 21.27L6.25 21.96L5.21 18.79L2.04 17.75L2.73 14.48L0.50 12.00L2.73 9.52L2.04 6.25L5.21 5.21L6.25 2.04L9.52 2.73Z";
function seal(w) {
  var g = Math.round(w * .55);
  return '<i class="xcse" style="width:' + w + "px;height:" + w + 'px"><svg viewBox="0 0 24 24" style="width:' + w + "px;height:" + w + 'px" aria-hidden="true"><path d="' + SELLO + '" fill="currentColor"/></svg>' +
    '<svg viewBox="0 0 24 24" style="width:' + g + "px;height:" + g + 'px" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';
}
function best(nums, low) {
  var v = nums.filter(function (n) { return typeof n == "number" && isFinite(n) });
  if (v.length < 2) return null;
  var b = low ? Math.min.apply(null, v) : Math.max.apply(null, v);
  return v.every(function (n) { return n === b }) ? null : b;
}
function paint() {
  var w = document.getElementById("xcmpWin"); if (!w) return;
  var a = sel(), I = IDX || {};
  var G = IDX ? groups(a) : [], CG = IDX ? curGrp(a) : "";
  if (IDX && a.length) a = a.filter(function (s) { return grp(s) === CG });
   
  var tabs = G.length > 1 ? '<div class="xctab" role="tablist">' + G.map(function (g) {
    return '<button type="button" class="xctb" role="tab" data-xcgrp="' + esc(g.k) + '" aria-selected="' + (g.k === CG) + '">' + esc(g.k || "Otros") + "<i>" + g.its.length + "</i></button>" }).join("") + "</div>" : "";
  var gsel = "";
  

  var DIF = difOnly(), n = a.length;
  var Va = n == 2 ? "a" : "b";
  var hd = '<div class="xch' + (tabs ? " xcg" : "") + '"><b>Comparar' + (tabs ? "" : '<span><i class="xcdt"> · </i>' + (CG ? esc(CG) + " · " + n : n + (n == 1 ? " artículo" : " artículos")) + "</span>") + "</b>" + gsel +
    (n ? '<button type="button" class="xchb" data-xcdif aria-pressed="' + DIF + '" title="Ocultar lo que coincide">' + ico(DIF ? "M3 6h18M6 12h12M10 18h4" : "M3 6h18M3 12h18M3 18h18") + '<span class="xchbt">Diferencias</span></button>' +
      '<button type="button" class="xchb" data-xclr title="Vaciar">' + ico("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3") + '<span class="xchbt">Vaciar</span></button>' : "") +
    '<button type="button" class="xchb" data-xcls aria-label="Cerrar" title="Cerrar" style="font-size:20px;line-height:1">' + ico("M6 6l12 12M18 6L6 18", 18) + "</button></div>" + tabs;
  var body;
   
  var nW = G.reduce(function (m, g) { return Math.max(m, g.its.length) }, n);
  w.classList.toggle("xcmp-tabs", !!tabs && !!n);
  

  w.classList.toggle("xcmp-empty", !n);
  w.classList.toggle("xcmp-has", !!n);
  w.style.maxWidth = !n ? "" : (nW == 2 ? 860 : 40 + 168 + nW * 270) + "px";
  if (!n) {
    hd = '<div class="xch"><b>Comparar</b><button type="button" class="xchb" data-xcls aria-label="Cerrar" title="Cerrar">' + ico("M6 6l12 12M18 6L6 18", 18) + "</button></div>";
    body = '<div class="xcempty"><span class="xcei">' + ico(ICMP, 26) + "</span><b>Nada que comparar todavía</b>" +
      '<p>Toca <span class="xcbi">' + ico(ICMP, 13) + "</span> en la foto de un artículo, o «Comparar» en su ficha. Puedes juntar hasta " + MAX + " del mismo tipo.</p>" +
      '<button type="button" class="xcgo" data-xcbk>Ver el catálogo</button></div>';
  }
  else if (!IDX) body = '<div class="xcmsg">Cargando…<span class="xcw"></span></div>';
  else {
    var its = a.map(function (s) { var p = I[s] || { l: s, slug: s, f: [] }, r = RES[s] || {}; return { s: s, p: p, r: r, gone: !I[s] } });
    

    its.sort(function (x, y) {
      var px = x.gone || x.p.pr == null ? Infinity : +x.p.pr, py = y.gone || y.p.pr == null ? Infinity : +y.p.pr;
      return (px === py ? 0 : px < py ? -1 : 1) || String(x.p.l).localeCompare(String(y.p.l), "es");
    });
     
    HROWS = []; QM = []; LNS = [];
    var HM = RES.help || {};
     
    var hpOf = function (key, cs, es) {
      var ks = [], o = {}, h = "";
      cs.forEach(function (c) { if (c && c.k && ks.indexOf(c.k) < 0) ks.push(c.k) });
      ks.forEach(function (k) { var e = HM[k]; if (e && e.h && !h) h = e.h });
      var parts = function (c) { var e = c && HM[c.k]; if (!e) return []; var v = String(c.v); if (!e.o[v] && c.p && c.p.of) v = v.replace(/[+−]$/, "");   return e.o[v] ? [v] : v.split(/,\s*/).filter(function (p) { return e.o[p] }) };
      cs.forEach(function (c) { parts(c).forEach(function (p) { if (!o[p]) o[p] = HM[c.k].o[p] }) });
      if (!h && !es && !Object.keys(o).length && !cs.some(lqc)) return null;
      var hp = { id: HROWS.length, key: key, open: !!HOPEN[key], h: h, o: o, parts: parts, cs: cs, es: !!es };
      HROWS.push(hp);
      return hp;
    };
    

    var gm = function (m) {
      if (!m || typeof m != "object" || !m.of) return "";
      var n = m.of, w = n * 8, v = +m.m || 0, x = Math.floor(v) * 8 + (v % 1 ? 4.2 : 0), s = "";
      for (var i = 0; i < n; i++) s += '<path d="M' + (i * 8 + 1.5) + ' 1.5l5 5-5 5"/>';
      var sv = function (c) { return '<svg viewBox="0 0 ' + w + ' 13" width="' + w + '" height="13" fill="none" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block;width:' + w + 'px;height:13px;fill:none;stroke:' + c + ';stroke-width:2.6" aria-hidden="true">' + s + "</svg>" };
      return '<span role="img" aria-label="' + String(m.m).replace(".", ",") + " de " + n + '" style="position:relative;display:inline-block;vertical-align:-1px;margin-right:7px;width:' + w + 'px;height:13px">' +
        sv("rgba(127,127,127,.22)") + '<span style="position:absolute;left:0;top:0;bottom:0;overflow:hidden;width:' + x + 'px">' + sv("#3b82f6") + "</span></span>";
    };
    


    var nt = function (v, n) {
      v = String(v == null ? "" : v).trim(); var m;
      if (/^no aplica$/i.test(v)) return '<span class="xcnt" role="img" aria-label="No aplica" title="No aplica">–</span>';
      if (/^(no( (lleva|tiene|trae|admite))?|ningun[oa])$/i.test(v) || ((m = /^sin (\S+)$/i.exec(v)) && (/^(luz|dram)$/i.test(m[1]) || String(n).toLowerCase().indexOf(m[1].toLowerCase()) >= 0))) return '<span class="xcnt">No</span>';
      return "";
    };
    

    var jv = function (c) {
      var j = c.p && typeof c.p == "object" && c.p.j;
      if (!j) return esc(c.v).replace(/ o más$/, '<span style="color:var(--mut);font-weight:400">$&</span>');    
      return (j.l ? "<b>" + esc(j.l) + "</b>" : esc(c.v)) + (j.s ? ' <span style="display:inline-block;color:var(--mut);font-weight:400">' + esc(j.s) + "</span>" : "");
    };
    

    var lqc = function (c) { return c && c.p && typeof c.p == "object" && c.p.c || null };
    var dsy = function (q) {
      return q.m === "p" ? '<span class="xcsy" role="img" aria-label="Con pruebas publicadas" title="Con pruebas publicadas"><svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg></span>'
        : '<span class="xcsy ap" role="img" aria-label="Aproximado" title="Aproximado">≈</span>';
    };
    var dleg = function () { return '<p class="xcleg">' + dsy({ m: "p" }) + "con pruebas publicadas · " + dsy({ m: "a" }) + "aproximado</p>" };
    var valHtml = function (c, hp, slug, n) {
      var z = !(c.p && typeof c.p == "object" && (c.p.j || c.p.ln)) && nt(c.v, n);
      if (z) return hp && hp.parts(c).length ? '<span class="xchl" data-xhp="' + hp.id + '">' + z + "</span>" : z;
       
      if (c.p && typeof c.p == "object" && c.p.ln && window.xLn) return '<button type="button" class="lnb" data-xln="' + (LNS.push([c.p.ln, slug]) - 1) + '">' + esc(c.v) + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
      var ps = hp ? hp.parts(c) : [];
      if (!ps.length) return gm(c.p) + jv(c);
      return gm(c.p) + '<span class="xchl" data-xhp="' + hp.id + '">' + jv(c) + "</span>";
    };
    

    var secOrd = [], secs = {};
    its.forEach(function (x, i) {
      (x.r.secs || []).forEach(function (sc) {
        var t = sc.title || "";
        if (!secs[t]) { secs[t] = { bars: !!sc.bars, rows: [], by: {} }; secOrd.push(t) }
        var S = secs[t];
        (sc.rows || []).forEach(function (rw, j) {
          var nm = rw[0];
          if (!S.by[nm]) { S.by[nm] = { n: nm, c: [] }; S.rows.push(S.by[nm]) }
          S.by[nm].c[i] = { v: rw[1], p: rw[2], k: (sc.keys || [])[j] };
        });
      });
    });
     
    var ord = RES.order || [], oi = function (R) { var k = (R.c.filter(Boolean)[0] || {}).k, i = k ? ord.indexOf(k) : -1; return i < 0 ? 1e4 : i };
    secOrd.forEach(function (t) { var S = secs[t]; if (!S.bars) S.rows = S.rows.map(function (R, j) { return [oi(R), j, R] }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] }).map(function (x) { return x[2] }) });
    

    var rOf = function (x, k) { if (x.r.rk) return k && typeof x.r.rk[k] == "number" ? x.r.rk[k] : null; var f = k ? (x.r.feats || []).filter(function (f) { return f.k === k })[0] : null; return f && typeof f.r == "number" ? f.r : null };
    

    var NUMRE = /^\s*(\d[\d,]*(?:\.\d+)?)\s*[^\d\s]*\s*$/;
    var model = secOrd.map(function (t) {
      var S = secs[t];
      return { t: t, rows: S.rows.map(function (R) {
        var cs = its.map(function (x, i) { return R.c[i] || null });
        

        var k0 = (cs.filter(Boolean)[0] || {}).k;
        if (k0 && !S.bars) cs = cs.map(function (c, i) {
          if (c) return c;
          var d = null; (its[i].r.secs || []).forEach(function (sc) { if (!d && sc.dflt && sc.dflt[k0]) d = sc.dflt[k0] });
          if (d) return { v: d[1], k: k0 };
          

          (its[i].r.secs || []).forEach(function (sc) { if (!d && sc.asm && sc.asm[k0]) d = sc.asm[k0] });
          return d ? { v: d[1], k: k0, a: 1 } : null;
        });
         
        var vs = cs.map(function (c) { return c ? String(c.v) + (c.p && typeof c.p == "object" && c.p.of ? "|" + c.p.m : "") : "" });
        var hp = null, sc, html;
        var es = cs.some(function (c) { return c && c.k && (RES.ess || []).indexOf(c.k) >= 0 });
        if (S.bars) {
          sc = cs.map(function (c) { var m = c && /([\d.]+)/.exec(c.v); return m ? +m[1] : null });
          html = cs.map(function (c) { return c ? esc(c.v) + (typeof c.p == "number" ? ' <span class="xcpct">' + c.p.toFixed(1).replace(".", ",") + " %</span>" : "") : "" });
        } else {
          hp = hpOf(t + "|" + R.n, cs, es);
          sc = cs.map(function (c, i) { return c && !c.a ? rOf(its[i], c.k) : null });
          html = cs.map(function (c, i) { return c ? valHtml(c, hp, its[i] && its[i].s, R.n) : "" });
        }
         
        if (k0 && its.some(function (x) { return (x.r.secs || []).some(function (z) { return z.cx && z.cx.n.indexOf(k0) >= 0 }) })) sc = sc.map(function () { return null });
        var b = best(sc), nums = cs.map(function (c) { var m = c && !c.a && NUMRE.exec(String(c.v)); return m ? +m[1].replace(/,/g, "") : null });
        var nn = nums.filter(function (x) { return x != null }), mx = Math.max.apply(null, nn.concat([0]));
        var same = vs.every(function (v) { return v === vs[0] });
        var bar = !same && nn.length >= 2 && nn.length == cs.filter(Boolean).length && mx > 0;
         
        if (bar && b != null && sc.some(function (x, i) { return x === b && nums[i] !== mx })) bar = false;
         
        var off = cs.some(function (c, i) { return !c && (its[i].r.secs || []).some(function (sc) { return sc.cx && sc.cx.h.indexOf(R.n) >= 0 }) }) || (same && (k0 === "xest" || k0 === "xcaj"));
        return { off: off, n: R.n, cs: cs, html: html, hp: hp, same: same, es: es,
          win: sc.map(function (x) { return b != null && x === b }),
          bar: bar ? nums.map(function (x) { return x == null ? null : Math.max(3, Math.round(x / mx * 100)) }) : null };
      }) };
    });
    model.forEach(function (S) { S.rows = S.rows.filter(function (R) { return !R.off }) });
    if (DIF) model.forEach(function (S) { S.rows = S.rows.filter(function (R) { return !R.same }) });
    model = model.filter(function (S) { return S.rows.length });
    

    var LOAD = !RES.err && BUSY && its.some(function (x) { return !x.r.type && !x.r.none });
    if (LOAD && !model.length) {
      var skw = [[62, 40, 55, 34], [48, 30, 44, 50], [70, 26, 36, 30], [54, 46, 28, 40], [40, 34, 52, 26], [66, 42, 30, 46]];
      model = [{ t: "", sk: 1, rows: skw.map(function (w) { return { sk: w, cs: its.map(function () { return 1 }), win: [] } }) }];
    }
    var sk = function (w) { return '<span class="xcsk" style="width:' + w + '%"></span>' };
    


    


    var hxv = function (R) {
      var hp = R.hp; if (!hp || !hp.open) return null;
      var side = R.cs.map(function (c) { var q = lqc(c); return (c ? hp.parts(c) : []).map(function (p) { return hp.o[p] }).concat(q ? [q.i] : []).filter(Boolean).join(" ") });
       
      var top = hp.h ? '<p class="xcxg">' + esc(hp.h) + "</p>" : "", key = (hp.es ? '<p class="xcxe">' + seal(16) + "<span>Característica clave</span></p>" : "");
      if (R.cs.some(lqc)) key = dleg() + key;
      if (side[0] && side[0] === side[1]) return top + '<p class="xvxs">' + esc(side[0]) + "</p>" + key;
      if (!side[0] && !side[1]) return (top + key) || null;
      if (R.cs.some(lqc)) top += '<p class="xcxg">De dónde sale</p>';
      return top + '<div class="xvxp"><div>' + esc(side[0]) + "</div><div></div><div>" + esc(side[1]) + "</div></div>" + key;
    };
    


    var hx = function (R) {
      var hp = R.hp; if (!hp || !hp.open) return null;
      var seen = {}, leg = [], out = [], ps = R.cs.map(function (c) { return c ? hp.parts(c) : [] });
      ps.forEach(function (a) { a.forEach(function (p) { if (!seen[p]) { seen[p] = 1; leg.push(p) } }) });
      var g = hp.h ? '<p class="xcxg">' + esc(hp.h) + "</p>" : "", eq = function (a) { return a[0] && a.every(function (t) { return t === a[0] }) };
      var lt = ps.map(function (a) { return a.map(function (p) { return esc(hp.o[p]) }).join(" ") });
      if (ps.some(function (a) { return a.length > 1 })) { g += '<div class="xcxl">' + leg.map(function (p) { return "<div><b>" + esc(p) + "</b><span>" + esc(hp.o[p]) + "</span></div>" }).join("") + "</div>"; leg = [] }
      else if (eq(lt)) { g += '<p class="xcxu">' + lt[0] + "</p>"; leg = [] }
      var qs = R.cs.map(function (c) { var q = lqc(c); return q && q.i ? dsy(q) + esc(q.i) : "" }), anq = qs.some(Boolean);
      if (eq(qs)) g += '<p class="xcxq"><b>De dónde sale</b>' + qs[0] + "</p>";
      if (g) out.push({ w: g });
      if (leg.length) out.push({ l: "", c: lt });
      if (anq && !eq(qs)) out.push({ l: "De dónde sale", c: qs });
      var f = (anq ? dleg() : "") + (hp.es ? '<p class="xcxe">' + seal(16) + "<span>Característica clave</span></p>" : "");
      if (f) out.push({ w: f });
      return out.length ? out : null;
    };
    var lab = function (R) {
      if (R.sk) return sk(R.sk[0]);
      return R.hp ? '<span class="xclb" data-xhp="' + R.hp.id + '" title="Qué significa">' + esc(R.n).replace(/(\S+)$/, '<span style="white-space:nowrap">$1<span class="xcinf">' + ico("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01", 13) + "</span></span>") + "</span>"
        : '<span class="xclb">' + esc(R.n) + "</span>";
    };
    var cell = function (R, i) {
      var c = R.cs[i];
      if (R.sk) return sk(R.sk[1 + i % 3] + 30);
      


      if (!c || c.a) { QM.push({ n: R.n, l: its[i].p.l, a: c ? 1 : 0 }); return (c ? '<span class="xcsup">' + (nt(c.v, R.n) || esc(c.v)) + "</span>" : "") + '<span class="xcqw"><button type="button" class="xcqm" data-xqm="' + (QM.length - 1) + '" aria-label="' + (c ? "Supuesto, sin confirmar" : "Dato por confirmar") + '">?</button></span>' }
      var v = '<span class="xcv">' + (R.win[i] ? (R.es ? seal(26) : '<i class="xcck">' + ico("M5 12l5 5L20 7", 11) + "</i>") : "") + "<span>" + (lqc(c) ? dsy(lqc(c)) : "") + R.html[i] + "</span></span>";
      if (R.bar && R.bar[i] != null) v += '<span class="xcbar"><span style="width:' + R.bar[i] + '%"></span></span>';
      return v;
    };
     
    


    var bm = function (x) {
      var l = String(x.p.l || ""), b = "", low = l.toLowerCase();
      (x.r.secs || []).forEach(function (sc) { (sc.rows || []).forEach(function (rw) {
        if (b || !rw || rw[1] == null) return;
        if (rw[0] === "Marca") b = String(rw[1]).trim(); else if (rw[0] === "Ensamble") b = String(rw[1]).trim().split(/\s+/)[0];
      }) });
       
      var fi = function (q) { return q ? (" " + low + " ").indexOf(" " + q.toLowerCase() + " ") : -1 };
      if (fi(b) < 0) b = b.replace(/\s+/g, "");
      

      if (fi(b) !== 0) { var q0 = BRD.concat("sandisk").filter(function (q) { return low.indexOf(q + " ") === 0 })[0]; if (q0 || fi(b) < 0) b = q0 || "" }
      var at = fi(b);
      if (at < 0) return null;
      var pre = l.slice(0, at).trim(), post = l.slice(at + b.length).trim();
      if (!post || pre.split(/\s+/).length > 2) return null;
      if (pre && pre.toLowerCase() === String(x.p.c || x.r.type || "").toLowerCase()) pre = "";
      return { b: l.substr(at, b.length), m: (pre ? pre + " " : "") + post };
    };
    var BM = its.map(bm), anyB = BM.some(Boolean);
    var card = function (x) {
      var k = BM[its.indexOf(x)], nm = anyB ? '<span class="xcbr">' + (k ? esc(k.b) : "") + '</span><span class="xcmd">' + esc(k ? k.m : x.p.l) + "</span>" : '<span class="xcmd">' + esc(x.p.l) + "</span>";
      

      var xz = x.p.x && /\?size=/.test(x.p.img || "") ? x.p.img : "";
      var img = x.gone ? "" : '<img alt="" src="' + (x.p.x ? esc(x.p.img) : "images/products/" + encodeURIComponent(x.s) + "-0.webp?v=" + x.p.v) + '">';
      return '<div class="xcpc' + (x.s === NEWS ? " xcnew" : "") + '"><span class="xcpic' + (x.gone || x.p.x && !xz ? "" : ' xczi" data-xzm="' + esc(x.s) + '" data-xzx="' + esc(xz) + '" data-xzv="' + x.p.v) + '">' + img + '</span><div class="xcpt">' + (x.gone ? '<span class="xcty">Ya no está publicado</span>' : "") +
        (x.gone ? '<span class="xcnm">' + nm + "</span>" : '<a data-nav href="' + (x.p.x ? esc(x.p.h) : "a/" + encodeURIComponent(x.s) + ".html") + '" data-xgo>' + nm + "</a>") +
        (x.gone || x.p.pr == null ? "" : '<span class="xcpr">' + money(x.p.pr) + "</span>") + "</div>" +
        '<button type="button" class="xcrm" data-xrm="' + esc(x.s) + '" aria-label="Quitar" title="Quitar">' + ico("M6 6l12 12M18 6L6 18", 15) + "</button></div>";
    };
    var sm = window.innerWidth <= 700, h = "";
    if (Va == "a") {
      

      var pair = function (cls, l, m, r) { return '<div class="' + cls + '"><div' + l[0] + ">" + l[1] + "</div><div class=\"xvm\">" + m + "</div><div" + r[0] + ">" + r[1] + "</div></div>" };
      h = '<div class="xva"><div class="xvah">' + card(its[0]) + '<span class="xvs">VS</span>' + card(its[1]) + "</div>";
      model.forEach(function (S) {
        if (S.sk || S.t) h += '<div class="xvacap">' + (S.sk ? sk(14) : esc(S.t)) + "</div>";
        S.rows.forEach(function (R) {
          var wc = function (i) { return [' class="' + (R.win[i] ? "xcwin" + (R.es ? " xcess" : "") : "") + '"', cell(R, i)] };
          h += pair("xvr" + (R.hp && R.hp.open ? " xcopen" : ""), wc(0), lab(R), wc(1));
          var e = hxv(R);
          if (e) h += '<div class="xvx">' + e + "</div>";
        });
      });
      h += "</div>";
    } else {
      var nc = its.length, lw = sm ? 104 : 168, cw = sm ? 130 : 170;
       
      var gh = nc == 1, ghd = gh ? "<td></td>" : "";
      h = '<table class="xvb" style="min-width:' + (lw + (nc + (gh ? 1 : 0)) * cw) + 'px' + (gh ? ";max-width:" + (lw + 2 * 300) + "px" : "") + '"><colgroup><col style="width:' + lw + 'px">' + its.map(function () { return "<col>" }).join("") + (gh ? "<col>" : "") + "</colgroup>";
      h += "<thead><tr><th></th>" + its.map(function (x) { return "<td>" + card(x) + "</td>" }).join("") +
        (gh ? '<td><div class="xcgh">' + ico(ICMP, 22) + "<span>Añade otro artículo" + (CG ? " de «" + esc(CG) + "»" : "") + " para compararlo</span></div></td>" : "") + "</tr></thead><tbody>";
      model.forEach(function (S) {
        if (S.sk || S.t) h += '<tr><th colspan="' + (nc + 1 + (gh ? 1 : 0)) + '" class="xccap"><span>' + (S.sk ? sk(14) : esc(S.t)) + "</span></th></tr>";
        S.rows.forEach(function (R) {
          var tds = its.map(function (x, i) { return '<td class="' + (R.win[i] ? "xcwin" + (R.es ? " xcess" : "") : "") + '">' + cell(R, i) + "</td>" }).join("");
          var op = R.hp && R.hp.open ? " xcopen" : "";
          h += '<tr class="' + op + '"><th>' + lab(R) + "</th>" + tds + ghd + "</tr>";
          var e = hx(R);
           
          (e || []).forEach(function (o, j) {
            var k = '<tr class="xchr' + (o.c ? " xcho" : "") + (j < e.length - 1 ? " xcmas" : "") + '">';
            h += o.c ? k + "<th>" + esc(o.l) + "</th>" + o.c.map(function (t) { return "<td>" + t + "</td>" }).join("") + ghd + "</tr>"
              : k + '<td colspan="' + (nc + 1 + (gh ? 1 : 0)) + '"><div class="xchx" style="left:12px;max-width:min(760px,calc(100cqw - 24px))">' + o.w + "</div></td></tr>";
          });
        });
      });
      h += "</tbody></table>";
    }
    if (model.some(function (S) { return S.rows.some(function (R) { return R.es && R.win && R.win.some(Boolean) }) }))
      hd = hd.replace('<div class="xch', '<div class="xchl2 xch').replace("</b>", '</b><span class="xclgd">' + seal(19) + "Gana en lo clave</span>");
    if (DIF && !model.length && secOrd.length) h += '<div class="xcmsg">Todo coincide.</div>';
    

    if (secOrd.length) h += '<div class="xcnote">' + ico("M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z", 16) + "<span>" + esc(NOTE) + "</span></div>";
    if (RES.err) h += '<div class="xcmsg" style="color:#dc2626;padding:12px 0">' + esc(RES.err) + "</div>";
    body = h;
  }
  w.innerHTML = hd + '<div class="xcbd"><div class="xcin">' + body + "</div></div>";
  zebra(w);
   
  var fo = !!w.querySelector(".xcopen"), fi0 = w.querySelector(".xcin");
  if (fo && fi0) fi0.className += " xcfoc" + (FOC ? "" : " xcf0");
  FOC = fo;
  var c = w.querySelector("[data-xcls]"); if (c) c.onclick = close;
  var bk = w.querySelector("[data-xcbk]"); if (bk) bk.onclick = close;
   
  var z = w.querySelector("[data-xclr]"); if (z) z.onclick = function () { var a0 = sel(); save(a0.filter(function (s) { return a.indexOf(s) < 0 })); setPref("grp", ""); pill(); a.forEach(paintBtns); if (sel().length) paint(); else close() };
  [].forEach.call(w.querySelectorAll("[data-xcgrp]"), function (b) { b.onclick = function () { setPref("grp", b.getAttribute("data-xcgrp")); pill(); paint() } });
  var at = w.querySelector(".xctb[aria-selected=true]"); if (at && at.scrollIntoView) at.scrollIntoView({ block: "nearest", inline: "nearest" });
  var df = w.querySelector("[data-xcdif]"); if (df) df.onclick = function () { setPref("dif", difOnly() ? "" : "1"); paint() };
  [].forEach.call(w.querySelectorAll("[data-xrm]"), function (b) { b.onclick = function () { var s = b.getAttribute("data-xrm"); toggle(s); paintBtns(s); if (sel().length) paint(); else close() } });
  [].forEach.call(w.querySelectorAll("[data-xzm]"), function (b) { b.onclick = function () { zoomOpen(b.getAttribute("data-xzm"), b.getAttribute("data-xzv"), b.getAttribute("data-xzx")) } });
  [].forEach.call(w.querySelectorAll("[data-xgo]"), function (b) { b.addEventListener("click", function () { close() }) });
  [].forEach.call(w.querySelectorAll("[data-xln]"), function (b) { b.onclick = function () { window.xLn.apply(null, LNS[+b.getAttribute("data-xln")]) } });
  [].forEach.call(w.querySelectorAll("[data-xhp]"), function (b) { b.onclick = function () {
    var hp = HROWS[+b.getAttribute("data-xhp")]; if (!hp) return;
    var bd = w.querySelector(".xcbd"), y = bd ? bd.scrollTop : 0, x = bd ? bd.scrollLeft : 0, t0 = b.getBoundingClientRect().top;
     
    var nw = !HOPEN[hp.key]; HOPEN = {}; if (nw) HOPEN[hp.key] = true; paint();
    bd = w.querySelector(".xcbd"); if (bd) {
      bd.scrollTop = y; bd.scrollLeft = x;
       
      var nb = w.querySelector('[data-xhp="' + b.getAttribute("data-xhp") + '"]');
      if (nb) bd.scrollTop += nb.getBoundingClientRect().top - t0;
    }
  } });
   
  var qpx = function () { var o = w.querySelector(".xcqp"); if (o) o.remove() };
  w.onclick = function (e) {
    if (!e.target.closest(".xcqm,.xcqp")) qpx();
    if (e.target.closest(".xcbd") && !e.target.closest(".xcopen,.xchr,.xvx,a,button,[data-xhp],[data-xzm]")) focOff();
  };
  [].forEach.call(w.querySelectorAll("[data-xqm]"), function (b) { b.onclick = function () {
    var on = b.parentNode.querySelector(".xcqp"); qpx(); if (on) return;
    var q = QM[+b.getAttribute("data-xqm")]; if (!q) return;
    var p = document.createElement("span"); p.className = "xcqp";
    p.innerHTML = "<span>" + (q.a ? "Supuesto, sin confirmar" : "Dato por confirmar") + "</span>" + (X.wa ? '<a target="_blank" rel="noopener" href="' + esc(X.wa("Hola, ¿me confirman «" + q.n + "» de " + q.l + "?")) + '">Preguntar</a>' : "");
    var a = p.querySelector("a"); if (a) a.onclick = function () { if (X.ev) X.ev("wa"); qpx() };
    b.parentNode.appendChild(p);
  } });
}
 
function zebra(w) {
  var i = 0;
  [].forEach.call(w.querySelectorAll(".xvacap,.xvr"), function (e) { if (e.classList.contains("xvacap")) { i = 0; return } e.classList.toggle("z", i++ % 2 == 1) });
  i = 0;
  [].forEach.call(w.querySelectorAll("tbody tr"), function (r) { if (r.querySelector(".xccap")) { i = 0; return } if (r.classList.contains("xchr")) return; r.classList.toggle("z", i++ % 2 == 1) });
}
 
function getPref(k) { try { return localStorage.getItem("xcmp:pref:" + k) || "" } catch (e) { return "" } }
function setPref(k, v) { try { localStorage.setItem("xcmp:pref:" + k, v) } catch (e) {} }
function difOnly() { return getPref("dif") == "1" }






window.__xcmpUpd = function (s, n) {
  if (!document.getElementById("xcmpBg") || sel().indexOf(s) < 0) return;
  if (BUSY) { if ((n || 0) < 25) setTimeout(function () { window.__xcmpUpd(s, (n || 0) + 1) }, 400); return }
  ask().then(function () {
    var b = document.querySelector("#xcmpWin .xcbd"), y = b ? b.scrollTop : 0;
    paint();
    b = document.querySelector("#xcmpWin .xcbd"); if (b) b.scrollTop = y;
  });
};

pill();
return T;
