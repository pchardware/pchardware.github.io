(function(){
"use strict";
var $F={},$L=0;
function $E(c){if($L)return;if(c.slice(-7)!="/*fin*/")throw new Error("resto a medias");eval(c);$L=1}
function $Z(n,t,a){if(!$L){(window.__B.miss=window.__B.miss||[]).push(n);$E(window.__B.sync())}return $F[n].apply(t,a)}
window.__B.E=$E;
(function(w,d){var B=w.__B,R=B.R,H=d.documentElement,all=!B.half,run=0,held=null,fq=[],kick=0,q=function(i){return d.getElementById(i)};
function cold(u){var s=(u.split("#")[0].split("?")[1]||"");return/llave=/.test(u)||s.split("&").some(function(k){return k&&!/^(category|subcategory|feature|search|sort|p|fbclid|gclid|utm_\w*)(=(?!f(:|%3A))|$)/i.test(k)})}
function txt(u,ok2){var n=0;(function g(){get1(u,n?{cache:"reload"}:null).then(function(t){if(t.slice(-7)!="/*fin*/")throw 0;ok2(t)}).catch(function(e){
if(e.gone&&n>1){try{if(!sessionStorage.getItem("r2")){sessionStorage.setItem("r2",1);location.reload()}}catch(x){}return}n++;setTimeout(g,Math.min(1500*n,8000))})})()}
function rest(){if(run||all||!B.E)return;run=1;var j,c;function end(){if(j==null||c==null||all)return;
var l=d.querySelector('link[rel=stylesheet][href*="app."]'),y=d.createElement("style");y.textContent=c;if(!c){}else if(l){l.parentNode.insertBefore(y,l);l.parentNode.removeChild(l)}else d.head.appendChild(y);
var p=j.split("/*~~*/");B.E(p[0]+"/*fin*/");(0,eval)(p[1]);all=1;B.half=B.rush=0;H.removeAttribute("data-h");B.letra();fq.splice(0).forEach(function(f){try{f()}catch(e){setTimeout(function(){throw e})}});if(B.p2)B.p2();
var h=held;held=null;if(h){wait(0);h[0].style.opacity=h[1];setTimeout(function(){if(h[0].isConnected)(h[0]._nsel||h[0]).click()},60)}}
txt(R+B.A[2],function(t){j=t;end()});
txt(R+B.A[3],function(t){var y=t.slice(0,-7).split("/*~*/"),n=0;(function g(){get1(R+B.A[1],{cache:n?"reload":"force-cache"}).then(function(a){var x=a.split("/*~*/"),o=x[0];if(x.length!=y.length+1)throw 0;for(var i=1;i<x.length;i++)o+=y[i-1]+x[i];c=o;end()}).catch(function(){if(++n<4)setTimeout(g,1000*n);else{c=0;end()}})})()})}
B.full=function(f){if(all)f();else fq.push(f)};
B.sync=function(){var x=new XMLHttpRequest();x.open("GET",R+B.A[2],false);x.send();return x.responseText.split("/*~~*/")[0]+"/*fin*/"};
B.up=soon;
B.go=function(load,ses,p2){if(!all&&(ses||cold(location.href))){rest();B.full(load)}else{B.p2=p2;load()}};
function soon(){if(all||run)return;kick++;var w8=[].some.call(d.images,function(g){var r=g.getBoundingClientRect();return r.width>20&&!g.closest("[aria-hidden=true]")&&r.bottom>0&&r.top<w.innerHeight&&r.right>0&&r.left<w.innerWidth&&(g.hasAttribute("data-iq")||g.getAttribute("src")&&!g.complete)});
if(kick>1&&!w8||kick>40)rest();else setTimeout(soon,250)}
function wait(on){var e=q("toast");clearTimeout(wait.t);if(on){e.textContent="Cargando…";e.hidden=false}else e.hidden=true}
function hold(t){if(held)held[0].style.opacity=held[1];held=[t,t.style.opacity];t.style.opacity=".5";B.rush=1;wait(1);rest()}
var HOT="[data-cat],[data-sub],[data-add],[data-q],[data-gi],[data-hd],[data-qa],#pAdd,#pShare,#gPr,#gNx,#backBtn,#top,#wa,[data-wa],#more,#qClr,#q,#pQty";
function half2(e){if(all||e._h)return;var t=e.target;if(!t.closest)return;var a=t.closest("a[data-nav]");
if(a){if(!cold(a.href))return;t=a}else{if(t.closest(HOT))return;t=t.closest("button,select,label,[role=button],#gImg,#zoom,[data-stk],input,.ptr");if(!t)return}
e.preventDefault();e.stopImmediatePropagation();if(e.type=="click"||t.tagName=="SELECT")hold(t)}
["click","mousedown","touchstart","change"].forEach(function(n){w.addEventListener(n,function(e){if(!B.ok||all)return;if(n!="click"&&!(e.target.tagName=="SELECT"))return;half2(e)},{capture:true,passive:false})});
})(window,document);


var LSP=location.pathname.replace(/a\/[^\/]+\.html$/,"").replace(/[^\/]*$/,"");if(LSP=="/")LSP="";
function NS(n){var s=null;try{s=window[n]}catch(e){}return{getItem:function(k){return s.getItem(LSP+k)},setItem:function(k,v){s.setItem(LSP+k,v)},removeItem:function(k){s.removeItem(LSP+k)}}}
var localStorage=NS("localStorage"),sessionStorage=NS("sessionStorage");
var IC={
 cart:'<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12h11L21 7H6.2"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12h11l1.2-4M15 3v6M12 6h6"/></svg>',
 ok:'<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12h11l1.2-4M12 6l2.5 2.5L19 4"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 full:'<svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
 trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12.5A1.5 1.5 0 0 0 8 21h8a1.5 1.5 0 0 0 1.5-1.5L18.5 7M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7"/></svg>',
 ges:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18"/></svg>',
 l:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 r:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg>',
 user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.6-3.2 7.9-8 9-4.8-1.1-8-4.4-8-9V6z"/><path d="M8.8 12l2.3 2.3 4.2-4.3"/></svg>',
 truck:'<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 9h4.5L21 12.5V16h-8z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
 cash:'<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
 chk:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 down:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
 gift:'<svg viewBox="0 0 24 24"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C10 3 6 4 7 6s5 1 5 1zM12 7c2-4 6-3 5-1s-5 1-5 1z"/></svg>',
 tree:'<svg viewBox="0 0 24 24"><path d="M12 3l5 6h-3l4 5h-4l4 5H6l4-5H6l4-5H7zM12 19v2"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6L12 16.8l-5.3 2.8 1.1-6L3.4 9.4l6-.8z"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  
 snow:'<svg viewBox="0 0 24 24"><path d="M12 2.5v19M3.8 7.25l16.4 9.5M20.2 7.25L3.8 16.75M9.6 4.4L12 6.8l2.4-2.4M9.6 19.6L12 17.2l2.4 2.4"/></svg>',
 spark:'<svg viewBox="0 0 24 24"><path d="M12 3c.7 4.7 4.3 8.3 9 9-4.7.7-8.3 4.3-9 9-.7-4.7-4.3-8.3-9-9 4.7-.7 8.3-4.3 9-9z"/></svg>',
 burst:'<svg viewBox="0 0 24 24"><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2"/></svg>',
 crown:'<svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-1.8 10H4.8zM5 21h14"/></svg>',
 bauble:'<svg viewBox="0 0 24 24"><circle cx="12" cy="14" r="7"/><path d="M10 7V4.5h4V7M5.6 11.5c4 2 8.8 2 12.8 0"/></svg>',
 blossom:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><circle cx="12" cy="6.4" r="2.3"/><circle cx="17.3" cy="10.3" r="2.3"/><circle cx="15.3" cy="16.5" r="2.3"/><circle cx="8.7" cy="16.5" r="2.3"/><circle cx="6.7" cy="10.3" r="2.3"/></svg>',
 tulip:'<svg viewBox="0 0 24 24"><path d="M12 21v-8M12 13c-3 0-5-2.2-5-5.5V5l2.5 2L12 3.5 14.5 7 17 5v2.5c0 3.3-2 5.5-5 5.5zM12 19c-2.5 0-4-1.5-4.5-3.5M12 19c2.5 0 4-1.5 4.5-3.5"/></svg>',
 butterfly:'<svg viewBox="0 0 24 24"><path d="M12 7v11M12 9C10 5 4 4 4 8s3 5 5.5 5C7 13 6 15 7 17s4 1 5-3M12 9c2-4 8-5 8-1s-3 5-5.5 5c2.5 0 3.5 2 2.5 4s-4 1-5-3"/></svg>',
 sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>',
 wave:'<svg viewBox="0 0 24 24"><path d="M2 9c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 15c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2"/></svg>',
 cone:'<svg viewBox="0 0 24 24"><path d="M7.5 10a4.5 4.5 0 0 1 9 0M6.5 10h11L12 21z"/></svg>',
 balloon:'<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 1 6 6c0 3.6-3 7-6 7s-6-3.4-6-7a6 6 0 0 1 6-6zM12 16v1.5M12 17.5c0 1.8-1.5 1.8-1.5 3.5"/></svg>',
 kite:'<svg viewBox="0 0 24 24"><path d="M12 3l6 7-6 9-6-9zM12 3v16M6 10h12M12 19c0 1.5 2 1.5 2 3"/></svg>',
 pencil:'<svg viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4M5 15l4 4"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M12 6C10 4.5 7 4 4 4v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/></svg>',
 cap:'<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/></svg>',
 leaf:'<svg viewBox="0 0 24 24"><path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15zM5 19l8-8"/></svg>',
 wind:'<svg viewBox="0 0 24 24"><path d="M3 9h10a2.5 2.5 0 1 0-2.5-2.5M3 14h14a2.5 2.5 0 1 1-2.5 2.5M3 19h6"/></svg>',
 cup:'<svg viewBox="0 0 24 24"><path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 11h1.5a2 2 0 0 1 0 4H17M9 3v3M13 3v3"/></svg>',
 pumpkin:'<svg viewBox="0 0 24 24"><path d="M12 7c-5 0-9 2.5-9 7s3.5 6 9 6 9-1.5 9-6-4-7-9-7zM12 7V4.5C12 3.5 13 3 14 3M9 8c-2 3-2 9 0 11.5M15 8c2 3 2 9 0 11.5"/></svg>',
 bat:'<svg viewBox="0 0 24 24"><path d="M2 8c3 0 4.5 1 5.5 3 .8-1.8 2-2 3-1.2V7.5L12 9l1.5-1.5v2.3c1-.8 2.2-.6 3 1.2 1-2 2.5-3 5.5-3-1 4.5-3 7.5-6 7.5-1.5 0-2.5 1-4 3-1.5-2-2.5-3-4-3-3 0-5-3-6-7.5z"/></svg>',
 ghost:'<svg viewBox="0 0 24 24"><path d="M5 21V10a7 7 0 0 1 14 0v11l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2zM9.5 10v1M14.5 10v1"/></svg>',
 moon:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',
 pct:'<svg viewBox="0 0 24 24"><path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
 tag:'<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13 2L5 13h6l-1 9 8-11h-6z"/></svg>',
 cursor:'<svg viewBox="0 0 24 24"><path d="M5 3l14 7-6 2-2 6z"/></svg>',
 cake:'<svg viewBox="0 0 24 24"><path d="M4 21v-8h16v8zM4 16.5c2 1.8 3.5 1.8 5.3 0 1.5 1.8 3.9 1.8 5.4 0 1.8 1.8 3.3 1.8 5.3 0M12 13V9M12 5.5v.5"/></svg>',
 tie:'<svg viewBox="0 0 24 24"><path d="M9.5 3h5l-1 4 2.5 10-4 4-4-4 2.5-10z"/></svg>',
 medal:'<svg viewBox="0 0 24 24"><circle cx="12" cy="15" r="5"/><path d="M8.8 11L6 3h4l2 5 2-5h4l-2.8 8"/></svg>',
 pad:'<svg viewBox="0 0 24 24"><path d="M7 8h10a5 5 0 0 1 5 5v1.5a2.5 2.5 0 0 1-4.6 1.4L16 14H8l-1.4 1.9A2.5 2.5 0 0 1 2 14.5V13a5 5 0 0 1 5-5zM7 10.5v3M5.5 12h3M16 11h.01M18.5 13h.01"/></svg>',
 kit:'<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13.5v6M13.5 16.5h6"/></svg>',
 add:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 share:'<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6"/></svg>',
  
 wa:'<svg viewBox="-1.5 -1.5 27 27" style="fill:currentColor;stroke:none"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>'
};
var $=function(id){return document.getElementById(id)};
var M={},all=[],bySlug={},cats=[],ready=false,listY=0,gal=null,waMsg="";
var F={category:"",subcategory:"",feature:"",search:"",sort:"new"};
var enc=encodeURIComponent;





var TQ=[],TT=0,TS={},tOff=false,tNew=false,tLast="",tF={},tQ=0,tTeam=false,tDe="",tOrig="";
try{var tU=new URLSearchParams(location.search),tm=tU.get("medir");tDe=tU.get("de")||"";if(tU.has("de")||tU.has("medir")){tU.delete("de");tU.delete("medir");tU=tU.toString();history.replaceState(null,"",location.pathname+(tU?"?"+tU:"")+location.hash)}}catch(e){}
try{if(tm)localStorage.setItem("nomedir",tm=="no"?"1":tm=="equipo"?"2":"");var tn=localStorage.getItem("nomedir");tOff=tn=="1";tTeam=tn=="2"}catch(e){}
function T(k,v,once){if(tOff||(ready&&!M.Stats))return;v=String(v==null?"":v);if(once){if(TS[k+"|"+v])return;TS[k+"|"+v]=1}
 TQ.push([k,v]);clearTimeout(TT);if(TQ.length>=40)tSend();else TT=setTimeout(tSend,4000)}
function tSend(){if(COMO){TQ=[];return}clearTimeout(TT);if(!ready||!TQ.length)return;var u=M.Stats,b;if(!u||tOff){TQ=[];return}b={e:TQ.splice(0,60)};if(tTeam)b.w=1;if(standalone)b.a=1;if(AC&&AC.t)b.t=AC.t;b=JSON.stringify(b);
 try{if(!(navigator.sendBeacon&&navigator.sendBeacon(u,b)))fetch(u,{method:"POST",body:b,mode:"no-cors",keepalive:true}).catch(function(){})}catch(e){}}
document.addEventListener("visibilitychange",function(){if(document.visibilityState=="hidden")tSend()});
window.addEventListener("pagehide",tSend);


 
(function(){var m=/[#&]llave=([A-Za-z0-9_.-]+)/.exec(location.hash);if(!m)return;history.replaceState(null,"",location.pathname+"?gestion");try{var q=new XMLHttpRequest();q.open("GET","data/manifest.json",false);q.send();var u=(JSON.parse(q.responseText).Auth||{}).url;if(!u)throw 0;var x=new XMLHttpRequest();x.open("POST",u+"/llave",false);x.send(JSON.stringify({k:m[1]}));if(x.status!=200)throw 0;var d=JSON.parse(x.responseText);localStorage.setItem("acct",JSON.stringify({t:d.t,name:d.name,g:d.g,nk:d.nk}))}catch(e){history.replaceState(null,"",location.pathname)}})();



function half(){return!!(window.__B&&window.__B.half)}
function later(f){if(window.__B&&window.__B.full)window.__B.full(f);else f()}
function part2(){if(!ready)return;LK="";chrome();if(!$("vList").hidden)list();iqPump()}
var AC=null;try{AC=JSON.parse(localStorage.getItem("acct")||"null")}catch(e){}
 
var COMO=null;try{COMO=JSON.parse(sessionStorage.getItem("como")||"null")}catch(e){}
(function(){var q=new URLSearchParams(location.search),c=q.get("como");if(c==null)return;q.delete("como");
 if(/^\d+$/.test(c)){if(!COMO||COMO.id!=c)COMO={id:c,name:""};try{sessionStorage.setItem("como",JSON.stringify(COMO))}catch(e){}}
 else{COMO=null;try{sessionStorage.removeItem("como")}catch(e){}}
 history.replaceState(null,"",location.pathname+(q.toString()?"?"+q:"")+location.hash)})();
var AC0=AC;if(COMO&&!AC0)COMO=null;if(COMO)AC={t:AC0.t,name:COMO.name||"Cliente",pic:""};
 
function accFirst(){return $Z("accFirst",this,arguments)}
 
function acWho(){return $Z("acWho",this,arguments)}


var AC_TONES=["#c2410c","#0f766e","#7c3aed","#be185d","#1d4ed8","#15803d","#b45309","#0e7490"];
function accTone(){return $Z("accTone",this,arguments)}

function accBtn(){var b=$("accBtn");if(!M.Auth||!M.Auth.client){b.hidden=true;return}b.hidden=false;b.classList.toggle("in",!!AC);
 b.innerHTML=AC?'<span class="av" style="background:'+accTone()+';color:#fff">'+esc(String(AC.name||"?").charAt(0).toUpperCase())+'</span><span class="nm"><i>Hola, </i>'+esc(accFirst())+"</span>":IC.user;
 var v=b.querySelector(".av");if(v){v.classList.toggle("ld",TXS==1);v.classList.toggle("ko",TXS==2)}}
function accOpen(){return $Z("accOpen",this,arguments)}

















function gesOk(){return $Z("gesOk",this,arguments)}
function buyOk(){return!!(AC&&AC.t&&M.Auth&&(M.Auth.buy||STK||COMO))}


function wkOk(){return!!(!COMO&&TX&&TX.acm)}
function accMenu(){return $Z("accMenu",this,arguments)}
function accPaint(){return $Z("accPaint",this,arguments)}







var TXS=0,txPick=null,txTry=0,txTm=0;
function txMem(){return $Z("txMem",this,arguments)}



function txSt(){return $Z("txSt",this,arguments)}
function txFail(){return $Z("txFail",this,arguments)}





IC.out='<svg viewBox="0 0 24 24"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5M5 12h11"/></svg>';
IC.warn='<svg viewBox="0 0 24 24"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.5"/></svg>';
IC.re='<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>';
document.addEventListener("keydown",function(e){if(e.key=="Escape"){var m=$("accMenu");if(m)m.hidden=true}});
window.addEventListener("scroll",function(){var m=$("accMenu");if(m&&!m.hidden)m.hidden=true},{passive:true});
function buyView(){return $Z("buyView",this,arguments)}
function gesBtn(on){var b=$("gesBtn");b.hidden=true;b.classList.toggle("on",!!on);
 if(!b.firstChild)b.innerHTML=IC.ges}
IC.pal='<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.8-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>';
function gesView(){return $Z("gesView",this,arguments)}





function accView(){return $Z("accView",this,arguments)}








var SY=null,syT=0,syN=0,syK=["cart","pcs","addr"];


var VAS=null;


var VC=null;

function stGet(k){if(VAS)return VAS[k]?JSON.parse(JSON.stringify(VAS[k])):null;if(VC&&k in VC)return JSON.parse(JSON.stringify(VC[k]));try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function stSet(k,v){if(VAS){VAS[k]=v;return}if(VC&&k in VC){VC[k]=v;return}try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}



var OSK=["dlv","eta2","pay","paymx"];
function osHas(){return $Z("osHas",this,arguments)}
var OS={getItem:function(k){var o=getCart().o;if(osHas(o,k))return typeof o[k]=="string"?o[k]:null;if(VAS||VC)return null;try{return localStorage.getItem(k)}catch(e){return null}},
 setItem:function(k,v){osPut(k,v==null?null:String(v))},removeItem:function(k){osPut(k,null)}};
function osPut(){return $Z("osPut",this,arguments)}
 
function osMigrate(){if(VAS||VC)return;var c=getCart(),o=c.o&&typeof c.o=="object"?c.o:{},ch=0;
 try{OSK.forEach(function(k){var v=localStorage.getItem(k);if(v!=null){if(!osHas(o,k)){o[k]=v;ch=1}localStorage.removeItem(k)}});
  if(!c.mt&&(localStorage.getItem("mnt")||localStorage.getItem("mntx"))){c.mt=mtSt();ch=1}localStorage.removeItem("mnt");localStorage.removeItem("mntx")}catch(e){}
 if(ch){c.o=o;setCart(c)}}
 
function cartEmpty(){var c=getCart();setCart({items:[],o:c.o,mt:c.mt})}
function vaEnter(){return $Z("vaEnter",this,arguments)}
function syGet(){if(!SY){try{SY=JSON.parse(localStorage.getItem("sy")||"null")}catch(e){}if(!SY||typeof SY!="object")SY={}}
 syK.forEach(function(k){if(!SY[k]||typeof SY[k]!="object")SY[k]={r:0,d:0}});return SY}
function sySet(){try{localStorage.setItem("sy",JSON.stringify(SY))}catch(e){}}




function adGet(){return $Z("adGet",this,arguments)}



function adAlt(){return $Z("adAlt",this,arguments)}
function shZones(){return M.Ship&&Array.isArray(M.Ship.zones)?M.Ship.zones:[]}









function shVar(){return $Z("shVar",this,arguments)}

function shOf(){return $Z("shOf",this,arguments)}





IC.fit='<svg viewBox="0 0 24 24"><path d="M7 10h14l-4-4M17 14H3l4 4"/></svg>';    
IC.clock='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
IC.shop='<svg viewBox="0 0 24 24"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0"/><path d="M5 11.5V20h14v-8.5"/><path d="M10 20v-5h4v5"/></svg>';
function dlPk(){try{return OS.getItem("dlv")=="pk"}catch(e){return false}}











function tvPr(){return $Z("tvPr",this,arguments)}

 






 
function tvCur(){return $Z("tvCur",this,arguments)}








var TVV={},TVQ={},TVL={};
 











function tvTxt(){return $Z("tvTxt",this,arguments)}

function tvWhen(){return $Z("tvWhen",this,arguments)}
function dlOff(){return!!(M.Ship&&(M.Ship.geo||shZones().length||M.Ship.areas))}




IC.rcp='<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>';
IC.bag='<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>';
IC.tag='<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>';
var BUYM=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],BUYT={};

var BUYS={envio:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',montaje:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'};





function comoGet(){if(!COMO||COMO.ok||comoGet.busy||!M.Auth||!M.Auth.url)return;comoGet.busy=1;comoBar();
 fT(M.Auth.url+"/como",{method:"POST",body:JSON.stringify({t:AC0.t,as:COMO.id})}).then(function(r){return r.ok?r.json():null}).then(function(d){comoGet.busy=0;
  if(!d){toast("No se puede ver como ese cliente",3000);comoExit();return}
  COMO={id:COMO.id,ok:1,name:d.name,linked:d.linked,addr:d.addr||{},phones:d.phones||[]};try{sessionStorage.setItem("como",JSON.stringify(COMO))}catch(e){}
  AC={t:AC0.t,name:d.name||"Cliente",pic:""};comoBar();accBtn();route(true)}).catch(function(){comoGet.busy=0})}
function comoExit(){return $Z("comoExit",this,arguments)}
function comoBar(){return $Z("comoBar",this,arguments)}






IC.pin='<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
IC.gps='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';
IC.fsIn='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
IC.fsOut='<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
IC.map='<svg viewBox="0 0 24 24"><path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>';
var PTV={},PTQ={};
function gOk(g){return Array.isArray(g)&&g.length==2&&isFinite(g[0])&&isFinite(g[1])}



 



var ETV={},ETQ={};








function etSel(){return $Z("etSel",this,arguments)}








function etOn(s){return!!(s.k&&s.x&&adAlt())}


function etDest(){return $Z("etDest",this,arguments)}
 






function etDn(){return $Z("etDn",this,arguments)}
function etWin(){return $Z("etWin",this,arguments)}
function etTxt(r){return r?etDn(r.d)+", "+etWin(r.a,r.b):""}
function etAsk(s){return etDn(s.d)+(s.k?", "+etWin(s.a,s.b):"")}


var ET_MIN=60;



var ET_TAG="consúltanos";
function etDif(){return $Z("etDif",this,arguments)}





function gLink(){return $Z("gLink",this,arguments)}
var MLB=null;



 

function syHas(){return $Z("syHas",this,arguments)}
function syLocal(k,v){stSet(k,v)}
function syOn(){return!COMO&&!VAS&&!VC&&!!(AC&&AC.t&&M.Auth&&M.Auth.client)}
function syMark(k){if(VAS)return;if(VC){if(TX&&TX.vcm)TX.vcm(k);return}syGet()[k].d=1;sySet();syN++;if(syOn()){clearTimeout(syT);syT=setTimeout(syPush,1500)}}
function syPost(){return $Z("syPost",this,arguments)}
function syPush(){return $Z("syPush",this,arguments)}
function syMerge(){return $Z("syMerge",this,arguments)}
function syPull(fresh){if(!syOn())return;var S=syGet();if(fresh)syK.forEach(function(k){S[k]={r:0,d:0}});
 syPost().then(function(d){if(!d)return;if(d.va){vaEnter(d);return}acWho(d.who);var ch=0;syK.forEach(function(k){var sv=d[k],l=S[k];
   if(!sv){if(syHas(k))l.d=1;return}
   if(sv.r==l.r)return;
   if(l.d||(!l.r&&syHas(k))){syMerge(k,sv.v);l.d=1}else syLocal(k,sv.v);
   l.r=sv.r;ch=1});
  czL=0;sySet();if(ch){cartCount();PCS=pcLoad();route(true)}syPush()}).catch(function(){})}
 

var waT=0;
function accWa(rm){if(COMO){var w=$("accWa");if(w)w.innerHTML=(COMO.phones||[]).length?COMO.phones.map(function(p){return'<p class="an">+'+esc(p)+"</p>"}).join(""):'<p class="an">Sin WhatsApp confirmado</p>';return}if(!AC||!$("accWa"))return;
 fT(M.Auth.url+"/phone",{method:"POST",body:JSON.stringify(rm?{t:AC.t,rm:rm}:{t:AC.t})}).then(function(x){return x.ok?x.json():null}).then(function(d){
  var e=$("accWa");if(!d||!d.phones||!e)return;
  if(accWa.n!=null&&d.phones.length>accWa.n){clearInterval(waT);waT=0;toast("WhatsApp confirmado",2500)}
  accWa.n=d.phones.length;
  e.innerHTML=(d.phones.length||(d.wa&&M.Cell>0)?"<label>WhatsApp</label>":"")+d.phones.map(function(p){return'<div class="ph">'+IC.wa+"<span>+"+esc(p)+'</span><button data-prm="'+esc(p)+'" aria-label="Quitar">'+IC.x+"</button></div>"}).join("")+
   (d.wa&&M.Cell>0?'<a class="'+(d.phones.length?"lk":"btn wao")+'" id="accWaGo" target="_blank" rel="noopener" href="'+esc(waUrl(d.text))+'">'+(d.phones.length?"Añadir otro WhatsApp":IC.wa+"Confirmar mi WhatsApp")+"</a>"+
    (waT?'<p class="wt">Envía el mensaje que se abrió</p>':""):"")}).catch(function(){})}
function accWaWait(){return $Z("accWaWait",this,arguments)}



function accOut(){return $Z("accOut",this,arguments)}



var STK=null,stkAt=0,STKv={},IC_BOX='<svg viewBox="0 0 24 24"><path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4z"/><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9"/></svg>';
function stkGet(force){if(COMO){comoBar();comoGet();return}if(!AC||!AC.t||!M.Auth||!M.Auth.url)return;var n=Date.now();if(!force&&n-stkAt<60000)return;stkAt=n;if(!TX&&txMem())txSt(1);
 fT(M.Auth.url+"/stock",{method:"POST",body:JSON.stringify({t:AC.t})}).then(function(x){if(!x.ok&&x.status>=500)throw 0;return x.ok?x.json():null}).then(function(d){
  if(!d){if(!TX)txSt(0);return}if(d.t&&AC){AC.t=d.t;try{localStorage.setItem("acct",JSON.stringify(AC))}catch(e){}}
  if(d.x)txGet(d.xh);else{if(!TX)txSt(0);txMem(null);if(!TX&&/[?&](uso=|gestion)/.test(location.search))go("./",1)}var o=JSON.stringify(STK);STK=d.team?d:null;if(JSON.stringify(STK)!=o)route(true)}).catch(function(){if(!TX&&(TXS||txMem()))txFail()})}
 
var TX=null,txL=0;




var CX=null;
function cmpLoad(){if(!M.Cmp||CX||cmpLoad.b)return;cmpLoad.b=1;
 fetch(new URL("cmp.js",ROOT).href).then(function(r){return r.ok?r.text():null}).then(function(c){if(!c){cmpLoad.b=0;return}
  CX=new Function("X","T",c)({M:M,pub:1,esc:esc,slug:toSlug,ac:function(){return null},
   prod:function(s){return getJSON("data/products/"+enc(s)+".json")},ev:function(v){T("cmp",v,true)},nwUsed:nwUsed,nwTags:nwTags,wa:M.Cell>0?waUrl:null},{cb:null,f:null});
  LK="";if(!$("vList").hidden)list();
  if(gal&&$("pCmp")&&!$("pCmp").firstChild&&(!gal.x||window.__xcmpTeam&&!gal.x.nf)){CX.f(gal.slug,$("pCmp"),gal.x);nwTags()}nwLater()}).catch(function(){cmpLoad.b=0})}





var NW=[{id:"cmp",ev:"cmp",days:28,s:function(){return M.Cmp&&CX?String(M.Cmp.s||""):null},
  at:function(){var L=document.querySelectorAll("#vList .card .xcmpb");for(var i=0;i<L.length;i++){var r=L[i].getBoundingClientRect();if(r.width&&r.top>=70&&r.bottom<=innerHeight-150)return L[i]}return L.length?0:null},
  tag:function(){return document.querySelector('#pCmp .xcsn[aria-checked="false"] b')},
  h:"Nuevo: comparar",t:"Toca este botón en dos o más artículos del mismo tipo y míralos lado a lado."}];
function nwSt(){return $Z("nwSt",this,arguments)}
function nwPut(id,o){try{localStorage.setItem("nw:"+id,JSON.stringify(o))}catch(e){}}

function nwUsed(id){var o=nwSt(id);if(!o.done){o.done=1;nwPut(id,o)}nwOff();[].forEach.call(document.querySelectorAll(".nwTag"),function(e){e.remove()})}
function nwOff(){var b=$("nwTip");if(b)b.remove();[].forEach.call(document.querySelectorAll(".nwOn"),function(e){e.classList.remove("nwOn")})}
function nwLater(){nwOff();clearTimeout(nwLater.t);nwLater.t=setTimeout(function(){later(nwTry)},700)}
 
function nwScroll(){if(nwScroll.r)return;nwScroll.r=1;requestAnimationFrame(function(){nwScroll.r=0;if(!$("nwTip"))nwTry()})}
function nwTry(){return $Z("nwTry",this,arguments)}
 

function nwTags(){return $Z("nwTags",this,arguments)}
var txK=0;
function txGet(){return $Z("txGet",this,arguments)}

function qMax(s){return STK&&STK.q&&STK.q[s]!=null?STK.q[s]:99}
 
function stkBtn(s,q,sm){if(!STK||!STK.q||STK.q[s]==null)return"";var n=STK.q[s],no=q>n,on=no||STKv[s],u=STK.u&&STK.u[s],v;
  
 if(!u)v="<b>"+n+"</b>";else v=(u[0]>0?"<b>"+u[0]+"</b>"+(sm?"":" ·"):"")+'<b class="ob">'+(sm&&u[0]>0?"+":"")+u[1]+(sm?"":" OpenBox")+"</b>";
 return'<button type="button" class="stk'+(on?" on":"")+(no?" no":"")+'" data-stk="'+esc(s)+'" data-sq="'+(q||0)+'"'+(sm?' data-sm="1"':"")+
  ' aria-label="Existencias" title="Existencias">'+IC_BOX+(on?(sm?"":" ")+v:"")+"</button>"}
document.addEventListener("click",function(e){var t=e.target.closest("[data-stk]");if(!t)return;e.preventDefault();e.stopPropagation();
 var s=t.getAttribute("data-stk");STKv[s]=!STKv[s];t.outerHTML=stkBtn(s,+t.getAttribute("data-sq")||0,t.hasAttribute("data-sm"))},true);
function ymd(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
 
function tVisit(){var d=new Date(),day=ymd(d),ss=null,last="";
 try{ss=sessionStorage.getItem("tv");sessionStorage.setItem("tv","1")}catch(e){}if(ss)return;
 try{last=localStorage.getItem("tl")||"";localStorage.setItem("tl",day)}catch(e){}
 tNew=true;T("v","1");
 if(last!=day){T("u","d");if(last<ymd(new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay())))T("u","w");if(last.slice(0,7)!=day.slice(0,7))T("u","m");if(!last)T("u","n")}
 T("mode",standalone?"app":"web");T("dev",window.innerWidth<760?"tel":"pc");
 tOrig=tSrc();try{sessionStorage.setItem("ts",tOrig)}catch(e){}T("src",tOrig);
 var sg=cSig(),co="",cl="";try{co=localStorage.getItem("co")||"";cl=localStorage.getItem("cl")||""}catch(e){}
 if(sg&&sg!=co){tCk("con");tCk("trae");if(sg!=cl){try{localStorage.setItem("cl",sg)}catch(e){}getCart().items.forEach(function(i){T("left",i.productId)})}}}
 
function tSrc(){var d=tDe.toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,24),h="",i,K=[["facebook","facebook"],["fb.","facebook"],["instagram","instagram"],["revolico","revolico"],["whatsapp","whatsapp"],["wa.me","whatsapp"],["telegram","telegram"],["t.me","telegram"],["google","google"],["bing","bing"],["youtube","youtube"],["tiktok","tiktok"]];
 if(d)return d;if(standalone)return"app";try{h=new URL(document.referrer).hostname.toLowerCase().replace(/^www\./,"")}catch(e){}
 if(!h||h==location.hostname)return"directo";for(i=0;i<K.length;i++)if(h.indexOf(K[i][0])>=0)return K[i][1];return("web:"+h).slice(0,60)}
 
function cSig(){return getCart().items.map(function(i){return i.productId+"*"+i.qty}).sort().join(",")}
function tCk(s){var f="";try{f=sessionStorage.getItem("ck")||"";if(f.indexOf(s+",")>=0)return;sessionStorage.setItem("ck",f+s+",")}catch(e){}T("ck",s,true)}
 
function tView(n,sig){if(tLast==n+"|"+sig)return false;tLast=n+"|"+sig;if(tNew){tNew=false;T("land",n)}T("pv",n);return true}


var NAV0=location.href,ROOT=location.href.split(/[?#]/)[0].replace(/a\/[^\/]+\.html$/,"").replace(/index\.html$/,"");
(function(){var b=document.createElement("base");b.href=ROOT;document.head.appendChild(b)})();
function pUrl(slug){return"a/"+enc(slug)+".html"}

 
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function money(n){return(n||0).toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:0})}



function pxN(p){var n=Date.now(),c=M.Prices||{};if(p.Was>p.Price&&Date.parse(p.WasTo)>n){if(c.amt&&!(p.Discount>0))p.Discount=p.Was-p.Price}else delete p.Was;
 if(!(Date.parse(p.Up)>n&&c.up))delete p.Up}
function pxOff(p){return p.Discount>0||!!p.Was}
function pxRb(p){return p.Was&&(M.Prices||{}).red?" rb":""}
function pxTag(p,t){t=t||"span";return p.Was?"<"+t+' class="pxl">Antes <s>'+money(p.Was)+"</s></"+t+">":p.Up?"<"+t+' class="pxl pup">'+esc(M.Prices.up)+"</"+t+">":""}
function usd(n){return money(n)+'<small class="cur">USD</small>'}
var ACC={"á":"a","é":"e","í":"i","ó":"o","ú":"u","ü":"u","ñ":"n","Á":"A","É":"E","Í":"I","Ó":"O","Ú":"U","Ü":"U","Ñ":"N"};
function norm(s){if(!s||!s.trim())return"";return s.replace(/[áéíóúüñÁÉÍÓÚÜÑ]/g,function(c){return ACC[c]}).replace(/[^\w-]/g,"_").toLowerCase()}


function qWords(q){return String(q||"").split(" ").map(norm).filter(Boolean).map(function(w){var m=/^(\d*)(mhz|mt_s|mts)$/.exec(w)||/^(\d+)(mt)$/.exec(w);return m?[m[1]+"mhz",m[1]+"mt_s",m[1]+"mts"]:
  
 w.length>3&&/[a-z]s$/.test(w)&&!/\d/.test(w)?[w,w.slice(0,-1)].concat(w.length>5&&/[^aeiou]es$/.test(w)?[w.slice(0,-2)]:[]):[w]})}


 
var SUB_OLD={disipador_por_aire:["disipador",'{"Tipo":["gPor aire"]}'],disipador_liquido:["disipador",'{"Tipo":["gLíquido"]}']};
var SYN={microprocesador:"cpu procesador micro",board:"motherboard mother mobo placa tarjeta_madre placa_base",memoria_ram:"ram",ram:"memoria",
 disipador:"cooler refrigeracion",liquido:"aio liquida water",aire:"por_aire torre ventilador",disco_solido:"ssd nvme almacenamiento",
 disco_duro:"hdd disco_mecanico almacenamiento",disco_externo:"externo usb almacenamiento",tarjeta_grafica:"gpu grafica video",
 fuente:"psu fuente_de_poder power",chasis:"case gabinete caja torre",monitor:"pantalla display",teclado:"keyboard",mouse:"raton",
 auriculares:"audifonos headset cascos",auricular:"audifonos headset cascos",webcam:"camara",control:"mando gamepad joystick",red:"wifi ethernet",
 bateria:"ups",inversor:"ups",celular:"telefono movil"};


function qSyn(c,s,kk){var k=norm(s),x=(M&&M.Syn)||{},o=(SYN[k]||"")+(kk?" "+norm(kk)+" "+(SYN[norm(kk)]||""):"");Object.keys(x).forEach(function(n){if(norm(n)==k)o+=" "+x[n]});return o.split(" ").map(norm).filter(Boolean)}
 
function qK(p){return String(p.K||"").split(" ").map(norm).filter(Boolean)}
function qHit(t,ws){for(var i=0;i<ws.length;i++){for(var j=0;j<ws[i].length&&t.indexOf(ws[i][j])<0;j++);if(j==ws[i].length)return false}return true}
var CH="0123456789abcdefghijklmnopqrstuvwxyz";
function hash36(s){var h=0,i,o="";for(i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))&2147483647;while(h>0){o=CH[h%36]+o;h=Math.floor(h/36)}return o||"0"}
function toSlug(t){if(!t)return"";var s=t.toLowerCase().replace(/[^a-z0-9\s-]/g,"").replace(/ /g,"-").replace(/-+/g,"-").replace(/^-+/,"").replace(/-+$/,"");if(s.length>50)s=s.substring(0,50)+"-"+hash36(s);return s}
function words(p){return(p.Features||[]).concat(p.Label.split(" ")).reduce(function(a,e){return a.concat(e.split("-"))},[]).filter(function(w){return w.length>1})}




var IQ={ok:window.__iq||{},fly:{},n:0,v:0,hold:0,did:0,io:null,k:0};
function iq(u){return u&&window.IntersectionObserver&&window.MutationObserver&&!IQ.ok[u]&&!IQ.fly[u]?'data-iq="'+u+'"':'src="'+u+'"'}
function iqGo(g,vis){var u=g.getAttribute("data-iq");if(!u)return;g.removeAttribute("data-iq");if(IQ.io)IQ.io.unobserve(g);
 if(IQ.ok[u]||IQ.fly[u]){g.src=u;return}
 IQ.fly[u]=1;IQ.n++;if(vis)IQ.v++;
 var d=0,t,end=function(e){if(d)return;d=1;clearTimeout(t);delete IQ.fly[u];if(e&&e.type=="load")IQ.ok[u]=1;IQ.n--;if(vis)IQ.v--;IQ.did=1;iqPump()};
 t=setTimeout(end,20000);g.addEventListener("load",end);g.addEventListener("error",end);g.src=u}
function iqPump(){if(IQ.hold>0||half()&&window.__B.rush)return;
 var H=window.innerHeight,W=window.innerWidth,a=document.querySelectorAll("img[data-iq]"),i,r,near=[];
 for(i=0;i<a.length;i++){r=a[i].getBoundingClientRect();if(!r.width||half()&&a[i].closest(".hsd:not(.on)"))continue;
  if(r.bottom>0&&r.top<H&&r.right>0&&r.left<W){if(IQ.n<(half()&&window.__B.slow?2:6))iqGo(a[i],1)}
  else if(r.bottom>-600&&r.top<H+1200)near.push(a[i])}
 if(IQ.v)return;
 if(IQ.did)calmGo();
 if(half())return;
 for(i=0;i<near.length&&IQ.n<3;i++)iqGo(near[i],0)}
function iqSee(){
 if(!IQ.io)IQ.io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting){iqPump();return}},{rootMargin:"300px 100px"});
 [].forEach.call(document.querySelectorAll("img[data-iq]"),function(g){if(!g._iq){g._iq=1;IQ.io.observe(g)}});
 clearTimeout(IQ.k);IQ.k=setTimeout(function(){if(!ready)return;IQ.did=1;iqPump()},400)}
function iqHold(g){IQ.hold++;var d=0,t,end=function(e){if(d)return;d=1;clearTimeout(t);if(e&&e.type=="load")IQ.ok[g.getAttribute("src")]=1;IQ.hold--;IQ.did=1;iqPump()};
 t=setTimeout(end,8000);g.addEventListener("load",end,{once:true});g.addEventListener("error",end,{once:true})}


var CALM={f:[],on:0,t:0};
function calm(f){if(CALM.on){f();return}CALM.f.push(f);if(!CALM.t)CALM.t=setTimeout(calmGo,6000)}
function calmGo(){if(CALM.on)return;if(half()){later(calmGo);return}CALM.on=1;clearTimeout(CALM.t);CALM.f.splice(0).forEach(function(f){try{f()}catch(e){}})}
if(window.IntersectionObserver&&window.MutationObserver)new MutationObserver(iqSee).observe(document.documentElement,{childList:true,subtree:true});
else setTimeout(calmGo,2500);
function thumb(p){return"images/products/"+enc(p.slug)+"-0.webp?v="+p.v}
function toast(t,ms){var e=$("toast");e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){e.hidden=true},ms||1600)}

 
function notEval(x,p){
 var v={discount:p.Discount>0?"- "+money(p.Discount):"",status:p.Es?p.Dt||ES_T[p.Es]:p.St||(p.Def===true?M.ProductDefStatus:M.ProductStatus),category:norm(p.Category),subcategory:norm(p.SubCategory)},i=0;
 x=x.replace(/'([^']*)'/g,function(m,s){i++;v["["+i+"]"]=s;return"["+i+"]"});
 var q=x.split("?");
 if(q.length>1){var c=v[q[0]],ab=q[1].split(":");if(ab.length!=2)return q[1];return(c==null||c.length==0||c==0)?v[ab[1]]:v[ab[0]]}
 return v[x]}
function note(t,p){if(!t)return"";return t.replace(/{([^}]*)}/g,function(m,x){var r=notEval(x,p);return r==null?"":r})}




var ES_T={n:"A estrenar",p:"De una PC nueva",x:"De exhibición",u:"De uso"},CJ_T={s:["Caja sellada","Nadie la ha abierto: la abres tú."],a:["Caja abierta","Trae su caja, sin el sello."],n:["Sin caja","Viene sin su caja de venta."],b:["Brown Box",""],g:["Bulk",""]},
 ES_C={n:"",p:" nu",x:" am",u:" am"},ES_I={
 n:'<path stroke-width="3" d="m5 12.5 4.5 4.5L19 7.5"/>',p:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9.5 7h5M9.5 10.5h5M12 17h.01"/>',x:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',u:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'},CJ_I={
 s:'<g stroke-width="1.7"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5Z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/><path d="m7.5 5.25 9 4.5v3.7"/></g>',
 a:'<path d="M4 10v8l8 3 8-3v-8M12 13v8"/><path d="M12 13 4 10 1.5 6.5 9 4l3 3 3-3 7.5 2.5L20 10Z"/>',
 n:'<path d="M3 8l9-5 9 5v8l-9 5-9-5V8Z"/><path d="M3 8l9 5 9-5M12 13v8"/><path class="esh" stroke-width="5" d="M3 3l18 18"/><path d="M3 3l18 18"/>'};
function esOn(p){return!!(p&&p.Es&&ES_T[p.Es]&&/\{status\}/.test(M.Not1||""))}
function esTag(p,f){
 var ic=function(d,n){return'<svg viewBox="0 0 24 24" width="'+n+'" height="'+n+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"},
  t=ES_T[p.Es],c="b1 es"+ES_C[p.Es],dt=p.Dt?'<span class="b1 es am">'+esc(p.Dt)+"</span>":"";
 if(!f)return dt||'<span class="'+c+'">'+ic(ES_I[p.Es],12)+t+"</span>";
 var j=CJ_I[p.Cj]&&CJ_T[p.Cj];
 return(j?'<span class="esw"><button type="button" class="'+c+'" data-esb aria-label="'+esc(t+". "+j[0]+". "+j[1])+'">'+ic(CJ_I[p.Cj],17)+t+'</button><span class="esb" role="tooltip"><b>'+j[0]+"</b>"+j[1]+"</span></span>":'<span class="'+c+'">'+ic(ES_I[p.Es],13)+t+"</span>")+dt}
document.addEventListener("click",function(e){var w=e.target.closest&&e.target.closest(".esw");[].forEach.call(document.querySelectorAll(".esw.on"),function(x){if(x!=w)x.classList.remove("on")});if(w&&e.target.closest("[data-esb]"))w.classList.toggle("on")});
document.addEventListener("keydown",function(e){if(e.key=="Escape")[].forEach.call(document.querySelectorAll(".esw.on"),function(x){x.classList.remove("on")})});
window.xEs={s:ES_T,c:CJ_T,tag:esTag};    
function badges(p){var a=note(M.Not1,p),b=note(M.Not2,p);return(esOn(p)?esTag(p,0):a?'<span class="b1">'+esc(a)+"</span>":"")+(b?'<span class="b2">'+esc(b)+"</span>":"")}

 




function fT(){return $Z("fT",this,arguments)}
 
function get1(u,o,hd){
 var c=window.AbortController?new AbortController():null,t,arm=function(ms){clearTimeout(t);t=setTimeout(function(){c&&c.abort()},ms)};o=o||{};if(c)o.signal=c.signal;arm(60000);
 return fetch(u,o).then(function(r){if(r.status==404){var e=new Error("404");e.gone=true;throw e}if(!r.ok)throw new Error(r.status);if(hd)hd(r);arm(30000);
  if(!r.body||!r.body.getReader||!window.TextDecoder)return r.text();
  var g=r.body.getReader(),dc=new TextDecoder(),x="";
  return(function nx(){return g.read().then(function(k){if(k.done)return x+dc.decode();arm(30000);x+=dc.decode(k.value,{stream:true});return nx()})})()
 }).then(function(x){clearTimeout(t);return x},function(e){clearTimeout(t);throw e})}
function getJSON(u,tries,hd){
 tries=tries||4;var i=0;
 function once(){return get1(u,null,hd).then(JSON.parse).catch(function(e){if(e.gone||++i>=tries)throw e;return new Promise(function(ok){setTimeout(ok,1500*i)}).then(once)})}
 return once()}
 
document.addEventListener("error",function(e){var g=e.target;if(!g||g.tagName!="IMG"||!g.getAttribute("src"))return;
 var n=(g._n||0)+1;g._n=n;if(n>3){g.classList.add("bad");return}
 setTimeout(function(){if(g.isConnected)g.src=g.getAttribute("src")},2000*n)},true);
document.addEventListener("load",function(e){var g=e.target;if(g&&g.tagName=="IMG"){g._n=0;g.classList.remove("bad")}},true);
window.addEventListener("online",function(){[].forEach.call(document.querySelectorAll("img.bad"),function(g){g._n=0;g.src=g.getAttribute("src")});if(!ready)load()});

 
function getCart(){var c=stGet("cart");
 if(!c||!Array.isArray(c.items))c={items:[]};
 c.items=c.items.filter(function(i){return typeof i.productId=="string"&&i.qty!=null});return c}


function ctOrd(l){var k={},n=0;cats.forEach(function(c){subOrd(c.name,c.subs).forEach(function(s){k[c.name+"|"+s]=n++})});
 function g(i){var p=bySlug[i.productId],r=p&&k[p.Category+"|"+p.SubCategory];return r==null?n:r}
 return l.map(function(i,j){return[i,g(i),j]}).sort(function(a,b){return a[1]-b[1]||a[2]-b[2]}).map(function(x){return x[0]})}
function setCart(c){stSet("cart",c);cartCount();syMark("cart")}
function inCart(s){return getCart().items.some(function(i){return i.productId===s})}
function cartCount(){var n=getCart().items.reduce(function(a,i){return a+(parseInt(i.qty,10)||0)},0);$("cartBtn").setAttribute("data-n",n)}
function setQty(s,q){var mx=qMax(s);if(q>mx){q=mx;toast("No hay más unidades",1800)}var c=getCart(),i=c.items.findIndex(function(x){return x.productId===s});
 if(q<=0){if(i>=0)c.items.splice(i,1)}else if(i>=0)c.items[i].qty=String(q);else c.items.push({productId:s,qty:String(q),pr:bySlug[s]?bySlug[s].Price:null,l:bySlug[s]?bySlug[s].Label:s});setCart(c);if(q>0)tCk("con")}

 
 
function ingest(r){
M=r[0]||{};var d=r[1]||{};all=[];bySlug={};cats=[];MV=null;mvF=0;
  Object.keys(d).forEach(function(c){var subs=[];cats.push({name:c,subs:subs});
   Object.keys(d[c]).forEach(function(s){subs.push(s);
    d[c][s].forEach(function(p){p.Category=c;p.SubCategory=s;p.slug=p.Slug||toSlug(p.Label);if(KW&&KW[p.slug])p.K=KW[p.slug];p.u=Date.parse(p.Update)||0;p.d=Date.parse(p.Date)||p.u;p.v=Math.floor(p.u/1000).toString(36);
     p.w=words(p).map(function(w){return w.toLowerCase()});p.f=p.w.map(norm);
     p.t=[norm(c),norm(s)].concat(qSyn(c,s,p.Kk),p.f,qK(p),[norm(p.Label)]).join(" ");pxN(p);all.push(p);bySlug[p.slug]=p})})});}


var KW=null;
function kwLoad(){if(!M.Kw||kwLoad.b)return;kwLoad.b=1;getJSON("data/kw.json",3).then(function(d){kwLoad.b=0;KW=d||{};
 all.forEach(function(p){var k=KW[p.slug];if(k&&p.K!==k){p.K=k;p.t+=" "+qK(p).join(" ")}});if(F.search&&!$("vList").hidden)list()},function(){kwLoad.b=0})}



var MV=null,mvF=0;
function mvGet(f){getJSON("data/moved.json",2).then(function(d){MV=d||{};f()},function(){mvF=1;f()})}
function mvTo(s){s=MV&&MV[s];return s&&bySlug[s]?s:""}
function load(quiet,nav){
 if(!quiet&&!ready){$("state").hidden=true;if(!$("grid").querySelector(".price"))$("grid").innerHTML=new Array(7).join('<div class="card sk"></div>')}
 return Promise.all([getJSON("data/manifest.json"),getJSON("data/products-index.json",0,function(r){LM=Date.parse(r.headers.get("Last-Modified")||"")||0})]).then(function(r){
  ingest(r);
  ready=true;cartChk();if(!M.Stats)TQ=[];tVisit();if(tm){toast(tm=="equipo"?"Este equipo cuenta como del negocio":tm=="no"?"Este equipo no se cuenta":"Este equipo cuenta como cliente",4000);tm=""}chrome();route(quiet&&!nav);introOff();calm(cmpLoad);later(kwLoad);
 }).catch(function(){if(ready)return;
  if(!$("grid").querySelector(".price"))$("grid").innerHTML="";$("state").hidden=false;$("state").innerHTML='No se pudo cargar el catálogo.<br>Revisa la conexión.<br><br><button class="btn" id="retry">Reintentar</button>';
  $("retry").onclick=function(){load()};introOff()})}
 
function trust(full){var a=[];
 if(M.Warranty)a.push([IC.shield,"Garantía",full?M.Warranty:M.Warranty.split(/\r?\n/)[0]]);
 if(M.CartShipping)a.push([IC.truck,"Envío",M.CartShipping]);
 if(M.CartPayMethod)a.push([IC.cash,"Pago",full?M.CartPayMethod:M.CartPayMethod.replace(/\s*\n\s*/g," · ")]);
 return a.map(function(x){return"<div>"+x[0]+"<span><b>"+x[1]+"</b><span>"+esc(x[2])+"</span></span></div>"}).join("")}




function s1(t){var m=/^[^.\n]+/.exec(String(t||"").replace(/\r/g,"").trim());return m?m[0].trim():""}
function pyList(){return $Z("pyList",this,arguments)}
function ptStrip(p){var a=[],t=wTerm(p);
 if(t||M.Warranty)a.push([IC.shield,t?"Garantía "+t:s1(M.Warranty)]);
 if(M.CartShipping)a.push([IC.truck,s1(M.CartShipping)]);
 if(M.CartPayMethod||pyOn())a.push([IC.cash,M.CartPayMethod?s1(M.CartPayMethod):pyList()]);
 return a.length?'<button type="button" class="ptr" id="pTr" aria-label="Garantía, envío y pago">'+a.map(function(x){return"<span>"+x[0]+esc(x[1])+"</span>"}).join("")+'<i>'+IC.r+"</i></button>":""}
function ptSheet(){return $Z("ptSheet",this,arguments)}














var SE={};later(seSet);
function seSet(){return $Z("seSet",this,arguments)}
 
var SGS='<path stroke="#8b9099" stroke-width=".7" d="M6 0v',SG={
 bulb:'<path fill="#8b9099" d="M4.6 0h2.8v3.2H4.6z"/><path fill="@" d="M6 3c2.5 0 4 2.1 4 4.5C10 10.6 8 14 6 14S2 10.6 2 7.5C2 5.1 3.5 3 6 3z"/>',
 flag:'<path fill="@" d="M.5 0h11L6 13z"/>',
 heart:SGS+'6"/><path fill="@" d="M6 14.5S1 10.7 1 7.3A2.6 2.6 0 0 1 6 6a2.6 2.6 0 0 1 5 1.3c0 3.4-5 7.2-5 7.2z"/>',
 star:SGS+'4.5"/><path fill="@" d="M6 4l1.5 3.1 3.4.5-2.5 2.4.6 3.4L6 11.8 3 13.4l.6-3.4L1.1 7.6l3.4-.5z"/>',
 leaf:SGS+'4.5"/><path fill="@" d="M6 4c2.8 1.6 4 3.6 4 5.6 0 2.2-1.7 3.9-4 4.9-2.3-1-4-2.7-4-4.9C2 7.6 3.2 5.6 6 4z"/>',
 ball:SGS+'5"/><circle fill="@" cx="6" cy="9" r="4"/>',
 flower:SGS+'5"/><g fill="@"><circle cx="6" cy="6.2" r="2.1"/><circle cx="8.9" cy="8.3" r="2.1"/><circle cx="7.8" cy="11.7" r="2.1"/><circle cx="4.2" cy="11.7" r="2.1"/><circle cx="3.1" cy="8.3" r="2.1"/></g><circle fill="#fff" fill-opacity=".85" cx="6" cy="9.2" r="1.5"/>',
 bat:SGS+'7"/><path fill="@" d="M0 6.5c1.9 0 2.7.8 3.2 2 .5-1.1 1.3-1.4 2-.8L5.4 6l.6 1.1.6-1.1.2 1.7c.7-.6 1.5-.3 2 .8.5-1.2 1.3-2 3.2-2-.6 2.8-1.8 4.7-3.6 4.7-.9 0-1.5.6-2.4 1.9-.9-1.3-1.5-1.9-2.4-1.9C1.8 11.2.6 9.3 0 6.5z"/>',
 tag:SGS+'3"/><path fill="@" fill-rule="evenodd" d="M6 2.5l4 3.2V14H2V5.7zM6 5.3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
 flake:SGS+'4.5"/><path stroke="@" stroke-width="1.3" stroke-linecap="round" fill="none" d="M6 4.5v9M2.1 6.8l7.8 4.4M9.9 6.8l-7.8 4.4"/>'};

 

 
function seNext(){return $Z("seNext",this,arguments)}
var SEF=null;       
function seDay(){var d=new Date();d.setHours(0,0,0,0);return d}
function seKey(){if(half())return"";var s=M.Season,d=seDay();
 if(SEF!=null)return SE[SEF]?SEF:"";
 if(!s||typeof s!="object")return"";
 if(s.mode=="auto"){var best="",bl=1e15;(Array.isArray(s.on)?s.on:[]).forEach(function(k){var w=seNext(k,d,1);if(w&&w[1]-w[0]<bl){bl=w[1]-w[0];best=k}});return best}
 var t=ymd(d);return SE[s.key]&&(!s.from||t>=s.from)&&(!s.to||t<=s.to)?s.key:""}

function seTxt(){return $Z("seTxt",this,arguments)}


 


 
var SEA=null;

 


 






 
function seTone(){return $Z("seTone",this,arguments)}



function seFit(){return $Z("seFit",this,arguments)}



var seRT=0;window.addEventListener("resize",function(){clearTimeout(seRT);seRT=setTimeout(function(){later(seFit)},150)});
var seUp=false;window.addEventListener("scroll",function(){var u=(window.pageYOffset||0)>40;if(u!=seUp){seUp=u;document.documentElement.classList.toggle("seup",u)}},{passive:true});
 
var SEGH={mercado:1};
function sePaint(){return $Z("sePaint",this,arguments)}
 
function seHero(){return $Z("seHero",this,arguments)}
 

 


function waUrl(text){return"https://wa.me/"+String(M.Cell||"").replace(/\D/g,"")+(text?"?text="+enc(text):"")}
function chrome(){
 var de=document.documentElement;if(M.Theme)de.setAttribute("data-theme",M.Theme);else de.removeAttribute("data-theme");
 var rgb=/^\s*\d+\s*,\s*\d+\s*,\s*\d+\s*$/.test(M.BackgroundColor||"")?"rgb("+M.BackgroundColor+")":"";
 if(rgb){var cc=M.BackgroundColor.split(",").map(Number),st=document.documentElement.style;st.setProperty("--bg",rgb);
  st.setProperty("--on",.299*cc[0]+.587*cc[1]+.114*cc[2]>165?"#14171c":"#fff")}
 if($("searchBox").firstElementChild.tagName!="svg")$("searchBox").insertAdjacentHTML("afterbegin",IC.search);accBtn();if(!syPull.did){syPull.did=1;
  osMigrate();    
  syPull();stkGet(1)}
 $("fCols").innerHTML=trust(false);
 var t=(M.Title||"").split(" "),h=Math.round(t.length/2);
 var sk=seKey(),se=SE[sk],nt=se?seTxt(sk):M.HeadNotification||"";
 if(M.Logo&&+M.LogoAt>0&&+M.LogoAt<=t.length)$("brand").setAttribute("aria-label",M.Title);else $("brand").removeAttribute("aria-label");
 $("brand").innerHTML=bnm(1)+
  (se&&SEA===-1?IC[se.i].replace("<svg",'<svg class="sei"'):"");
 $("note").hidden=!nt;$("note").className=se?"se":"";
 $("note").firstChild.innerHTML=(se&&nt?IC[se.i]:"")+esc(nt);if(!half())sePaint(sk);
 $("fFoot").textContent=M.Foot||"";$("fFoot").hidden=!M.Foot;
 $("fCopy").textContent="© "+new Date().getFullYear()+" "+(M.Title||"")+(M.Tagline?" · "+M.Tagline:"");
 $("wa").hidden=!(M.Cell>0);cartCount()}

 
function qs(){var o={},k;if(F.category)o.category=F.category;if(F.subcategory)o.subcategory=F.subcategory;if(F.feature)o.feature=F.feature;if(F.search)o.search=F.search;if(F.sort!="new")o.sort=F.sort;
 if(M.Filt&&F.subcategory&&fltN())o.fl=JSON.stringify(FS);
 var s=[];for(k in o)s.push(k+"="+enc(o[k]));return s.length?"./?"+s.join("&"):"./"}
 
function hN(){return(history.state&&history.state.n)||0}
function appWin(){return!!(window.matchMedia&&matchMedia("(display-mode:standalone),(display-mode:window-controls-overlay),(display-mode:fullscreen)").matches)||navigator.standalone===true||new URLSearchParams(location.search).get("demo")=="app"}
function goBack(){if(hN()>0)history.back();else go("./",true)}
function go(url,rep){if(rep)history.replaceState(history.state,"",new URL(url,ROOT).href);else history.pushState({n:hN()+1},"",new URL(url,ROOT).href);route()}
function route(keep){
 if(!ready)return;nwLater();if(!keep&&window.updNav&&updNav())return;stkGet();
 $("backBtn").hidden=!appWin()||(!/\/a\/[^\/]+\.html$/.test(location.pathname)&&!/[?&](?!demo=)[^=&]+/.test(location.search));
 var u=new URLSearchParams(location.search);if(/^\?[km]=/.test(location.search)){if(M.Mv&&!MV&&!mvF){mvGet(function(){route(keep)});return} ckOpen(u);history.replaceState(history.state,"",new URL("./?cart=1",ROOT).href);u=new URLSearchParams(location.search)}
 var pm=location.pathname.match(/\/a\/([^\/]+)\.html$/),p=pm?decodeURIComponent(pm[1]):u.get("p"),cart=pm?null:u.get("cart"),arm=!pm&&!p&&!cart&&bList().length&&u.has("armar")?(u.get("armar")||"*"):null,kt=!pm&&!p&&!cart&&!arm&&u.has("kits")&&kOn()?(u.get("kits")||"*"):null;if(kt)arm="kits";
 document.body.classList.toggle("czon",!!cart&&!p);if(!cart)czU=null;
 var accOn=$("vAcc").hidden?null:$("vAcc").dataset.s;$("vX").hidden=$("vAcc").hidden=true;
 if(!pm&&u.has("uso")&&!$("vList").hidden)listY=window.scrollY;
 gesBtn(!pm&&(u.has("gestion")||u.has("uso")));
 if(!pm&&u.get("cuenta")=="compras"){go("./?compras",1);return}
 if(!pm&&u.has("compras")){if(!AC||!AC.t){go("./",1);return}
  $("vList").hidden=$("vProd").hidden=$("vCart").hidden=$("vBuild").hidden=$("searchBox").hidden=$("cats").hidden=$("acc").hidden=true;$("vAcc").hidden=false;
  if(!keep||accOn!=="*b")buyView();if(!keep)window.scrollTo(0,0);return}
 if(!pm&&u.has("cuenta")){if(!AC||!AC.t){go("./",1);return}var sec=u.get("cuenta")||"";
  $("vList").hidden=$("vProd").hidden=$("vCart").hidden=$("vBuild").hidden=$("searchBox").hidden=$("cats").hidden=$("acc").hidden=true;$("vAcc").hidden=false;
  accView(sec,!!keep&&accOn===sec);if(!keep)window.scrollTo(0,0);return}
 if(!pm&&u.has("gestion")){if(!AC||!AC.t||COMO){go("./",1);return}
  $("vList").hidden=$("vProd").hidden=$("vCart").hidden=$("vBuild").hidden=$("searchBox").hidden=$("cats").hidden=$("acc").hidden=true;$("vAcc").hidden=false;
  gesView();if(!keep)window.scrollTo(0,0);return}
 if(!pm&&u.has("uso")){if(!AC||!AC.t){go("./",1);return}
  $("vList").hidden=$("vProd").hidden=$("vCart").hidden=$("vBuild").hidden=$("searchBox").hidden=$("cats").hidden=$("acc").hidden=true;
  var vx=$("vX");vx.hidden=false;if(TX)TX.view(u,vx);else vx.innerHTML='<div class="msg">Cargando…</div>';if(!keep)window.scrollTo(0,0);return}
 if(p&&!pm)history.replaceState(history.state,"",new URL(pUrl(p),ROOT).href);
 if(p&&!bySlug[p]&&M.Mv){if(mvTo(p)){go(pUrl(mvTo(p)),1);return}
  if(!MV&&!mvF){$("vList").hidden=$("vCart").hidden=$("vBuild").hidden=true;$("vProd").hidden=false;$("vProd").innerHTML='<div class="msg">Abriendo…</div>';mvGet(function(){route(keep)});return}}
 var wasList=!$("vList").hidden;
 if(wasList&&(p||cart||arm))listY=window.scrollY;
 $("vList").hidden=!!(p||cart||arm);$("vProd").hidden=!p;$("vCart").hidden=!cart||!!p;$("vBuild").hidden=!arm;$("searchBox").hidden=$("cats").hidden=!!(p||cart);
 waMsg="¡Hola! Me interesa saber más sobre tus artículos. ¿Podrías ayudarme?";
 document.title=M.Title||"Catálogo";
 if(p){if(tView("ficha",p))T(bySlug[p]?"p":"gone",p);product(p);if(!keep)window.scrollTo(0,0);return}
 if(cart){tView("cesta","");cartView();if(!keep)window.scrollTo(0,0);return}
 if(arm){tView("armador",arm);tabs(true);if(document.activeElement!=$("q"))$("q").value=kt&&u.get("kq")||"";qMark();if(kt)kView(kt);else bView();if(!keep){window.scrollTo(0,u.get("c")==null?bY:0);if(u.get("c")==null)bY=0}return}
 F.category=u.get("category")||"";F.subcategory=u.get("subcategory")||"";F.feature="";F.search=u.get("search")||"";F.sort=u.get("sort")||"new";FS=fltParse(u.get("fl"));
 if(SUB_OLD[F.subcategory]&&!cats.some(function(c){return c.subs.some(function(s){return norm(s)==F.subcategory})})){if(!u.get("fl"))FS=fltParse(SUB_OLD[F.subcategory][1]);F.subcategory=SUB_OLD[F.subcategory][0]}
 if($("q").value!=F.search&&document.activeElement!=$("q"))$("q").value=F.search;
 tView(F.category||F.subcategory||F.feature?"listado":"portada",F.category+"|"+F.subcategory+"|"+F.feature);
 if(F.category&&F.category!=tF.c)T("cat",F.category);if(F.subcategory&&(F.category!=tF.c||F.subcategory!=tF.s))T("sub",F.category+":"+F.subcategory);
 if(F.feature&&F.feature!=tF.f)T("kw",F.feature);tF={c:F.category,s:F.subcategory,f:F.feature};
 $("sort").value=F.sort;list();
 if(!wasList&&!keep)window.scrollTo(0,listY)}








var FD=null,FDb=0,FS={},FC={},FX=null,
 FCHK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 FARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
 FSLD='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
function fltLoad(){return $Z("fltLoad",this,arguments)}
var FSC={KB:1e-3,MB:1,GB:1e3,TB:1e6};
 












var FBG={};






















function sameLb(xs,sep){xs=xs.filter(function(x){return!xs.some(function(y){return y!==x&&x.indexOf(y+" ")===0})});var w=xs.map(function(x){return x.split(" ")}),h=w[0][0];
 return xs.length>1&&w.every(function(x){return x.length>1&&x[0]===h})?h+" "+w.map(function(x){return x.slice(1).join(" ")}).join(sep):xs.join(sep)}
function featTx(p){var a=p.Features||[],S=M.Same;if(p.Kl){var kz=function(x){return String(x).toLowerCase().replace(/[^a-z0-9]/g,"")},kl=p.Kl.map(kz);a=a.filter(function(x){return kl.indexOf(kz(x))<0})} 
 if(!S||a.length<2)return a.join(", ");a=a.slice();
 Object.keys(S).forEach(function(k){S[k].forEach(function(g){var h=g.filter(function(x){return a.indexOf(x)>=0});if(h.length<2)return;
  var i=Math.min.apply(null,h.map(function(x){return a.indexOf(x)}));a[i]=sameLb(h,"/");a=a.filter(function(x,j){return j===i||h.indexOf(x)<0})})});return a.join(", ")}







function fltBuild(){return $Z("fltBuild",this,arguments)}


var FXP={};

function fltG(){return $Z("fltG",this,arguments)}
function fltFor(pool){if(half()||!M.Filt||!F.subcategory||!pool.length)return null;if(!FD){fltLoad();return null}
 var c=pool[0].Category,s=pool[0].SubCategory,g=fltG(c,s,pool);if(!g)return null;var k=c+"|"+s+"|"+(g===(FD[c]&&FD[c][s])?0:1);return FC[k]||(FC[k]=fltBuild(g))}
function fltN(){var n=0;for(var k in FS)n+=FS[k].length;return n}
function fltOk(){return $Z("fltOk",this,arguments)}



function fltParse(v){try{var o=JSON.parse(v||"{}"),r={};for(var k in o)if(Array.isArray(o[k])&&o[k].length)r[k]=o[k].map(String);return r}catch(e){return{}}}


function fltSorts(){return $Z("fltSorts",this,arguments)}
 

 
function fltPaint(){return $Z("fltPaint",this,arguments)}




function fltSet(){return $Z("fltSet",this,arguments)}
 
var FO=null;

function fltOpen(){return $Z("fltOpen",this,arguments)}
document.addEventListener("click",function(e){var t=e.target.closest("[data-flo],[data-flt],[data-flx],[data-flc]");if(!t||!FX)return;e.preventDefault();
 if(t.hasAttribute("data-flo")){fltOpen(t.getAttribute("data-flo"),t);return}
 if(t.hasAttribute("data-flt")){var tn=t.getAttribute("data-flt");fltSet(tn,["t1"],!FS[tn]);return}
 if(t.hasAttribute("data-flc")){FS={};go(qs(),true);return}
 var n=t.getAttribute("data-flx"),f=FX.fields.filter(function(x){return x.name===n})[0];if(!f)return;
 if(t.hasAttribute("data-flg")){var g=t.getAttribute("data-flg");fltSet(n,f.opts.filter(function(x){return x.grp===g}).map(function(x){return x.key}),false)}else fltSet(n,[t.getAttribute("data-flk")],false)});
 
var SUB_SHORT={microprocesador:"Micro",memoria_ram:"RAM",disco_solido:"SSD",tarjeta_grafica:"Gráfica",disco_duro:"HDD"};
function chip(label,on,attr,val){return'<button class="chip'+(on?" on":"")+'" data-'+attr+'="'+esc(val)+'">'+esc(label)+"</button>"}





var XA0=null,XA=[];
function xAll(){if(COMO||!TX||!TX.xp)return[];var a=TX.xp(F)||[];if(a!==XA0){XA0=a;FC={};FXP={};XA=a.filter(function(p){p.slug=p.slug||toSlug(p.Label);return!bySlug[p.slug]}).map(function(p){
  p.u=Date.parse(p.Update)||0;p.d=Date.parse(p.Date)||p.u;p.w=words(p).map(function(w){return w.toLowerCase()});p.f=p.w.map(norm);
  p.t=[norm(p.Category),norm(p.SubCategory)].concat(qSyn(p.Category,p.SubCategory,p.Kk),p.f,qK(p),[norm(p.Label)]).join(" ");return p})}return XA}





var KICK_SHORT={microprocesador:"Micro",memoria_ram:"RAM",disco_solido:"SSD",tarjeta_grafica:"Gráfica",disco_duro:"HDD"};


function nmH(p){var b=p.Base,l=p.Label||"";return b&&l.indexOf(b)==0&&l.length>b.length?esc(b)+' <span class="nadd">'+esc(l.slice(b.length).trim())+"</span>":esc(l)}
function kickTx(p){var s=p.SubCategory||p.Category||"",k=p.Kk||"";return k&&norm(s).indexOf(norm(k))<0?((KICK_SHORT[norm(s)]||s)?(KICK_SHORT[norm(s)]||s)+" · ":"")+k:s}


function kickSh(p){var s=p.SubCategory||p.Category||"",c=KICK_SHORT[norm(s)];return c&&kickTx(p)==s?' data-s="'+esc(c)+'"':""}
function kFit(a){document.querySelectorAll(".kick[data-s]"+(a?"":":not([data-k])")).forEach(function(e){var f=e.getAttribute("data-f")||e.textContent;e.setAttribute("data-f",f);
 if(e.textContent!=f)e.textContent=f;if(!e.clientWidth)return;e.setAttribute("data-k",1);if(e.scrollWidth>e.clientWidth+1)e.textContent=e.getAttribute("data-s")})}
(function(){var q=0,t;function go(a){if(!q){q=1;requestAnimationFrame(function(){q=0;kFit(a)})}}
 new MutationObserver(function(){go(0)}).observe(document.documentElement,{childList:true,subtree:true});
 addEventListener("resize",function(){clearTimeout(t);t=setTimeout(function(){kFit(1)},150)});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){kFit(1)})})();


function cName(p,h){var l=p.Label||"",b=p.Base||l,k=p.Kl&&p.Kn&&p.Kn!=b;
 return'<a class="name'+(p.Kl?" n3":"")+'" data-nav href="'+h+'"'+(k?' data-n="'+esc(l)+'"':"")+">"+(k?nmH({Label:p.Kn+(l.indexOf(b)==0?l.slice(b.length):""),Base:p.Kn}):nmH(p))+"</a>"+
  (p.Kl&&p.Kl.length?'<span class="kdat">'+p.Kl.map(function(t){return"<b>"+esc(t)+"</b>"}).join("<i>·</i><wbr>")+"</span>":"")}
function card(p){var on=inCart(p.slug),h=p.xh?esc(p.xh):pUrl(p.slug);
 return'<article class="card'+(p.xh?" xtra":"")+'"><a class="pic" data-nav href="'+h+'"><img decoding="async" width="400" height="300" alt="" '+iq(p.xh?esc(p.xi||""):thumb(p))+">"+badges(p)+(TX&&TX.cb&&!COMO?TX.cb(p):"")+(CX?CX.cb(p):"")+"</a>"+stkBtn(p.slug,0,1)+
  '<div class="info"><span class="kick"'+kickSh(p)+'>'+esc(kickTx(p))+'</span>'+cName(p,h)+'<span class="feat">'+esc(featTx(p))+"</span>"+ 
  pxTag(p)+'<div class="row'+pxRb(p)+'"><span class="price">'+(p.Price>0?usd(p.Price):"")+"</span>"+(p.xh?"":'<button class="add'+(on?" on":"")+'" data-add="'+esc(p.slug)+'" aria-label="Cesta">'+(on?IC.ok:IC.plus)+"</button>")+"</div></div></article>"}


function subOrd(cat,list){var o=((M.SubOrder||{})[cat]||[]).map(norm);
 function k(s){var n=norm(s),i=o.indexOf(n);return[n=="otros"?2:i<0?1:0,i<0?0:i,n]}
 return list.slice().sort(function(a,b){var x=k(a),y=k(b);return x[0]-y[0]||x[1]-y[1]||(x[2]<y[2]?-1:x[2]>y[2]?1:0)})}
 
function tileImg(cat,sub){var T=M.Tiles||{},g=function(o){return(o&&o[cat]||{})[sub||""]};
 var im=g(T.img);if(im)return im;
 var k=g(T.pick);if(k&&bySlug[k])return thumb(bySlug[k]);
 var byP=T.auto=="price";
 return thumb(all.filter(function(p){return p.Category===cat&&p.SubCategory===sub}).sort(function(a,b){return byP?b.Price-a.Price:b.d-a.d})[0])}


var HOME={
 builders:function(b){if(!bList().length)return"";
  return bPromo(b.title,true)},
 cats:function(b){var h="";
  cats.forEach(function(c){var subs=c.subs.filter(function(sc){return all.some(function(p){return p.Category===c.name&&p.SubCategory===sc})});
   if(!subs.length)return;
   if(cats.length>1)h+='<div class="hcat">'+esc(c.name)+"</div>";
   h+='<div class="tiles">'+subOrd(c.name,subs).map(function(sc){
    return'<a class="tile" data-nav href="./?category='+enc(norm(c.name))+"&subcategory="+enc(norm(sc))+'"><img decoding="async" alt="" width="400" height="300" '+iq(tileImg(c.name,sc))+"><span>"+esc(sc||c.name)+"</span></a>"}).join("")+"</div>"});
  return h?"<section><h2>"+esc(b.title||"Explora por categoría")+"</h2>"+h+"</section>":""},
 offers:function(b){var r=all.filter(pxOff).sort(function(a,b){return b.d-a.d}).slice(0,16);
  return r.length?"<section><h2>"+esc(b.title||"Ofertas")+'</h2><div class="hrow">'+r.map(card).join("")+"</div></section>":""},
  
 "new":function(b){var t=b.days>0?Date.now()-b.days*864e5:0;
  var r=all.filter(function(p){return p.d>=t}).sort(function(a,b){return b.d-a.d}).slice(0,12);
  return r.length?"<section><h2>"+esc(b.title||"Novedades")+'</h2><div class="hrow">'+r.map(card).join("")+"</div></section>":""},
 trust:function(b){var t=trust(false);return t?(b.title?"<section><h2>"+esc(b.title)+"</h2>":"<section>")+'<div class="box trust htrust">'+t+"</div></section>":""}
};


function bnm(k){var t=(M.Title||"").split(" "),h=Math.round(t.length/2),la=M.Logo&&+M.LogoAt<=t.length?+M.LogoAt||0:0,
  lg=M.Logo&&k==1?'<img class="bi'+(la?" in":"")+'" alt="" src="images/icons/logo.png?v='+esc(M.Logo)+'">':"",
  sp=function(i){return i+1!=la?" ":k==2?'<span class="bns"> </span>':""},
  wd=function(a,b){for(var s="",i=a;i<b;i++)s+=(i>a?sp(i):"")+(i+1==la?(k==2?'<span class="bnl">'+esc(t[i].charAt(0))+"</span>":lg)+esc(t[i].slice(1)):esc(t[i]));return s};
 return(la?"":lg)+(t.length<2?"<b>"+wd(0,1)+"</b>":"<b>"+wd(0,h)+"</b>"+sp(h)+wd(h,t.length))}




var LGL={},LGK=null;
function lgLin(c){c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}
function lgY(r,g,b){return .2126*lgLin(r)+.7152*lgLin(g)+.0722*lgLin(b)}
function lgLum(img){var k=img.currentSrc||img.src;if(LGL[k])return LGL[k];if(!img.complete||!img.naturalWidth)return LGK;
 try{var w=48,h=Math.max(1,Math.round(48*img.naturalHeight/img.naturalWidth)),cv=document.createElement("canvas");cv.width=w;cv.height=h;
  var x=cv.getContext("2d");x.drawImage(img,0,0,w,h);var d=x.getImageData(0,0,w,h).data,s=0,t=0,a=0;
  for(var i=0;i<d.length;i+=4){var al=d[i+3]/255;if(!al)continue;s+=al*lgY(d[i],d[i+1],d[i+2]);t+=al*lgY(255-d[i],255-d[i+1],255-d[i+2]);a+=al}
  if(a)LGK=LGL[k]=[s/a,t/a]}catch(e){}return LGL[k]||LGK}
function lgCol(v){var m=String(v||"").match(/[\d.]+/g);return m&&m.length>=3?[+m[0],+m[1],+m[2],m.length>3?+m[3]:1]:[0,0,0,0]}
function lgGr(v){if(!v||v=="none")return null;if(v.indexOf("url(")>=0)return 0;var m=v.match(/rgba?\([^)]*\)/g);if(!m)return null;
 var a=[0,0,0,0];m.forEach(function(x){var c=lgCol(x);for(var i=0;i<4;i++)a[i]+=c[i]/m.length});return a}
function lgBg(e){var L=[];for(;e&&e.nodeType==1;e=e.parentElement){var b=getComputedStyle(e,"::before"),o=getComputedStyle(e),
  bv=b.content!="none"&&parseFloat(b.width)>=e.offsetWidth*.9&&parseFloat(b.height)>=e.offsetHeight*.9,
  tx=function(x){return(x.backgroundClip||x.webkitBackgroundClip)=="text"},
  cs=[bv&&!tx(b)&&lgGr(b.backgroundImage),bv&&lgCol(b.backgroundColor),!tx(o)&&lgGr(o.backgroundImage),lgCol(o.backgroundColor)],stop=0;
  for(var j=0;j<4;j++){var c=cs[j];if(c===0)return null;if(c&&c[3]>0){L.push(c);if(c[3]>.98){stop=1;break}}}if(stop)break}
 var r=[255,255,255];for(var i=L.length-1;i>=0;i--){var c=L[i];r=[r[0]*(1-c[3])+c[0]*c[3],r[1]*(1-c[3])+c[1]*c[3],r[2]*(1-c[3])+c[2]*c[3]]}
 return lgY(r[0],r[1],r[2])}
function lgCr(a,b){return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
function lgFix(){[].forEach.call(document.querySelectorAll("img.bi"),function(im){var l=lgLum(im);
 if(!l){if(!im._lgw){im._lgw=1;im.addEventListener("load",lgSoon)}return}
 var bg=lgBg(im.parentElement);if(bg==null)return;var flip=lgCr(l[0],bg)<2.2&&lgCr(l[1],bg)>lgCr(l[0],bg);if(im.classList.contains("inv")!=flip)im.classList.toggle("inv",flip)});if(!half())seTone()}
var lgT=0;function lgSoon(){clearTimeout(lgT);lgT=setTimeout(lgFix,40)}
try{var lgO=new MutationObserver(lgSoon);lgO.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","style"]});
 lgO.observe(document.head,{childList:true,subtree:true,characterData:true});
 new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){var n=ms[i].addedNodes[j];if(n.nodeType==1&&(n.matches("img.bi")||n.querySelector("img.bi"))){lgSoon();return}}})
  .observe(document.body||document.documentElement,{childList:true,subtree:true});
 if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",lgSoon)}catch(e){}







var LM=0,HR={i:0,t:0,p:0,sw:0,x:null};
function heroConf(){var h=M.Home&&M.Home.hero;return h&&typeof h=="object"?h:{}}
function heroWhen(t){var d=new Date(t),n=new Date(),k=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);
 return k<=0?"hoy":k==1?"ayer":k<=7?"el "+["dom","lun","mar","mié","jue","vie","sáb"][d.getDay()]+" "+d.getDate()+" "+["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"][d.getMonth()]:""}
 
function heroKick(H){var k=H.kick||"none";
 if(k=="none"||k=="count")return"";
 if(k=="text")return esc(H.text||"");
 if(k=="new")return all.some(function(p){return p.d>=Date.now()-7*864e5})?"Nuevos esta semana":"";
 if(k=="offers")return all.some(pxOff)?"Artículos en oferta":"";
 if(k=="fresh"){var w=LM?heroWhen(LM):"";return w?"Actualizado "+w:""}
 return""}
 
function heroImg(cls,src,j,sz){return'<img class="'+cls+'" alt="" decoding="async" '+(j<2?"":"data-")+'src="'+src+'"'+(sz||"")+">"}
function heroProd(p,k,j){return'<a class="hsd hsp" data-nav href="'+pUrl(p.slug)+'"><div class="hin"><p class="hk">'+k+'</p><p class="ht">'+nmH(p)+
  '</p><p class="hpp">'+(p.Was?'<s class="was">'+money(p.Was)+"</s>":"")+usd(p.Price)+'</p><span class="hgo">Ver artículo</span></div><span class="hpi">'+
  heroImg("",thumb(p),j,' width="400" height="300"')+"</span></a>"}
function heroCat(c,x,n,j){return'<a class="hsd hsp hsc" data-nav href="./?category='+enc(norm(c))+(x?"&subcategory="+enc(norm(x)):"")+'"><div class="hin"><p class="hk">'+
  esc(x?c:"")+'</p><p class="ht">'+esc(x||c)+'</p><span class="hgo">Ver todos</span></div><span class="hpi">'+
  heroImg("",tileImg(c,x),j,' width="400" height="300"')+"</span></a>"}


function heroSec(k){var b=M.Builders||{};if(k=="armar"&&bList().length)return{u:secU(),n:b.tab||bSec().t,t:bSec().t,i:bSec().i,go:kOn()?"Ver":"Configurar",ic:bIcon()};return null}
function heroSecS(s){var x=heroSec(s.k);if(!x)return"";var t=s.h||x.t,p=s.p||x.i;
 return'<a class="hsd hsp hsx" data-nav href="'+x.u+'"><div class="hin"><p class="hk">'+(x.n!=t?esc(x.n):"")+'</p><p class="ht">'+esc(t)+"</p>"+
  (p?'<p class="hpp hpc">'+esc(p)+"</p>":"")+'<span class="hgo">'+x.go+'</span></div><span class="hpi hpx'+heroIcf(heroConf())+'">'+x.ic+"</span></a>"}
 
function heroIcf(H){return(["t","c","o","g","s"].indexOf(H.ix)>=0?" ix"+H.ix:"")+(H.ic=="i"?" ici":"")+(H.iz=="s"||H.iz=="l"?" iz"+H.iz:"")}
function heroOwn(s,j){var l=s.l||{},n=function(c,x){return all.some(function(p){return p.Category===c&&(!x||p.SubCategory===x)})},
  sx=heroSec(l.k||(l.a?"armar":"")),
  u=l.s&&bySlug[l.s]?[pUrl(l.s),"Ver artículo"]:l.c&&n(l.c,l.x)?["./?category="+enc(norm(l.c))+(l.x?"&subcategory="+enc(norm(l.x)):""),"Ver todos"]:sx?[sx.u,sx.go]:null,
  tg=u?"a":"div";
 return"<"+tg+' class="hsd hsi"'+(u?' data-nav href="'+u[0]+'"':"")+">"+heroImg("hbg",esc(s.img),j)+'<div class="hin">'+(s.h?'<p class="hih">'+esc(s.h)+"</p>":"")+
  (s.p?'<p class="hip">'+esc(s.p)+"</p>":"")+(u?'<span class="hgo">'+u[1]+"</span>":"")+"</div></"+tg+">"}
function heroSlides(H){var r=[],seen={},pr=function(p,k){if(!p||seen[p.slug])return;seen[p.slug]=1;r.push(heroProd(p,k,r.length+1))};
 (Array.isArray(H.slides)?H.slides:[]).forEach(function(s){if(!s)return;
  if(s.t=="p")pr(bySlug[s.s],"Destacado");
  else if(s.t=="o")all.filter(pxOff).sort(function(a,b){return b.d-a.d}).slice(0,6).forEach(function(p){pr(p,"Oferta")});
  else if(s.t=="c"){var n=all.filter(function(p){return p.Category===s.c&&(!s.x||p.SubCategory===s.x)}).length;if(n)r.push(heroCat(s.c,s.x||"",n,r.length+1))}
  else if(s.t=="s"){var x=heroSecS(s);if(x)r.push(x)}
  else if(s.t=="i"&&s.img)r.push(heroOwn(s,r.length+1))});
 return r}
function hero(on){var e=$("hero"),H=heroConf();e.hidden=!on||!document.documentElement.hasAttribute("data-theme")||H.on===false||H.on===0;
 if(e.hidden){heroStop();return}
 var b='<div class="hin"><p class="hk">'+heroKick(H)+'</p><h1 class="ht">'+bnm(2)+'</h1><p class="hs">'+esc(M.Tagline||"")+"</p></div>",sl=heroSlides(H),h=b;
 if(sl.length){h='<div class="hss" aria-roledescription="carrusel"><div class="hsd on">'+b+"</div>"+sl.join("")+'</div><div class="hdots">';
  for(var i=0;i<=sl.length;i++)h+='<button type="button" class="hdot'+(i?"":" on")+'" data-hd="'+i+'" aria-label="Diapositiva '+(i+1)+'"></button>';h+="</div>"}
 h+="<i></i><i></i>"+(half()?"":seHero());
 if(HPH.indexOf(H.ph)>0)e.setAttribute("data-ph",H.ph);else e.removeAttribute("data-ph");
 if(h===e._h){if(!half())seTone();heroTint(e);return}e._h=h;e.innerHTML=h;heroStart();if(!half())seTone();heroTint(e)}



var HPH=["","t","p","f","fc","fu"],HHC={};
function heroHue(im){var k=im.currentSrc||im.src;if(k in HHC)return HHC[k];var r="";
 try{var c=document.createElement("canvas"),x;c.width=48;c.height=36;x=c.getContext("2d");x.drawImage(im,0,0,48,36);
  var d=x.getImageData(0,0,48,36).data,b={},n=0,bk=-1,bn=0,i,R,G,B,mx,mn,l,s,h;
  for(i=0;i<d.length;i+=4){R=d[i];G=d[i+1];B=d[i+2];mx=Math.max(R,G,B);mn=Math.min(R,G,B);n++;if(mx==mn)continue;
   l=(mx+mn)/510;s=(mx-mn)/(255-Math.abs(mx+mn-255));if(s<.45||l<.25||l>.75)continue;
   h=mx==R?(G-B)/(mx-mn):mx==G?2+(B-R)/(mx-mn):4+(R-G)/(mx-mn);h=Math.floor(((h*60+360)%360)/15);b[h]=(b[h]||0)+1;if(b[h]>bn){bn=b[h];bk=h}}
  if(bn>n*.03)r="hsl("+(bk*15+7)+",85%,55%)"}catch(_){}
 return HHC[k]=r}
function heroTint(e){if(e.getAttribute("data-ph")!="fc")return;
 [].forEach.call(e.querySelectorAll(".hpi:not(.hpx) img"),function(im){var f=function(){var c=heroHue(im);if(c)im.parentNode.style.setProperty("--hc",c)};
  if(im.complete&&im.naturalWidth)f();else im.addEventListener("load",f)})}


function heroGo(i){var e=$("hero"),ss=e.querySelectorAll(".hss>.hsd"),n=ss.length;if(!n)return;i=(i%n+n)%n;HR.i=i;if(half())setTimeout(iqPump,60);e.scrollLeft=0;e.setAttribute("data-hs",i);
 [].forEach.call(ss,function(s,j){s.classList.toggle("on",j==i);s.setAttribute("aria-hidden",j==i?"false":"true")});
 [].forEach.call(e.querySelectorAll(".hdot"),function(d,j){d.classList.toggle("on",j==i)});
 e.classList.toggle("hii",ss[i].classList.contains("hsi"));
 [i,(i+1)%n].forEach(function(j){[].forEach.call(ss[j].querySelectorAll("img[data-src]"),function(g){g.src=g.getAttribute("data-src");g.removeAttribute("data-src")})})}
function heroStop(){clearInterval(HR.t);HR.t=0}
function heroStart(){var e=$("hero");heroStop();HR.i=0;e.classList.remove("hii");e.removeAttribute("data-hs");if(!e.querySelector(".hss"))return;heroGo(0);
 if(!e._on){e._on=1;
  e.addEventListener("click",function(v){var d=v.target.closest&&v.target.closest("[data-hd]");
   if(d){v.preventDefault();v.stopPropagation();HR.p=Date.now()+15000;heroGo(+d.getAttribute("data-hd"));return}
   if(Date.now()-HR.sw<500){v.preventDefault();v.stopPropagation()}},true);
  e.addEventListener("pointerdown",function(v){HR.x=[v.clientX,v.clientY];HR.p=Date.now()+15000});
  e.addEventListener("pointerup",function(v){var a=HR.x;HR.x=null;if(!a)return;var dx=v.clientX-a[0],dy=v.clientY-a[1];
   if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2){HR.sw=Date.now();HR.p=Date.now()+15000;heroGo(HR.i+(dx<0?1:-1))}});
  e.addEventListener("pointercancel",function(){HR.x=null});
  e.addEventListener("dragstart",function(v){v.preventDefault()});
  e.addEventListener("mouseenter",function(){HR.h=1});e.addEventListener("mouseleave",function(){HR.h=0;HR.p=Date.now()+3000})}
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 HR.t=setInterval(function(){var e=$("hero");if(!e.querySelector(".hss")||e.hidden){heroStop();return}
  if(document.hidden||HR.h||Date.now()<HR.p||HR.ed)return;heroGo(HR.i+1)},6000)}
function home(on){hero(on);var h="",ks=[];if(on&&M.Home&&M.Home.blocks)M.Home.blocks.forEach(function(b){var x=HOME[b.k]?HOME[b.k](b):"";if(x){h+=x;ks.push(b.k)}});
 $("home").innerHTML=h;$("home").hidden=!h;$("allh").hidden=!h;
 [].forEach.call($("home").children,function(el,i){el.setAttribute("data-hb",ks[i]||"")});return!!h}
 
function tabs(arm){var h=chip("Todos",!arm&&!F.category,"cat","");
  
 if(kOn()||bList().length)h+='<a class="chip bt'+(arm?" on":"")+'" data-nav href="'+secU()+'">'+bIcon()+esc((M.Builders||{}).tab||bSec().t)+"</a>";
 cats.forEach(function(c){h+=chip(c.name,!arm&&norm(c.name)==F.category,"cat",norm(c.name))});var c=$("cats");c.innerHTML=h;
 var o=c.querySelector(".on");if(o){var r=o.getBoundingClientRect(),b=c.getBoundingClientRect();if(r.right>b.right)c.scrollLeft+=r.right-b.right+14;else if(r.left<b.left)c.scrollLeft-=b.left-r.left+14}}
var LN=0,LK="",LR=[];
function pgSize(){var c=1;try{c=getComputedStyle($("grid")).gridTemplateColumns.split(" ").filter(Boolean).length||1}catch(e){}return c*Math.ceil(24/c)}
function moreTx(){return'Ver más<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'} 



var MA=0,MIO=null;
function moreWatch(){if(MIO){MIO.disconnect();MIO=null}var b=$("more");if(!b||!window.IntersectionObserver)return;
 MIO=new IntersectionObserver(function(es){var e=es[es.length-1],b=e.target;if(!e.isIntersecting||!b.isConnected)return;
  if(MA<2&&(window.scrollY||document.documentElement.scrollTop)>40){MA++;more(b);return}
  b.classList.remove("nud");void b.offsetWidth;b.classList.add("nud")},{rootMargin:"0px 0px 160px 0px"});MIO.observe(b)}
 
function cut(n){return LR.length-n<12?LR.length:n}
function more(b){var a=LR.slice(LN,cut(LN+pgSize()));LN+=a.length;b.insertAdjacentHTML("beforebegin",a.map(card).join(""));
 if(LR.length>LN)b.innerHTML=moreTx();else b.remove()}




function chipsEdge(e){var m=e.scrollWidth-e.clientWidth;e.classList.toggle("ovl",m>2&&e.scrollLeft>2);e.classList.toggle("ovr",m>2&&e.scrollLeft<m-2)}
function chipsScroll(){[].forEach.call(document.querySelectorAll(".chips"),function(e){
 if(!e._cs){e._cs=1;
  e.addEventListener("scroll",function(){chipsEdge(e)},{passive:true});
  e.addEventListener("wheel",function(v){var m=e.scrollWidth-e.clientWidth,d;if(m<=2||Math.abs(v.deltaX)>=Math.abs(v.deltaY))return;
   d=v.deltaY*(v.deltaMode==1?16:v.deltaMode==2?e.clientWidth:1);if(d<0&&e.scrollLeft<=0||d>0&&e.scrollLeft>=m-1)return;v.preventDefault();e.scrollLeft+=d},{passive:false});
  e.addEventListener("pointerdown",function(v){if(v.pointerType!="mouse"||v.button||e.scrollWidth-e.clientWidth<=2)return;var x0=v.clientX,s0=e.scrollLeft,mv=0,
   f=function(w){var dx=w.clientX-x0;if(!mv&&Math.abs(dx)>5){mv=1;e.classList.add("drg")}if(mv)e.scrollLeft=s0-dx},
   u=function(){removeEventListener("pointermove",f);removeEventListener("pointerup",u);if(!mv)return;e.classList.remove("drg");
    var k=function(c){c.stopPropagation();c.preventDefault()};e.addEventListener("click",k,true);setTimeout(function(){e.removeEventListener("click",k,true)},0)};
   addEventListener("pointermove",f);addEventListener("pointerup",u)})}
 var o=e.querySelector(".chip.on"),ky=o?o.textContent:"";    
 if(o&&ky!==e._cv&&e.scrollWidth>e.clientWidth){var l=o.getBoundingClientRect().left-e.getBoundingClientRect().left+e.scrollLeft,r=l+o.offsetWidth;
  if(l<e.scrollLeft||r>e.scrollLeft+e.clientWidth)e.scrollLeft=Math.max(0,l-40)}e._cv=ky;
 chipsEdge(e)})}
window.addEventListener("resize",function(){clearTimeout(chipsScroll.t);chipsScroll.t=setTimeout(chipsScroll,150)});
function qScope(){var s="";if(F.subcategory)all.some(function(p){if(norm(p.SubCategory)==F.subcategory){s=SUB_SHORT[F.subcategory]||p.SubCategory;return true}});
 if(!s&&F.category)cats.some(function(c){if(norm(c.name)==F.category){s=c.name;return true}});return s}
function qMark(){var v=$("q").value.trim(),c=$("qChip");$("searchBox").classList.toggle("on",!!v);$("qClr").hidden=!v;if(!$("qClr").firstChild)$("qClr").innerHTML=IC.x;
 var w=qRaw(F.search);c.hidden=!w.length;c.innerHTML=w.length?IC.search+w.map(function(x,i){return'<button type="button" class="qchip'+(QB.indexOf(x)>=0?" bad":"")+'" data-qa="rm" data-w="'+esc(x)+'" aria-label="Quitar '+esc(x)+'"><span>'+esc(x)+"</span><i>"+IC.x+"</i></button>"}).join(""):""}
function qRaw(s){return String(s||"").split(" ").filter(Boolean)}
var QB=[];
function list(){
 tabs(false);
 var tf=!!(TX&&TX.flt&&!COMO&&TX.flt(F)),hm=home(!tf&&!F.category&&!F.subcategory&&!F.feature&&!F.search);
 var scope=all.concat(xAll()).filter(function(p){return!F.category||norm(p.Category)==F.category}),subs={};
 scope.forEach(function(p){subs[p.SubCategory]=subs[p.SubCategory]||p.Category});
 var ci=function(c){for(var i=0;i<cats.length;i++)if(cats[i].name===c)return i;return 99};
 var sl=[];cats.forEach(function(c){sl=sl.concat(subOrd(c.name,Object.keys(subs).filter(function(x){return subs[x]===c.name})))});
 Object.keys(subs).forEach(function(x){if(sl.indexOf(x)<0)sl.push(x)});
  
 $("subs").innerHTML=sl.map(function(s){var k=norm(s),c=SUB_SHORT[k];return chip(c||s,k==F.subcategory,"sub",k).replace("<button ",c?'<button title="'+esc(s)+'" ':"<button ")}).join("");
 var pool=scope.filter(function(p){return!F.subcategory||norm(p.SubCategory)==F.subcategory});
  
 $("subs").hidden=hm;
 chipsScroll();
 if(F.search&&!KW)kwLoad();var ws=qWords(F.search);
 var res=pool.filter(function(p){if(F.feature&&p.f.indexOf(F.feature)<0)return false;return qHit(p.t,ws)});
 FX=fltFor(pool);if(FX)FX.fields.forEach(function(f){if(f.al&&FS[f.name])FS[f.name]=FS[f.name].map(function(k){return f.al[k]||k})});if(FX&&fltN())res=res.filter(function(p){return fltOk(FX,p.slug)});if(!half()){fltPaint(pool);fltSorts()}
 if(TX&&TX.keep&&!COMO)res=res.filter(function(p){return TX.keep(p,F)});
  
 var px=TX&&TX.px&&!COMO?function(p){var v=TX.px(p);return v>0?v:p.Price}:function(p){return p.Price};
 var sv=FX&&FX.sorts&&FX.sorts.filter(function(x){return"f:"+x.name===F.sort})[0];
  
 var svv=sv&&function(p){var n=sv.v[p.slug];if(n==null)return null;if(!sv.pp)return n;var q=px(p);return q>0?q/n:null},
  scmp=function(x,y,asc){return x==null?(y==null?0:1):y==null?-1:asc?x-y:y-x};
 res.sort(sv?function(a,b){return(sv.gv?scmp(sv.gv[a.slug],sv.gv[b.slug],true):0)||scmp(svv(a),svv(b),sv.asc)||(sv.tv?scmp(sv.tv[a.slug],sv.tv[b.slug],sv.ta):0)||(px(b)||0)-(px(a)||0)||b.u-a.u}:F.sort=="asc"?function(a,b){return px(a)-px(b)}:F.sort=="desc"?function(a,b){return px(b)-px(a)}:function(a,b){return b.u-a.u});
  
 var lk=[F.category,F.subcategory,F.feature,F.search,F.sort,hm,FX&&fltN()?JSON.stringify(FS):""].join("|");if(lk!=LK){LK=lk;LN=pgSize();MA=0}LR=res;LN=cut(LN);
 $("grid").innerHTML=(!hm&&!F.category&&!F.feature&&!F.search&&res.length&&bList().length?bPromo():"")+res.slice(0,LN).map(card).join("")+
  (res.length>LN?'<button type="button" class="btn alt more" id="more">'+moreTx()+"</button>":"");moreWatch();
 if(TX)TX.q(F.search,$("qX"));else $("qX").hidden=true;
 QB=res.length||!F.search?[]:qRaw(F.search).filter(function(w){var x=qWords(w);return x.length&&!pool.some(function(p){return qHit(p.t,x)})});
 qMark();
 $("state").hidden=res.length>0;if(!res.length){if(F.search){var sc=qScope(),any=sc&&all.concat(xAll()).some(function(p){return qHit(p.t,ws)});
  var bl=QB.map(function(w){return"<b>«"+esc(w)+"»</b>"}).join(" ni "),left=qRaw(F.search).length>QB.length,rmB=!any&&QB.length&&left;
  $("state").innerHTML='<div class="qnone"><span>'+(!any&&QB.length?"Ninguno tiene "+bl+(sc?" en <b>"+esc(sc)+"</b>":""):'Sin resultados para <b>«'+esc(F.search)+'»</b>'+(sc?" en <b>"+esc(sc)+"</b>":""))+'</span><div>'+(any?'<button type="button" class="pri" data-qa="all">Buscar en todo el catálogo</button>':"")+(rmB?'<button type="button" class="pri" data-qa="rm" data-w="'+esc(QB.join(" "))+'">Quitar '+QB.map(function(w){return"«"+esc(w)+"»"}).join(" y ")+'</button>':"")+'<button type="button" data-qa="off">Quitar búsqueda</button></div></div>'}
  else $("state").textContent="No hay artículos con ese filtro."}
  
 clearTimeout(tQ);if(F.search){var sq=F.search.toLowerCase().slice(0,40),z=!res.length;tQ=setTimeout(function(){T("q",sq,true);if(z)T("q0",sq,true)},2500)}}

 



function product(slug,x){
 var p=x||bySlug[slug],v=$("vProd");
 if(!p){v.innerHTML='<div class="msg">Este artículo ya no está disponible.<br><br><a class="btn" data-nav href="./">Ver el catálogo</a></div>';return}
 document.title=p.Label;if(!x)rvAdd(slug);
 var st=x?"":note(M.Not1,p),di=x?"":note(M.Not2,p),it=x?null:getCart().items.filter(function(i){return i.productId===slug})[0];
 var rel=all.filter(function(o){return o!==p&&o.slug!==slug&&o.Category===p.Category&&o.SubCategory===p.SubCategory})
  .sort(function(a,b){return Math.abs(a.Price-p.Price)-Math.abs(b.Price-p.Price)}).slice(0,12);
 v.innerHTML=(!p.Category?"":'<div class="crumb"><a data-nav href="./?category='+enc(norm(p.Category))+'">'+esc(p.Category)+"</a>"+(p.SubCategory?"›":"")+
  (p.SubCategory?'<a data-nav href="./?category='+enc(norm(p.Category))+"&subcategory="+enc(norm(p.SubCategory))+'">'+esc(p.SubCategory)+"</a>":"")+"</div>")+
  '<div class="pv"><div><div class="gal" id="gal" style="background-image:url('+(x?esc(x.xi||""):thumb(p))+')"><img id="gImg" alt="'+esc(p.Label)+'" width="1024" height="768">'+
  '<button class="pr" id="gPr" hidden aria-label="Anterior">'+IC.l+'</button><button class="nx" id="gNx" hidden aria-label="Siguiente">'+IC.r+'</button><span class="cnt" id="gCnt" hidden></span></div><div class="gth" id="gTh"></div></div>'+
  '<div><div class="box"><div class="tags">'+(!x&&esOn(p)?esTag(p,1):st?'<span class="b1">'+esc(st)+"</span>":"")+(di?'<span class="b2">'+esc(di)+"</span>":"")+(x?"":stkBtn(slug,0))+"</div>"+
  "<h1>"+nmH(p)+'</h1>'+
   
  '<div class="psub"><a data-nav href="./?category='+enc(norm(p.Category))+(p.SubCategory?"&subcategory="+enc(norm(p.SubCategory)):"")+'">'+esc(p.SubCategory||p.Category)+"</a>"+
   
  (p.Kk&&norm(p.SubCategory||p.Category||"").indexOf(norm(p.Kk))<0?" · "+esc(p.Kk):"")+"</div>"+pxTag(p,"div")+
  (x&&!(p.Price>0)?'<div class="price pxn">Sin precio</div>':'<div class="price'+pxRb(p)+'">'+usd(p.Price)+"</div>")+ 
  '<div class="pneed" id="pNeed" hidden></div>'+
  (x?(x.xst||"")+'<div class="two"><span class="pcmp" id="pCmp"></span></div>'+ptStrip(p)+"</div>"+'<div id="pX"></div>'+"</div></div>":
  '<div class="acts"><span class="qty"><button data-q="-1" aria-label="Menos">−</button><input id="pQty" type="number" min="1" max="'+qMax(slug)+'" value="'+(it?parseInt(it.qty,10)||1:1)+'"><button data-q="1" aria-label="Más">+</button></span>'+
  '<button class="btn" id="pAdd">'+IC.cart+(it?"Actualizar la cesta":"Añadir a la cesta")+"</button>"+
  

  '<div class="two"><span class="pcmp" id="pCmp"></span>'+(M.Cell>0?'<button class="btn wao" data-wa="1">'+IC.wa+"Preguntar</button>":"")+'<button class="btn alt" id="pShare">'+IC.share+"Compartir</button></div></div>"+ptStrip(p)+"</div>"+'<div id="pX"></div>'+"</div></div>")+
  '<div class="box dbox" id="pDescBox" hidden><div class="sec">Descripción</div><div class="desc" id="pDesc"></div></div>'+
  '<div class="box dbox" id="pSpecBox" hidden><div class="sec sxo">Ficha técnica<a id="pOff" hidden target="_blank" rel="noopener noreferrer nofollow" referrerpolicy="no-referrer"></a></div><div class="desc"><div class="sxs" id="pSpec"></div><p class="sxn">Datos de referencia: pueden contener errores. Si alguno es clave para ti, pregúntanos antes de comprar.</p></div></div>'+
  (rel.length?'<h2>Artículos relacionados</h2><div class="rel">'+rel.map(card).join("")+"</div>":"");
 if(x){gal={slug:slug,imgs:(x.imgs||[]).slice(),i:0,x:x};showImg();if(TX)TX.f(slug,$("pX"));if(CX&&window.__xcmpTeam&&!x.nf)CX.f(slug,$("pCmp"),x);
  descPaint(x.Description);specPaint(x.SpecS||x.Specs);offPaint(x.Off);return}
 gal={slug:slug,imgs:["./images/products/"+enc(slug)+"-1.webp?v="+p.v],i:0};showImg();if(TX)TX.f(slug,$("pX"));if(CX){CX.f(slug,$("pCmp"));nwTags()}
 waMsg='Hola, me interesa el artículo "'+p.Label+'" que vi en tu sitio web. ¿Podrías darme más información?';
 pDetail(slug)}



function pDetail(slug,re){var p=bySlug[slug];if(!p)return;
 getJSON("data/products/"+enc(slug)+".json").then(function(d){
  if(!gal||gal.slug!==slug||gal.cz)return;
  descPaint(d.Description);specPaint(gal.tsp||d.SpecS||d.Specs);offPaint(d.Off);
  if(d.Images&&d.Images.length){var im=d.Images.map(function(x){return"."+x+"?v="+p.v});
   if(!re||im.join()!=gal.imgs.join()){var i=re?Math.min(gal.i,im.length-1):0;gal.imgs=im;gal.i=i;showImg()}}
 }).catch(function(){})}




function kvL(l){var m=/^([^:\t]{1,42}?)(?::\s+|\s*\t\s*|\s+[—–]\s+)(\S.*)$/.exec(l);return m&&!/^[-*•·]/.test(m[1])?[m[1].trim(),m[2].trim()]:null}



function dMk(l){var m=/^\[([^\[\]]{1,60})\]\s*(\S.*)$/.exec(l);if(!m||m[2].length<60)return null;
 var a=m[1].split(/\s*\|\s*|\s+\/\s+/),d=a[0].trim(),e=a.slice(1).join(" ").trim();
 return !d||d.length>24||e.length>32||(!e&&/^\d+$/.test(d))?null:[m[2],d,e]}
function descHtml(t){var B=[],c=[],S=[],s=null,nk=0,nl=0,pa=0,D={},nd=0,E=0;
 t.replace(/\r/g,"").split("\n").forEach(function(l){l=l.trim();var m=l&&dMk(l);if(m){l=m[0];D["$"+l]=[m[1],m[2]];nd++}
  if(l)c.push(l);else if(c.length){B.push(c);c=[]}});if(c.length)B.push(c);
 B.forEach(function(b){var k=b.map(kvL),n=k.filter(Boolean).length,hd=b.length>1&&!k[0]&&!!k[1]&&b[0].length<=40;
  if(b.length>1&&!n&&b[0].length<=40&&b.slice(1).every(function(l){return l.length<=110})){S.push(s={t:b[0],r:b.slice(1).map(function(l){return{l:l}})});return}
  if(!hd&&!(n&&n*2>=b.length)&&!(s&&s.t)){
   S.push({t:"",r:b.some(function(l){return D["$"+l]})?b.map(function(l){return{p:l,d:D["$"+l]}}):[{p:b.join("\n")}]});s=null;return}
  if(hd||!s)S.push(s={t:hd?b[0]:"",r:[]});
  b.forEach(function(l,i){if(hd&&!i)return;var kv=k[i],r=s.r[s.r.length-1];
   if(kv){s.r.push({k:kv[0],v:kv[1],d:D["$"+l]});if(kv[1].length<=110)nk++;else if(!s.t)nl++}else if(r&&r.k)r.v+="\n"+l;else s.r.push({p:l,d:D["$"+l]})})});
 if(nk<3&&nl<2&&!nd)return"";
  
 S.forEach(function(s){s.r.forEach(function(r){if(r.d&&r.l==null)E=1})});
 var h=S.map(function(s){var o="",dl="";
  s.r.forEach(function(r){if(r.l!=null){dl+='<dd class="w">'+esc(r.l)+"</dd>";return}if(r.k&&!r.d&&(s.t||r.v.length<=110)){dl+="<dt>"+esc(r.k)+"</dt><dd>"+esc(r.v)+"</dd>";return}
   pa=1;if(dl){o+='<dl class="kv">'+dl+"</dl>";dl=""}var x="<p>"+(r.k?"<b>"+esc(r.k)+":</b> "+esc(r.v):esc(r.p))+"</p>";
    
   o+=E?'<div class="drw'+(r.d||r.k?"":" w")+'">'+(r.d?'<div class="dst'+(/^requiere\b/i.test(r.d[0])?" rq":"")+'">'+esc(r.d[0])+(r.d[1]?" <small>"+esc(r.d[1])+"</small>":"")+"</div>":"")+x+"</div>":x});
  if(dl)o+='<dl class="kv">'+dl+"</dl>";
  return'<div class="dsec">'+(s.t?"<h3>"+esc(s.t)+"</h3>":"")+o+"</div>"}).join("");
 return'<div class="dsp'+(pa?"":" c2")+(E?" dspe":"")+'">'+h+"</div>"}
 







function needHtml(r){var v={},h="",g,d,
 ic=function(x){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+x+"</svg>"},
 row=function(c,i,t,s){return"<div"+(c?' class="rq"':"")+">"+ic(i)+"<b>"+t+"</b><span>"+s+"</span></div>"},
 fan='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10c-1-3 1-5 3-5M14 12c3-1 5 1 5 3M12 14c1 3-1 5-3 5M10 12c-3 1-5-1-5-3"/>',
 gpu='<path d="M3 5v15M3 7h18v9H3M7 16v3h7v-3"/><circle cx="9" cy="11.5" r="2.3"/><circle cx="16" cy="11.5" r="2.3"/>';
 (Array.isArray(r)?r:[]).forEach(function(s){(Array.isArray(s)?[s]:(s&&(s.r||s.rows))||[]).forEach(function(x){if(x&&!(x[2]&&x[2].q))v[x[0]]=String(x[1])})});
 g=v["Gráficos integrados"];d=v["Disipador incluido"];if(!g)return"";
 if(g=="No")h+=row(1,gpu,"Requiere tarjeta gráfica","No incluida");
 if(d=="No")h+=row(1,fan,"Requiere disipador","No incluido");else if(d=="Sí")h+=row(0,fan,"Disipador","Incluido");
 return h}





function lnSheet(){return $Z("lnSheet",this,arguments)}
window.xLn=lnSheet;
 
function specPaint(r,E){var e=E||$("pSpec"),b=E?null:$("pSpecBox"),nd=E?null:$("pNeed");if(nd){nd.innerHTML=needHtml(r);nd.hidden=!nd.innerHTML;
  
 var na=document.querySelector("#vProd h1 .nadd");if(na)na.hidden=!nd.hidden&&/^\+\s*disipador$/i.test(na.textContent.trim())}if(!e)return;r=Array.isArray(r)?r:[];
 var ss=r.length&&!Array.isArray(r[0])?r.filter(function(x){return x&&x.r&&x.r.length}):(r.length?[{t:"",r:r}]:[]);
 var mon='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
  
 var inf='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>';
  
 var sl=function(w){var g=Math.round(w*.55);return'<i class="kse" style="width:'+w+"px;height:"+w+'px" aria-hidden="true"><svg viewBox="0 0 24 24" width="'+w+'" height="'+w+'"><path fill="currentColor" d="M12 .5L14.48 2.73L17.75 2.04L18.79 5.21L21.96 6.25L21.27 9.52L23.5 12L21.27 14.48L21.96 17.75L18.79 18.79L17.75 21.96L14.48 21.27L12 23.5L9.52 21.27L6.25 21.96L5.21 18.79L2.04 17.75L2.73 14.48L.5 12L2.73 9.52L2.04 6.25L5.21 5.21L6.25 2.04L9.52 2.73Z"/></svg>'+
  '<svg viewBox="0 0 24 24" width="'+g+'" height="'+g+'"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></i>'};
  
 


 var gm=function(m){if(!m||typeof m!="object"||!m.of)return"";var n=m.of,w=n*8,v=+m.m||0,x=Math.floor(v)*8+(v%1?4.2:0),s="",i;for(i=0;i<n;i++)s+='<path d="M'+(i*8+1.5)+' 1.5l5 5-5 5"/>';
  var sv=function(c){return'<svg viewBox="0 0 '+w+' 13" width="'+w+'" height="13" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block;width:'+w+'px;height:13px;fill:none;stroke:'+c+';stroke-width:2.6" aria-hidden="true">'+s+"</svg>"};
  return'<span role="img" aria-label="'+String(m.m).replace(".",",")+" de "+n+'" style="position:relative;display:inline-block;vertical-align:-1px;margin-right:7px;width:'+w+'px;height:13px">'+sv("rgba(127,127,127,.22)")+'<span style="position:absolute;left:0;top:0;bottom:0;overflow:hidden;width:'+x+'px">'+sv("#3b82f6")+"</span></span>"};
  
  
 


 var ksc=function(s){if(!s||!s.r||!s.r.length)return"";var C={ok:"#16a34a",good:"#84cc16",mid:"#eab308",warn:"#d97706",bad:"#dc2626"},vi=-1,n=function(x){return Number(x).toLocaleString("es")},
  r=s.r,top=0,i,w=[],at=0,b="",t="",l="";for(i=0;i<r.length;i++)if(r[i][1]!=null)top=Math.max(top,+r[i][1]);
  var op=r[r.length-1][1]==null?20:0;for(i=0;i<r.length;i++){if(s.v!=null&&vi<0&&(r[i][1]==null||s.v<=r[i][1]))vi=i;w.push(r[i][1]==null?op:top?(r[i][1]-r[i][0])/top*(100-op):100/r.length)}
  for(i=0;i<r.length;i++){b+='<i style="width:'+w[i]+"%;background:"+(C[r[i][2]]||C.ok)+'"></i>';at+=w[i];if(i<r.length-1)t+='<span style="left:'+at+'%">'+n(r[i][1])+"</span>";
   l+='<i style="background:'+(C[r[i][2]]||C.ok)+'"></i><b>'+(r[i][1]==null?"más de "+n(r[i][0]):i?n(r[i][0])+"–"+n(r[i][1]):"hasta "+n(r[i][1]))+(s.u?" "+esc(s.u):"")+"</b><span"+(i==vi?' class="on"':"")+">"+esc(r[i][3])+"</span>"}
  return'<div class="ksc">'+(s.t?"<p>"+esc(s.t)+"</p>":"")+'<div class="ksb">'+b+(vi<0?"":'<u style="left:'+Math.min(98,s.v<=top?s.v/top*(100-op):100-op/2)+'%"></u>')+'</div><div class="ksn">'+t+'</div><div class="kslg">'+l+"</div></div>"};
 



 var LNS=[];
 var jv=function(x){var j=x[2]&&x[2].j;if(x[2]&&x[2].ln)return'<button type="button" class="lnb" data-ln="'+(LNS.push(x[2].ln)-1)+'">'+esc(x[1])+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';if(!j)return esc(x[1]).replace(/ o más$/,'<span style="color:var(--mut);font-weight:400">$&</span>');return(j.l?"<b>"+esc(j.l)+"</b>":esc(x[1]))+(j.s?' <span style="display:inline-block;color:var(--mut);font-weight:400">'+esc(j.s)+"</span>":"")};
 

 var dsy=function(q){return q.m==="p"?'<span class="dsy" role="img" aria-label="Con pruebas publicadas" title="Con pruebas publicadas"><svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg></span>':'<span class="dsy ap" role="img" aria-label="Aproximado" title="Aproximado">≈</span>'};
 

 var hx=function(t){var m=/^(.*con la sala a \d+ °C\.)\s*(.*)$/.exec(t),P=function(x){return'<p class="kxg">'+x+"</p>"};if(!m)return P(esc(t));
  var I=function(d,x){return'<b class="kxc"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"+x+"</b>"};
  return P(esc(m[1]).replace(/Core i\d-\w+/,function(x){return I('<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',x)})
   .replace(/chasis/,function(x){return I('<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="14" r="3"/><path d="M10 6h4"/>',x)})
   .replace(/\d+ °C/,function(x){return I('<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>',x)}))+(m[2]?P(esc(m[2]).replace(/«[^»]+»/g,"<b>$&</b>")):"")};
 var kv=function(rs,hs,es){return'<dl class="kv kvz">'+rs.map(function(x,i){var q=x[2]&&x[2].c,e=hs&&hs[i],k=es&&es[i],v=x[2]&&x[2].q?(x[2].a?'<span style="color:var(--mut)">'+esc(x[1])+'</span><b title="Supuesto, sin confirmar" style="color:#d97706;font-weight:700">?</b>':'<b title="Falta este dato" style="color:#d97706;font-weight:700">?</b>'):(k?sl(16):"")+gm(x[2])+(q?dsy(q):"")+jv(x),z=i%2?" z":"",c=(k?"kes":"")+z;
  if(!(q&&q.i)&&(!e||!(e.h||(e.o&&e.o.length)||e.s||(e.x&&e.x.length))))return'<dt class="'+z+'">'+esc(x[0])+'</dt><dd class="'+c+'">'+v+"</dd>";
  e=e||{};
  var n=esc(x[0]).replace(/(\S+)$/,'<span class="kxi">$1'+inf+"</span>"),ps=(e.h?[hx(e.h)]:[]).concat(q&&q.i?['<p class="kxq"><b>De dónde sale</b>'+esc(q.i)+'<span class="dleg">'+dsy({m:"p"})+"con pruebas publicadas · "+dsy({m:"a"})+"aproximado</span></p>"]:[]).concat((e.o||[]).map(function(o){return"<p>"+esc(o[1])+"</p>"})).concat(e.s?[ksc(e.s)]:[]).concat((e.x||[]).map(function(o){return'<p style="font-size:12.5px;color:'+(o[1]?"#d97706":"var(--mut)")+'">'+esc(o[0])+(o[2]?" · interno":"")+"</p>"})).concat(k?['<p class="kxe">'+sl(16)+"<span>Característica clave</span></p>"]:[]);
  return'<dt class="kx'+z+'" role="button" tabindex="0" aria-expanded="false" title="Qué significa">'+n+'</dt><dd class="'+c+(e.o&&e.o.length?' kxv">'+(k?sl(16):"")+gm(x[2])+"<span>"+jv(x)+"</span>":'">'+v)+'</dd><div class="kxp" hidden>'+ps.join("")+"</div>"}).join("")+"</dl>"};
 var bars=function(rs){return'<div class="sxb">'+rs.map(function(x){var p=Math.max(0,Math.min(100,+x[2]||0));
  return'<div class="sxl">'+mon+"<span>"+esc(x[0])+'</span></div><div class="sxt"><i style="width:'+p+'%"></i></div><b>'+esc(x[1])+"</b><em>"+(x[2]!=null?(Math.round(p*10)/10).toLocaleString("es")+" %":"")+"</em>"}).join("")+"</div>"};
 var sec=function(x){return'<div class="sxc">'+(x.t?'<div class="sxh">'+esc(x.t)+(x.n?" <i>· "+esc(x.n)+"</i>":"")+"</div>":"")+(x.b?bars(x.r):kv(x.r,x.h,x.es))+"</div>"};
 ss=ss.map(function(x){var o={};for(var j in x)o[j]=x[j];o.es=x.r.map(function(_,i){return(x.e||[]).indexOf(i)>=0});return o});
 var tot=0,cum=0,L=[],R=[],f0=ss[0],k;ss.forEach(function(x){tot+=x.r.length+1});
  
 if(E&&ss.length>1){R=ss.slice(-1);L=ss.slice(0,-1)}
 else if(f0&&!f0.t&&!f0.b&&f0.r.length>tot/2){k=Math.ceil(tot/2);L=[{r:f0.r.slice(0,k),h:f0.h&&f0.h.slice(0,k),es:f0.es.slice(0,k)}];R=[{r:f0.r.slice(k),h:f0.h&&f0.h.slice(k),es:f0.es.slice(k)}].concat(ss.slice(1))}
 else ss.forEach(function(x){(cum<tot/2?L:R).push(x);cum+=x.r.length+1});
 e.classList.remove("foc","foc0");e.innerHTML=[L,R].filter(function(c){return c.length}).map(function(c){return'<div>'+c.map(sec).join("")+"</div>"}).join("");if(b)b.hidden=!ss.length;
  
 var nt=b&&b.querySelector(".sxn");if(nt){if(!nt.getAttribute("data-t"))nt.setAttribute("data-t",nt.textContent);
  nt.innerHTML=(ss.some(function(x){return x.r.some(function(y){return y[2]&&y[2].a})})?'<span style="color:var(--mut)">valor</span><b style="color:#d97706;font-weight:700">?</b> = supuesto, sin confirmar. ':"")+esc(nt.getAttribute("data-t"))}
 var tg=function(ev){var ln=ev.target.closest&&ev.target.closest(".lnb");if(ln){if(ev.type=="click")lnSheet(LNS[+ln.getAttribute("data-ln")],gal&&gal.slug);return}
  var x=ev.target,t=x.closest&&x.closest("dt.kx,dd.kxv,dd.op"),op=e.querySelector("dt.kx.op");
   
  if(ev.type=="keydown"?ev.key=="Escape"&&op:op&&!t&&x.closest&&!x.closest(".kxp,a,button"))t=op;
  else if(!t||!e.contains(t)||(ev.type=="keydown"&&ev.key!="Enter"&&ev.key!=" "))return;ev.preventDefault();
  var dt=t.tagName=="DT"?t:t.previousElementSibling,o=dt.getAttribute("aria-expanded")!="true";
   
  var set=function(d,on){var dd=d.nextElementSibling;dd.nextElementSibling.hidden=!on;d.setAttribute("aria-expanded",on?"true":"false");d.classList.toggle("op",on);dd.classList.toggle("op",on)};
  [].forEach.call(e.querySelectorAll('dt.kx[aria-expanded="true"]'),function(d){set(d,false)});if(o){set(dt,true);dt.focus({preventScroll:true})}
  e.classList.toggle("foc0",o&&!op);e.classList.toggle("foc",o)};
 e.onclick=tg;e.onkeydown=tg}
 
function offPaint(u){var a=$("pOff");if(!a)return;u=typeof u=="string"&&/^https?:\/\//i.test(u)?u:"";a.hidden=!u;if(!u){a.removeAttribute("href");return}
 var h="";try{h=new URL(u).hostname.replace(/^www\./,"")}catch(e){}
 a.href=u;a.title=h;a.innerHTML='Sitio oficial<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'}
function descPaint(t){var e=$("pDesc"),b=$("pDescBox");if(!e)return;t=t||"";var h=descHtml(t);if(h)e.innerHTML=h;else e.textContent=t;if(b)b.hidden=!t.trim()}
function showImg(){if(!gal)return;var n=gal.imgs.length,g=$("gImg");if(!g)return;
 if(g.getAttribute("src")!=gal.imgs[gal.i]){g._n=0;g.src=gal.imgs[gal.i];if(!g.complete)iqHold(g)}
 var th=$("gTh"),tk=gal.imgs.join();if(th){if(th._k!=tk){th._k=tk;var cl=n>10?Math.ceil(n/2):n;th.style.gridTemplateColumns="repeat("+cl+",minmax(0,1fr))";th.style.maxWidth=cl*84+"px";th.innerHTML=n>1?gal.imgs.map(function(u,i){return'<button type="button" data-gi="'+i+'" aria-label="Foto '+(i+1)+'"><img '+iq(esc(u))+' alt="" width="64" height="48"></button>'}).join(""):""}
  [].forEach.call(th.children,function(x,i){x.classList.toggle("on",i==gal.i)})}
 $("gPr").hidden=$("gNx").hidden=$("gCnt").hidden=n<2;$("gCnt").textContent=(gal.i+1)+" / "+n}
function step(d){if(!gal)return;var n=gal.imgs.length;gal.i=(gal.i+d+n)%n;if($("gal"))$("gal").style.backgroundImage="none";showImg();if(!$("zoom").hidden)zPaint()}
 
function zPaint(){return $Z("zPaint",this,arguments)}
function zOpen(){var z=$("zoom");z.hidden=false;if(window.imgZoom)imgZoom(z);zPaint()}
function zClose(){var z=$("zoom");z.hidden=true;if(z._zr)z._zr();if(gal&&gal.cz)gal=null}
function czZoom(){return $Z("czZoom",this,arguments)}






var PYN={usd:"USD en efectivo",cup:"CUP en efectivo",eur:"EUR en efectivo",zelle:"Zelle",paypal:"PayPal",cashapp:"Cash App",otra:"Otra forma"},PYR;
function pyOn(){return!!(M.Pay&&M.Pay.on)}


var PYD=["zelle","paypal","cashapp"];





















 


var PYS={usd:1,eur:5,cup:50};



 






    



var PYB=[1,3,5,10,20,50,100,200,500,1000,2000,5000,10000,20000],PYC=10;


 





 

 

 






 









var PYBAD="",PYBS={usd:[1,5,10,20,50,100],eur:[5,10,20,50,100,200,500],cup:PYB.filter(function(b){return b>=PYC})};





 





function pyNo(){return $Z("pyNo",this,arguments)}window.pyNo=pyNo;

 



 


 


 
 
var PYD1="1 a 1, sin recargo";


 




 

function pyLine(){return $Z("pyLine",this,arguments)}














function mtSt(){return $Z("mtSt",this,arguments)}

function mtOn(){return!!mtSt().on}


function mtX(){return $Z("mtX",this,arguments)}

 
    










 
function mtOf(){return $Z("mtOf",this,arguments)}    
 
function mtSel(){var m=mtOn()?mtOf(getCart().items):null;return m&&m.p>0?m:null}
 
function mtTxt(){return $Z("mtTxt",this,arguments)}










 
 










var CZA={};
function cgGet(){var g=stGet("cgone");return Array.isArray(g)?g:[]}
function cartChk(){if(!ready)return;var c=getCart(),g=cgGet().filter(function(x){return!bySlug[x.s]}),ch=0,nw="",keep=[],wait=0;
  
 if(MV)g=g.filter(function(x){var s=mvTo(x.s),q=x.q;delete x.q;if(!s||!q)return!s;
  var i=c.items.filter(function(y){return y.productId===s})[0];if(i)i.qty=String(Math.min((parseInt(i.qty,10)||0)+q,qMax(s)));else c.items.push({productId:s,qty:String(Math.min(q,qMax(s))),pr:x.p,l:bySlug[s].Label});ch=1});
 c.items.forEach(function(i){var p=bySlug[i.productId];
  if(!p){if(!g.some(function(x){return x.s===i.productId}))g.push({s:i.productId,l:i.l||i.productId,q:parseInt(i.qty,10)||1,p:i.pr});nw="Se agotó un artículo de tu cesta";return}
  if(i.l!==p.Label){i.l=p.Label;ch=1}
  if(i.pr==null){i.pr=p.Price;ch=1}else if(i.pr!=p.Price&&!i.pa){i.pa=1;ch=1;nw=nw||"Cambió el precio de un artículo de tu cesta"}
  keep.push(i)});
 if(keep.length!=c.items.length){c.items=keep;ch=1}
 if(ch)setCart(c);stSet("cgone",g);
 $("cartBtn").classList.toggle("chg",g.length>0||keep.some(function(i){return i.pa}));
 if(M.Mv&&!MV&&!mvF&&g.some(function(x){return x.q})){wait=1;mvGet(function(){cartChk();if(!$("vCart").hidden)cartView();
  if(cgGet().some(function(x){return g.some(function(y){return y.s===x.s})})&&nw&&$("vCart").hidden)toast(nw,4000)})}
 if(nw&&!wait&&$("vCart").hidden)toast(nw,4000)}

function cartView(){return $Z("cartView",this,arguments)}




var wOk="";
function wTerm(p){if(!M.WarrantyTerm)return"";var s=norm(p.SubCategory||""),c=norm(p.Category||""),r=String(M.WarrantyTerm).trim(),hit=0;
 String(M.WarrantyBy||"").split(/\r?\n/).forEach(function(l){var i=l.indexOf(":");if(i<1)return;var k=norm(l.slice(0,i).trim()),v=l.slice(i+1).trim();
  if(!k||!v)return;if(k==s){r=v;hit=2}else if(k==c&&hit<2){r=v;hit=1}});return r}
 
function wSum(){return $Z("wSum",this,arguments)}



function mtNotes(){return $Z("mtNotes",this,arguments)}
 
function wKey(items){return wSum(items)+"|"+mtNotes(items).join("|")}
function wNeed(items){var k=wKey(items);return k!="|"&&wOk!==k}






 

function wDialog(){return $Z("wDialog",this,arguments)}
 





function rvAdd(s){var r=(stGet("rv")||[]).filter(function(x){return x!==s});r.unshift(s);stSet("rv",r.slice(0,12))}








var czL=0;    
var CK="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function ckC(s){for(var h=2166136261,i=0,o="";i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h=h>>>0;for(i=0;i<4;i++){o+=CK[h%62];h=Math.floor(h/62)}return o}





function cqOn(){var z=!VC&&!(TX&&TX.c)&&getCart().cz;return z&&typeof z=="object"&&z.p?z:null}
function cqAll(z){var h={};getCart().items.forEach(function(i){h[i.productId]=parseInt(i.qty,10)||0});return Object.keys(z.n||{}).every(function(s){return h[s]>=z.n[s]})}
function cqP(k,now){var z=cqOn(),v=z?z.p[k]:null;return typeof v=="number"&&v>=0&&v<now&&(k.charAt(0)!="@"||cqAll(z))?v:null}
function cqD(){var z=cqOn(),d=z?+z.d||0:0;return d>0&&cqAll(z)?d:null}
function ckUrl(Z){var l=ctOrd(getCart().items).filter(function(i){return bySlug[i.productId]&&(parseInt(i.qty,10)||0)>0});if(!l.length)return"";
 var x=mtSel()?mtX():null;
 var k=l.map(function(i){var q=Math.min(parseInt(i.qty,10),61);return ckC(i.productId)+(q>1?"-"+CK[q]:"")}).join("");
 return new URL("./?"+(x?"m":"k")+"="+k+
  (x&&Object.keys(x).length?"&x="+Object.keys(x).map(function(k){return enc(k)+":"+x[k]}).join(","):"")+
  (Z?ckZ(k,x?Object.keys(x).map(function(k){return k+":"+x[k]}).join(","):"",l.some(function(i){return Z.p[i.productId]!=null})?l.map(function(i){var v=Z.p[i.productId];return v!=null?v:""}).join("-"):"",x&&Z.m!=null?Z.m:"",Z.d>0?Z.d:"",Z.r):""),ROOT).href}
 
function ckZ(k,x,p,m,d,r){return(p?"&p="+p:"")+(m!==""?"&mp="+m:"")+(d?"&d="+d:"")+"&r="+r+ckC([k,x,p,m,d,r].join("|"))}
function ckOpen(u){var by={},it=[],no=0,c=getCart(),m=u.get("m"),x={},g=function(k){return u.get(k)||""},r=g("r"),P=g("p").split("-"),z={r:/^[A-Z0-9]{4}[0-9A-Za-z]{4}$/.test(r)&&ckZ(m!=null?m:g("k"),g("x"),g("p"),g("mp"),g("d"),r.slice(0,4)).slice(-4)==r.slice(4)?r.slice(0,4):"",p:{},n:{},d:nu(g("d"))||0};function nu(s){return/^\d{1,6}(\.\d{1,2})?$/.test(s||"")?+s:null}
 if(MV)Object.keys(MV).forEach(function(s){if(mvTo(s))by[ckC(s)]=bySlug[MV[s]]});all.forEach(function(p){by[ckC(p.slug)]=p});
 ((m!=null?m:u.get("k")).match(/[0-9A-Za-z]{4}(-[0-9A-Za-z])?/g)||[]).slice(0,60).forEach(function(t,j){var p=by[t.slice(0,4)],w=Math.max(t[5]?CK.indexOf(t[5]):1,1),q=p?Math.min(w,qMax(p.slug)):0;
  if(q>0){it.push({productId:p.slug,qty:String(q),pr:p.Price,l:p.Label});z.n[p.slug]=w;if(nu(P[j])!=null)z.p[p.slug]=nu(P[j])}else no++});
 if(m!=null&&nu(u.get("mp"))!=null)z.p["@m"]=nu(u.get("mp"));if(no)z.d=0;
 function sg(l){return l.map(function(i){return i.productId+"*"+parseInt(i.qty,10)}).sort().join()}
 var had=c.items.length&&(sg(c.items)!=sg(it)||c.cz&&c.cz.r!=z.r);
 if(it.length){if(m!=null)(u.get("x")||"").split(",").forEach(function(t){t=t.split(":");if(+t[1]>0)x[t[0]]=+t[1]});
  czU=had||no?{c:had?c:null,t:no?(no==1?"1 artículo ya no está disponible":no+" artículos ya no están disponibles"):"Tu cesta es ahora la cotización"}:null;
  setCart({items:it,o:c.o,mt:m!=null?{on:1,x:x}:{},cz:z.r?z:undefined});czL=syOn()?1:0}
 else if(no)czU={c:null,t:no==1?"Ese artículo ya no está disponible":"Esos artículos ya no están disponibles"}}
 
var czU=null,czIO=null;
function czSave(){return $Z("czSave",this,arguments)}

function czRestore(){return $Z("czRestore",this,arguments)}




function order(){if(PYBAD)return pyNo();
 var ci=ctOrd(getCart().items).filter(function(i){return bySlug[i.productId]&&(parseInt(i.qty,10)||0)>0});
 if(ci.length&&wNeed(ci))return wDialog(ci,order);
 var oc=!COMO&&!VAS&&M.Auth&&M.Auth.url?String(1e3+Math.floor(Math.random()*9e3)):"";    
 var t="Hola, quiero esta orden"+(oc?" (Pedido "+oc+")":"")+":\n------------------------------\n",tot=0,items=[],PR=TX&&TX.pr?TX.pr:null;    
 ci.forEach(function(i){var p=bySlug[i.productId],q=parseInt(i.qty,10)||0;if(!p||q<=0)return;var o=PR?PR(p.slug):cqP(p.slug,p.Price),u=o!=null?o:p.Price;
  t+="- "+q+"x $"+u+" "+p.Label+"\n";tot+=u*q;items.push({id:p.slug,name:p.Label,quantity:q,price:u})});
 if(!items.length)return;
 T("wa","pedido");items.forEach(function(x){T("ord",x.id)});tCk("con");tCk("ver");tCk("pedido");
 var so=tOrig;try{so=so||sessionStorage.getItem("ts")||"";localStorage.setItem("co",cSig())}catch(e){}if(so)T("so",so,true);
 var mt=mtOn()?mtOf(ci):null,mo=mt?PR?PR("@m"):cqP("@m",mt.p):null;if(mo!=null)mt=Object.assign({},mt,{p:mo});else if(mt&&!(mt.p>0))mt=null;if(mt)t+="\nMontaje ("+mtTxt(mt,1)+"): $"+mt.p;
 var pk=dlOff()&&dlPk(),D=pk?null:etDest(),ad=pk?{}:D.a,sh=pk?null:shOf(tot,ad),e0=etSel(),A1=pk?{}:adGet(),A2=!pk&&etOn(e0)?adAlt():null,so=PR&&!pk?PR("@s"):null;var tvC=tvCur(tot,pk),tvK=tvC.K;if(tvK){sh=null;D={a:{},s:{},E:undefined,i:0};ad={};A1={};A2=null}if(tvC.A){D={a:adGet(),s:{},E:undefined,i:0};ad=D.a;A2=null;sh={n:tvC.T.n+", económico",p:tvPr(tvC.T),v:1}}
 if(sh&&so!=null)sh=Object.assign({},sh,{p:so});if(mt)tot+=mt.p;if(tvK){var kp=so!=null?so:+tvK.pk||0;t+="\nRecoger en "+tvK.n+": $"+kp;tot+=kp}else if(sh){t+="\nEnvío ("+sh.n+(sh.v>1?", "+sh.v+" viajes":"")+"): "+(sh.p?"$"+sh.p:"gratis");tot+=sh.p}
 else if(!pk&&so!=null){t+="\nEnvío"+(ad.m?" ("+ad.m+")":"")+": "+(so?"$"+so:"gratis");tot+=so}
 else{var sV=pk?null:shVar(tot,ad);if(sV)t+="\nEnvío ("+ad.m+(sV.v>1?", "+sV.v+" viajes":"")+"): "+(sV.lo==sV.hi?"$"+sV.lo:"de $"+sV.lo+" a $"+sV.hi)+" según el lugar, se confirma"}
 function adT(a,h){var x="";if(a.p||a.m||a.d)x+="\n"+h+[a.p,a.m,a.z,a.d].filter(Boolean).join(" · ");if(gOk(a.g))x+="\nUbicación: "+gLink(a.g);if(a.o)x+="\nObservación: "+a.o;return x}
 var cD=cqD(),cR=cqOn();if(cD){t+="\nDescuento: −$"+cD;tot=Math.max(0,tot-cD)}
 t+="\nTotal: $"+tot+" USD"+pyLine(tot);if(cR&&cR.r)t+="\nCotización: Ref. "+cR.r;if(tvK)t+="\n\nEntrega: recoger en "+tvK.n+", "+tvWhen(tvK,tvK.pat);else if(pk)t+="\n\nEntrega: recoger en el local";t+="\n"+adT(A1,"Entrega: ");if(tvC.A)t+="\n"+tvTxt(tvC.T,null,1);if(t.slice(-1)=="\n")t=t.slice(0,-1);
 var E=pk?undefined:D.E,eS=D?D.s:e0;
 if(A2){t+="\nHorario pedido: "+etAsk(e0)+"\n"+adT(A2,"Si no, "+etWin(e0.x.a,e0.x.b)+", en: ");
  if(E!==undefined){if(etDif(E,eS))t+="\n\nLlega: a coordinar, ¿se puede?";else if(E&&E.r)t+="\n\nLlega: "+etTxt(E.r)+(D.i?", a la otra dirección":"")}}
 else if(E!==undefined&&(E||eS.d||eS.k)){if(eS.d||eS.k)t+="\nHorario pedido: "+etAsk(eS);if(etDif(E,eS))t+=(eS.k?"":"\nLlega: "+etTxt(E.r))+" (a coordinar: ¿se puede?)";else if(E&&E.r&&etTxt(E.r)!=etAsk(eS))t+="\nLlega: "+etTxt(E.r)}
 var wS=wSum(ci),wM=mtNotes(ci).length;if(wS||wM)t+="\n\nAcepté las condiciones "+(wS?"de garantía ("+wS+")"+(wM?" y del montaje":""):"del montaje");
  
 var aP=Object.assign({},A1);delete aP.alt;if(A2)aP.alt=A2;
 if(oc)try{var gC=getCart();fetch(M.Auth.url+"/orden",{method:"POST",keepalive:true,body:JSON.stringify({t:AC&&AC.t||"",c:oc,a:aP,total:tot,
  cart:{items:gC.items,o:gC.o,mt:gC.mt},q:cR&&cR.r||"",items:items.map(function(x){return[x.id,x.name,x.quantity,x.price]})})}).catch(function(){})}catch(e){}
 window.open(waUrl(t),"_blank")}




var BL=null,BD=null,BT=0,bY=0,PCS=pcLoad(),PC={u:"",n:0,p:{},q:{}},PCold=null,bFx={};
function pcLoad(){var o=stGet("pcs");return o&&typeof o=="object"?o:{}}
function pcSave(){if(BD)PCS[BD.k]=PC;stSet("pcs",PCS);syMark("pcs")}
function bHome(){return"./?armar="+enc(BD.k)}
 
 
var BI={
  
 plan:'<path d="M3 21h4l13-13a1.5 1.5 0 0 0-4-4l-13 13v4"/><path d="M14.5 5.5l4 4"/><path d="M12 8l-5-5-4 4 5 5"/><path d="M7 8l-1.5 1.5"/><path d="M16 12l5 5-4 4-5-5"/><path d="M16 17l-1.5 1.5"/>',
 torre:'<path d="M3.5 5.5L9 3v18l-5.5-2.5z"/><path d="M9 3h10a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 19 21H9"/><circle cx="14.7" cy="8.2" r="2.2"/><circle cx="14.7" cy="15.8" r="2.2"/>',
 case3d:'<path d="M3.5 4.5L9 3v18l-5.5-1.5z"/><path d="M9 3l11.5 1.8v14.4L9 21"/><ellipse cx="14.8" cy="7.6" rx="2.6" ry="2.3"/><ellipse cx="14.8" cy="12" rx="2.6" ry="2.3"/><ellipse cx="14.8" cy="16.4" rx="2.6" ry="2.3"/>',
 casedoor:'<rect x="8" y="2.5" width="12.5" height="19" rx="1.8"/><path d="M8 3.5L3.5 5.5v13L8 20.5"/><circle cx="14.25" cy="7.5" r="2.1"/><circle cx="14.25" cy="12" r="2.1"/><circle cx="14.25" cy="16.5" r="2.1"/>',
 case3dhub:'<path d="M3.5 4.5L9 3v18l-5.5-1.5z"/><path d="M9 3l11.5 1.8v14.4L9 21"/><ellipse cx="14.8" cy="7.6" rx="2.6" ry="2.3"/><ellipse cx="14.8" cy="12" rx="2.6" ry="2.3"/><ellipse cx="14.8" cy="16.4" rx="2.6" ry="2.3"/><circle cx="14.8" cy="7.6" r=".5"/><circle cx="14.8" cy="12" r=".5"/><circle cx="14.8" cy="16.4" r=".5"/>',
 gear:'<rect x="3.5" y="2.5" width="9.5" height="19" rx="2"/><path d="M6.5 6.5h3.5"/><circle cx="8.25" cy="15" r="2.4"/><circle cx="17.5" cy="16.5" r="1.9"/><path d="M17.5 12.6v1.1M17.5 19.3v1.1M13.6 16.5h1.1M20.3 16.5h1.1M14.75 13.75l.8.8M19.45 18.45l.8.8M14.75 19.25l.8-.8M19.45 14.55l.8-.8"/>',
 tune:'<rect x="3.5" y="2.5" width="9.5" height="19" rx="2"/><path d="M6.5 6.5h3.5"/><circle cx="8.25" cy="15" r="2.4"/><path d="M15.5 7h5.5M15.5 12h5.5M15.5 17h5.5"/><circle cx="19" cy="7" r="1.4"/><circle cx="17" cy="12" r="1.4"/><circle cx="19.6" cy="17" r="1.4"/>',
 check:'<rect x="3.5" y="2.5" width="9.5" height="19" rx="2"/><path d="M6.5 6.5h3.5"/><circle cx="8.25" cy="15" r="2.4"/><circle cx="17.5" cy="16.5" r="4"/><path d="M15.7 16.6l1.25 1.25 2.4-2.5"/>',
 magic:'<rect x="3.5" y="2.5" width="9.5" height="19" rx="2"/><path d="M6.5 6.5h3.5"/><circle cx="8.25" cy="15" r="2.4"/><path d="M18 3.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/><path d="M17.5 15.5l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z"/>',
 inside:'<rect x="3" y="3" width="18" height="18" rx="2.5"/><rect x="6.5" y="6.5" width="6.5" height="7" rx="1"/><path d="M8.5 9h2.5M8.5 11h1.5M6.5 17.5h5"/><circle cx="16.5" cy="16.5" r="2.4"/><path d="M16.5 6.5v4"/>',
 fan:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.6"/><path d="M12 10.4C11.6 7.8 12.6 5.6 15 5.4c.4 2.4-.9 4.6-3 5z"/><path d="M12 10.4C11.6 7.8 12.6 5.6 15 5.4c.4 2.4-.9 4.6-3 5z" transform="rotate(90 12 12)"/><path d="M12 10.4C11.6 7.8 12.6 5.6 15 5.4c.4 2.4-.9 4.6-3 5z" transform="rotate(180 12 12)"/><path d="M12 10.4C11.6 7.8 12.6 5.6 15 5.4c.4 2.4-.9 4.6-3 5z" transform="rotate(270 12 12)"/>',
 list:'<rect x="4.5" y="4" width="15" height="17" rx="2"/><path d="M9 4V2.8h6V4"/><path d="M7.8 10l1.2 1.2 2.1-2.2M13.5 10.2h3M7.8 15l1.2 1.2 2.1-2.2M13.5 15.2h3"/>',
 kit:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13.5v6M13.5 16.5h6"/>',
 pc:'<rect x="2" y="4" width="12" height="9" rx="1.5"/><path d="M5.5 17h5M8 13v4"/><rect x="16" y="3" width="6" height="18" rx="1.5"/><path d="M18.5 7h1M18.5 10h1"/>',
 cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
 tools:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.4-.4-2.4z"/>',
 puzzle:'<path d="M10 3h4v2.2a1.6 1.6 0 1 0 3.2 0V3H21v6.8h-2.2a1.6 1.6 0 1 0 0 3.2H21V21h-6.8v-2.2a1.6 1.6 0 1 0-3.2 0V21H3v-8h2.2a1.6 1.6 0 1 0 0-3.2H3V3z"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 spark:'<path d="M11 3l1.8 4.7 4.7 1.8-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z"/><path d="M18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>'};
function bIcon(){return'<svg viewBox="0 0 24 24">'+(BI[(M.Builders||{}).icon]||BI.kit)+"</svg>"}
 
function pIcon(){return'<svg viewBox="0 0 24 24">'+BI.plan+"</svg>"}
function bPromo(t,big){return'<a class="bpromo'+(big?" big":"")+'" data-nav href="'+secU()+'">'+bIcon()+"<span><b>"+esc(t||bSec().t)+"</b><span>"+esc(bSec().i)+"</span></span>"+IC.r+"</a>"}


var B_WHO="adm";
function bSee(b){var w=b&&b.who||(M.Builders||{}).who||B_WHO;return!w||w=="all"||!!(STK&&(STK[w]||STK.adm))}    
function bList(){var b=M.Builders;return b&&b.list?b.list.filter(bSee):[]}
function bSec(){var b=M.Builders||{},l=bList(),one=l.length==1?l[0]:null;
 return{t:b.title||(one&&one.title)||"Armar",i:b.intro||(one&&one.intro)||""}}
 


function bOk(k){return!!(BD.items[k]&&bySlug[k])}

var FREE="__libre";


function bQ(i){return PC.q&&PC.q[i]||1}
function bMax(){return $Z("bMax",this,arguments)}
function bUse(){return BD.uses.filter(function(u){return u.k==PC.u})[0]}
 
function bBuilds(){return $Z("bBuilds",this,arguments)}
 
function bAx(){return $Z("bAx",this,arguments)}

function bPair(){return $Z("bPair",this,arguments)}
function bBad(){return $Z("bBad",this,arguments)}




 

 

 





function bView(){return $Z("bView",this,arguments)}
 
function bPaint(){return $Z("bPaint",this,arguments)}



var bSt=1,QFV=null,QFD=null,QBC={};
function qFv(){if(!FD)return null;if(QFD!==FD){QFD=FD;QFV={};QBC={};Object.keys(FD).forEach(function(g){Object.keys(FD[g]||{}).forEach(function(c){var x=FD[g][c];if(!x||!x.f||!x.r)return;
 Object.keys(x.r).forEach(function(s){var o=QFV[s]||(QFV[s]={});x.f.forEach(function(f,i){if(x.r[s][i]!=null)o[f[0]]=x.r[s][i]})})})})}return QFV}
function qIs(c,k){var it=BD.items[k];return!!it&&c.t.indexOf(it.t)>=0}
 
function qOk1(c,k){if(!qIs(c,k))return true;var fv=qFv(),v=fv&&fv[k]?fv[k][c.f]:null;
 if(c["in"])return v!=null&&c["in"].indexOf(v)>=0;
 if(c.nin)return v==null||c.nin.indexOf(v)<0;
 var n=v==null?NaN:parseFloat(String(v).replace(/,/g,""));if(isNaN(n))return false;
 return(c.ge==null||n>=c.ge)&&(c.le==null||n<=c.le)}
 
function qList(uk){return(BD.q||[]).filter(function(q){return(!q.uses||q.uses.indexOf(uk)>=0)&&q.opts.some(function(o){return o.c.some(function(c){return BD.slots.some(function(s){return s.types.some(function(t){return c.t.indexOf(t)>=0})})})})})}
function qConds(uk){var out=[],a=PC.a||{};qList(uk).forEach(function(q){var o=q.opts.filter(function(o){return o.k==a[q.k]})[0];
 if(o)o.c.forEach(function(c){if(BD.slots.some(function(s){return s.types.some(function(t){return c.t.indexOf(t)>=0})}))out.push(c)})});return out}
 
function bBuildsQ(u){var cs=qFv()?qConds(u.k):[],own=PC.h||{},key=u.k+"|"+JSON.stringify([PC.a||{},Object.keys(own).sort(),cs.length]);
 if(QBC.d===BD&&QBC.k==key)return QBC.v;
 var fl=cs.filter(function(c){return c.m=="f"}),sw=cs.filter(function(c){return c.m!="f"}),seen={},out=[];
 function fits(k){return cs.every(function(c){return qOk1(c,k)})}    
 u.b.forEach(function(b){if(!b.i.every(function(x){return bOk(x[0])}))return;
  var i=b.i.map(function(x){return[x[0],x[1]||1]});
  if(fl.some(function(c){return!i.some(function(x){return qIs(c,x[0])&&qOk1(c,x[0])})}))return;
  if(sw.length)i.forEach(function(x,j){var si=BD.items[x[0]].s;if(fits(x[0])||own[si]!=null)return;var old=bySlug[x[0]].Price,best=null,bd=1e9;
   Object.keys(BD.items).forEach(function(k){if(BD.items[k].s!=si||!bySlug[k]||!(bySlug[k].Price>0)||!fits(k))return;
    if(!i.every(function(o,z){return z==j||bPair(k,o[0],x[1],o[1])}))return;
    var d=Math.abs(bySlug[k].Price-old);if(d<bd){bd=d;best=k}});
   if(best)i[j]=[best,Math.min(x[1],bMax(si,best))]});
  var i2=i.filter(function(x){return own[BD.items[x[0]].s]==null}),id=i2.map(function(x){return x[0]+"*"+x[1]}).join(",");
  if(!i2.length||seen[id])return;seen[id]=1;
  out.push({i:i2,p:i2.reduce(function(a,x){return a+bySlug[x[0]].Price*x[1]},0)})});
 out.sort(function(a,b){return a.p-b.p});QBC={d:BD,k:key,v:out};return out}
function bApply(){return $Z("bApply",this,arguments)}
function bTot(){var t=0,k;for(k in PC.p)if(!(PC.h&&PC.h[k]!=null)&&bySlug[PC.p[k]])t+=bySlug[PC.p[k]].Price*bQ(k);return t}
 
function bRe(){var u=bUse(),bs=u?bBuildsQ(u):[];if(!bs.length){pcSave();return}var t=bTot(),n=0,d=1e9;
 bs.forEach(function(b,i){var x=Math.abs(b.p-t);if(x<d){d=x;n=i}});bFx={};bApply(u,n)}
function qPrefs(use,bs){var qs=use?qList(use.k):[];if(!qs.length)return"";var a=PC.a||{},any=qs.some(function(q){return a[q.k]});
 return'<div class="sec">'+(++bSt)+' · ¿Alguna preferencia?</div><div class="bqs">'+qs.map(function(q){
  return'<label class="bqf"><span>'+esc(q.n)+'</span><select data-bqk="'+esc(q.k)+'" aria-label="'+esc(q.n)+'"><option value="">'+esc(q.any||"Da igual")+"</option>"+
   q.opts.map(function(o){return'<option value="'+esc(o.k)+'"'+(o.d?' data-sub="'+esc(o.d)+'"':"")+(a[q.k]==o.k?" selected":"")+">"+esc(o.n)+"</option>"}).join("")+"</select></label>"}).join("")+"</div>"+
  (any&&!bs.length?'<p class="bqn">Con esas preferencias no nos queda un equipo completo. Cambia alguna.</p>':"")}
function qOwn(){if(!PC.u)return"";var hh=PC.h||{},fr=BD.slots.map(function(s,i){return hh[i]==null?'<option value="'+i+'">'+esc(s.n)+"</option>":""}).join("");
 return fr?'<div class="sec">'+(++bSt)+' · ¿Ya tienes alguna pieza?</div><label class="bqf"><span>No se suma al total</span><select id="bOwn" aria-label="Pieza que ya tienes"><option value="">Elegir…</option>'+fr+"</select></label>":""}
function qOwnRow(s,i,k,p){var bad=p?bBad(k,i):[];
 return'<div class="br">'+(p?'<img loading="lazy" alt="" src="'+thumb(p)+'">':'<span class="ph">'+IC.chk+"</span>")+'<div><span class="bl">'+esc(s.n)+'<i class="op">Ya lo tienes</i></span>'+
  (p?'<span class="name">'+nmH(p)+"</span>"+bad.map(function(j){return'<span class="bw">No es compatible con '+esc(bySlug[PC.p[j]].Label)+"</span>"}).join(""):'<span class="feat">Dinos cuál es y comprobamos que lo demás le sirva.</span>')+
  '</div><div class="bside"><span class="bact"><button class="bchg" data-bs="'+i+'">'+(p?"Cambiar":"Decir cuál")+'</button><button class="bx" data-bx="'+i+'" aria-label="Ya no lo tengo">'+IC.x+"</button></span></div></div>"}
document.addEventListener("change",function(e){var t=e.target;if(!BD||!t||!t.closest||!t.closest("#vBuild"))return;
 if(t.dataset.bqk){PC.a=PC.a||{};if(t.value)PC.a[t.dataset.bqk]=t.value;else delete PC.a[t.dataset.bqk];T("b",BD.k+":q:"+t.dataset.bqk+"="+t.value);bRe();bView();return}
 if(t.id=="bOwn"&&t.value!==""){PC.h=PC.h||{};PC.h[t.value]="";delete PC.p[t.value];delete PC.q[t.value];T("b",BD.k+":own:"+BD.slots[t.value].k);bRe();bView()}});







var KL=null,KD=null,KT=0,KP={};
function kAll(){return bList().filter(function(b){return b.kit>0})}
function kOn(){return kAll().length>0}


var KO1=null;
function kDemo(o,d,u,b,L,n,pg){var s=[KO1,KD,KU,KC,KF,KL,KE],r="";
 try{KO1=Object.assign({},kAll().filter(function(x){return x.k==d.k})[0],o);KD=d;KU=u;b=Object.assign({w:{}},b);KC=[];KC[n]=b;KF=-1;KL=L;KE={b:0,f:{},q:""};r=pg?kDet(n):kCard(b,n)}catch(e){}
 KO1=s[0];KD=s[1];KU=s[2];KC=s[3];KF=s[4];KL=s[5];KE=s[6];return r}
 
function kDemoF(ks,f){if(!FD){getJSON("data/filters.json",2).then(function(d){if(!FD){FD=d||{};LK=""}f()},function(){});return null}
 var r=[];for(var c in FD)for(var s in FD[c]){var d=FD[c][s];(d.f||[]).forEach(function(x,i){if(r.indexOf(x[0])<0&&ks.some(function(k){return d.r&&d.r[k]&&d.r[k][i]!=null&&d.r[k][i]!==""}))r.push(x[0])})}return r}
function kO(){return KO1||kAll().filter(function(b){return KD&&b.k==KD.k})[0]||{}}
function kNm(o){return o.kit_name||"Kits"}


function bNm(b){return kOn()&&b.kit_name||b.title}
 
function kCr(x){var g='<a data-nav href="./?kits='+enc(BD.k)+'">'+esc(bNm(BD))+"</a>›";return g+(x?'<a data-nav href="'+bHome()+'">Personalizar</a>›<span>'+esc(x)+"</span>":"<span>Personalizar</span>")}
function secU(){return kOn()?"./?kits":"./?armar="}
function kHead(k,us,x){var a=kAll().filter(function(o){return!KL||KL.some(function(b){return b.k==o.k})}).map(function(o){return[o.k,kNm(o),"./?kits="+enc(o.k+(us?"-"+us:""))+(us?keQs():"")]});
 
 return(a.length>1?'<div class="chips sm">'+a.map(function(y){return'<a class="chip'+(y[0]==k?' on" aria-current="true':"")+'" data-nav href="'+y[2]+'">'+esc(y[1])+"</a>"}).join("")+"</div>":"")+(x?'<div class="ktop">'+x+"</div>":"")}
function kLoad(){if(KT)return;KT=1;
 getJSON("data/builder.json").then(function(d){KT=0;var ks=kAll().map(function(b){return b.k});
   KL=ks.map(function(k){return((d&&d.list)||[]).filter(function(b){return b.k==k})[0]}).filter(Boolean);if(document.querySelector("#vBuild:not([hidden]) .ktv"))route(true)})
  .catch(function(){KT=0;var v=document.querySelector("#vBuild:not([hidden]) .ktv");if(!KL&&v)v.innerHTML='<div class="msg">No se pudo cargar.<br>Revisa la conexión.<br><br><button class="btn" data-krt>Reintentar</button></div>'})}
 
function kWith(d,f){var o=BD;BD=d;try{return f()}finally{BD=o}}
 
function kWarn(b){b.w={};b.i.forEach(function(x,i){b.i.forEach(function(y,j){if(i!=j&&!bPair(x[0],y[0],x[1]||1,y[1]||1,1))b.w[BD.items[x[0]].s>BD.items[y[0]].s?x[0]:y[0]]=1})});return b}
function kSets(d,u){var r=[],last=0,g=1+(+(kAll().filter(function(b){return b.k==d.k})[0]||{}).kit||0)/100;
 kWith(d,function(){r=bBuilds(u).filter(function(b){return b.i.every(function(x){return bySlug[x[0]].Price>0})});
  r.forEach(kWarn)});
 if(u.pt)return r.sort(function(a,b){return a.p-b.p});    
 function soft(b){for(var k in b.w)return true;return false}
 var out=r.filter(function(b){if(soft(b)||last&&b.p<last*g)return false;last=b.p;return true});
 r.filter(soft).forEach(function(b){if(out.every(function(x){return x.p<=b.p?b.p>=x.p*g*.97:x.p>=b.p*g*.97}))out.push(b)});
 return out.sort(function(a,b){return a.p-b.p})}


function kSirve(k,b,own){var x=BD.items[k];return b.i.every(function(y){if(y[0]==own)return true;var o=BD.items[y[0]],q=y[1]||1;
 return bPair(k,y[0],1,q)&&bPair(y[0],k,q,1)&&BD.links.every(function(l){return l[0]!=x.t||l[2]!=o.t||!l[4].op||l[4].soft||bAx(o,l[3],q)==null||bAx(x,l[1],1)!=null||l[4]["default"]!=null})})}
function kPick(b){return(kO().pick||[]).map(function(t){return kPickT(b,t)}).filter(Boolean)}
function kPickT(b,t){var o=null;b.i.forEach(function(x){if(!o&&KD.items[x[0]].t==t)o=x[0]});if(!o)return null;
 var s=KD.items[o].s,l=kWith(KD,function(){return Object.keys(KD.items).filter(function(k){return k==o||KD.items[k].s==s&&bySlug[k]&&bySlug[k].Price>0&&kSirve(k,b,o)})})
  .sort(function(x,y){return bySlug[x].Price-bySlug[y].Price}),key=KD.k+":"+t+":"+b.i.map(function(x){return x[0]}).join();
 return{o:o,l:l,key:key,n:KD.slots[s].n,c:l.indexOf(KP[key])>=0?KP[key]:o}}




var KC=[],KU=null,KQ="*",KS=0,KF=-1,KG="",KY=0;
function kSl(k){return KD.items[k].s}
 
function kPs(b,Ps){return b.i.slice().sort(function(a,c){return kSl(a[0])-kSl(c[0])}).map(function(x){var c=x[0];Ps.forEach(function(p){if(p.o==c)c=p.c});return[c,x[1]||1,x[0]]})}
function kTot(ps){return ps.reduce(function(a,x){return a+bySlug[x[0]].Price*x[1]},0)}
function kIds(ps){return ps.map(function(x){return x[0]+"*"+x[1]}).join(",")}
function kLb(x){return(x[1]>1?x[1]+" × ":"")+bySlug[x[0]].Label}
function kCd(){return kO().card||{}}
 
function kGt(ps,l){return(l||[]).map(function(k){return ps.filter(function(x){return KD.slots[kSl(x[0])].k==k})[0]}).filter(Boolean)}
 
function kOr(ps){var a=kGt(ps,kCd().photo);return a.concat(ps.filter(function(x){return a.indexOf(x)<0}).sort(function(x,y){return a.length?0:bySlug[y[0]].Price-bySlug[x[0]].Price}))}
function kSh(x){var p=bySlug[x[0]],t=p.Base||p.Label,r=(kCd().short||{})[KD.slots[kSl(x[0])].k]||[],m;
 try{if(r[1]&&(m=t.match(new RegExp(r[1],"i"))))t=(m.slice(1).filter(Boolean).join(" ")||m[0])+(r[2]||"");if(r[0])t=t.replace(new RegExp(r[0],"gi"),"")}catch(e){}
 return(x[1]>1?x[1]+" × ":"")+t.trim()}
function kNs(ps){var c=kCd(),a=kGt(ps,c.name);if(!a.length||c.alt&&a.length<c.name.length)a=c.alt?kGt(ps,c.alt):kOr(ps).slice(0,2);return a}
function kNa(ps){return kNs(ps).map(kSh).join("\u00a0· ")}
function kIm(k){return'<img decoding="async" alt="" '+iq(thumb(bySlug[k]))+">"}
function kPh(ps,at,now,h,t){if(kCd().box)return kBox(ps,at,now,h,t);var o=kOr(ps),n=Math.min(o.length,4);
 return'<span class="kx n'+n+(n==4&&kCd().look?" "+esc(kCd().look):"")+'">'+o.slice(0,n).map(function(x){return kIm(x[0])}).join("")+(o.length>n?"<em>+"+(o.length-n)+"</em>":"")+"</span>"}



function kSt(c){var h={},s=Array.isArray(c.st)?c.st:[];c.items.forEach(function(i){h[i.productId]=parseInt(i.qty,10)||0});
 return s.filter(function(ids){var a=kGet(ids);if(!a.length||!a.every(function(x){return(h[x.s]||0)>=x.q}))return false;a.forEach(function(x){h[x.s]-=x.q});return true})}
function kIn(ids){return kSt(getCart()).indexOf(ids)>=0}
 
function kAdd(ids){var a=kGet(ids),c=getCart(),h={},st=kSt(c),no;c.items.forEach(function(i){h[i.productId]=parseInt(i.qty,10)||0});if(!a.length)return false;
 no=a.filter(function(x){return(h[x.s]||0)+x.q>qMax(x.s)})[0];if(no){toast("No hay más unidades de "+no.p.Label,3500);return false}
 a.forEach(function(x){setQty(x.s,(h[x.s]||0)+x.q)});c=getCart();c.st=st.concat(ids).slice(-6) ;setCart(c);return true}
function kBt(ids){var on=kIn(ids);return'<button class="add'+(on?" on":"")+'" data-kad="'+esc(ids)+'" aria-label="'+(on?"Ver la cesta":"Añadir a la cesta")+'">'+(on?IC.ok:IC.plus)+"</button>"}


var KBP=[["38b6ff","ff5fc4"],["7c5cff","22d3ee"],["ff7a3d","ffd23d"],["19d3a2","3a7bff"],["ff3d6e","8b5cf6"],["ffb347","ff5f5f"],["ff2f9a","1fa8e0"],["4fd6e8","9a7bff"]],KBX={};
function kMx(a,b,t){return[0,2,4].map(function(i){var x=parseInt(a.substr(i,2),16),y=parseInt(b.substr(i,2),16),v=Math.round(x+(y-x)*t).toString(16);return v.length<2?"0"+v:v}).join("")}
 
function kFt(b,w,h){var m=Math.min(w,h)*.07,s=Math.min((w-m*2)/((b[2]-b[0])*4),(h-m*2)/((b[3]-b[1])*3));
 return"width:"+(400*s/w).toFixed(2)+"%;height:"+(300*s/h).toFixed(2)+"%;left:"+(50-(b[0]+b[2])*200*s/w).toFixed(2)+"%;top:"+(50-(b[1]+b[3])*150*s/h).toFixed(2)+"%"}
function kbBx(g){var u=g.getAttribute("src"),b=KBX[u];
 if(!b){b=[0,0,1,1];try{var W=120,H=90,c=document.createElement("canvas"),x=c.getContext("2d"),i,j,n,o,p,X=[],Y=[];c.width=W;c.height=H;x.fillStyle="#fff";x.fillRect(0,0,W,H);x.drawImage(g,0,0,W,H);p=x.getImageData(0,0,W,H).data;
   for(j=0;j<H;j++)for(i=0;i<W;i++){o=(j*W+i)*4;if(Math.min(p[o],p[o+1],p[o+2])<244){X[i]=(X[i]||0)+1;Y[j]=(Y[j]||0)+1}}
   n=function(a,l){var r=[];for(var k=0;k<l;k++)if(a[k]>1)r.push(k);return r.length?[r[0]/l,(r[r.length-1]+1)/l]:[0,1]};X=n(X,W);Y=n(Y,H);if(X[1]-X[0]>.05&&Y[1]-Y[0]>.05)b=[X[0],Y[0],X[1],Y[1]]}catch(e){}
  KBX[u]=b}
 return b}
function kbFit(g){var d=g.getAttribute("data-kb").split(",");g.style.cssText=kFt(kbBx(g),+d[0],+d[1])}
document.addEventListener("load",function(e){var g=e.target;if(g&&g.getAttribute&&g.getAttribute("data-kb"))kbFit(g)},true);
 
var KHM=window.matchMedia?matchMedia("(max-width:899px)"):{};
function kHz(){return kCd().boxh&&KHM.matches?2:0}
(function(){function f(){if(document.querySelector("#vBuild:not([hidden]) .kbo"))route(true)}if(KHM.addEventListener)KHM.addEventListener("change",f);else if(KHM.addListener)KHM.addListener(f)})();
function kBxs(ps,h){return kCd()[h?"boxh":"box"].map(function(b){var x=kGt(ps,[b[0]])[0];if(!x)return 0;for(var j=5;j<b.length;j++)if(!kGt(ps,b[j][0]).length){b=b[j];break}return[x[0],b[1],b[2],b[3],b[4]]}).filter(Boolean)}


var KBH=[140,75,67.5];
function kBy(B,h,t){if(!B.length)return B;var g=2,y0=Math.min.apply(0,B.map(function(b){return b[2]})),y2=Math.max.apply(0,B.map(function(b){return b[2]+b[4]})),y1=(h?8.8:12.5)+(t?8:0),k=h==2?1:(y2-y1+g)/(y2-y0+g);
 return B.map(function(b){return[b[0],b[1],y1+(b[2]-y0)*k,b[3],(b[4]+g)*k-g]})}
 
var KBF={lisa:[],facetas:[["M0 0H46L0 58Z",.42],["M46 0H78L0 98V58Z",.16],["M100 0V34L64 0Z",.16,1],["M100 34V84L46 140H22L100 52Z",.1,1],["M100 100V140H58Z",.2,1]]};
function kbTh(){var s=getComputedStyle(document.documentElement).getPropertyValue("--kbs").replace(/["']/g,"").trim().split(" ");return s.length==7&&KBF[s[0]]?s:null}
function kbSt(s){return s[1].split(",").map(function(c){c=c.split("/");return[(+c[1]||0)/100,c[0]]}).concat([[1,s[2]]])}
function kbBg(s,h){var l=s[6].split(",");
 return'<svg viewBox="0 0 100 '+KBH[h]+'" aria-hidden="true"><defs><linearGradient id="kbtg" x1="0" y1="0" x2=".5" y2="1">'+kbSt(s).map(function(c){return'<stop offset="'+c[0]+'" stop-color="'+c[1]+'"/>'}).join("")+'</linearGradient><linearGradient id="kbtl">'+l.map(function(c,i){return'<stop offset="'+i/Math.max(1,l.length-1)+'" stop-color="'+c+'"/>'}).join("")+'</linearGradient></defs><rect width="100" height="'+KBH[h]+'" fill="url(#kbtg)"/>'+(h?'<g transform="scale(1 .5357)">':"")+
  KBF[s[0]].map(function(f){return'<path d="'+f[0]+'" fill="'+(f[2]?s[3]:"#fff")+'" opacity="'+f[1]+'"/>'}).join("")+
  (h?"</g>":"")+'<rect x="41" y="'+(h?2.4:5)+'" width="18" height="4.4" rx="2.2" fill="'+s[3]+'" opacity=".34"/><rect x="41" y="'+(h?3.1:5.7)+'" width="18" height="3.7" rx="1.85" fill="#eceef2"/><rect y="'+(h?KBH[h]-.8:138.9)+'" width="100" height="1.1" fill="url(#kbtl)"/></svg>'}
 
function kBox(ps,n,now,h,t){h=h&&kCd().boxh?h:0;var p=KBP[(n||0)%KBP.length],id="kbg"+(n||0)%KBP.length,r="",i,H=KBH[h];
 for(i=0;i<24;i+=2){var q=function(k){var w=k*Math.PI/12;return(50+110*Math.cos(w)).toFixed(1)+" "+(59+110*Math.sin(w)).toFixed(1)};r+="M50 59L"+q(i)+"L"+q(i+1)+"Z"}
 var th=kbTh();return'<span class="kb'+(th?" kbt":"")+(h?" kbh":"")+(h==2?" kbs":"")+(t?" kfg":"")+'">'+(th?kbBg(th,h):'<svg viewBox="0 0 100 '+H+'" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#'+p[0]+'"/><stop offset="1" stop-color="#'+p[1]+'"/></linearGradient><clipPath id="'+id+'c"><rect width="100" height="140"/></clipPath></defs>'+
  '<g clip-path="url(#'+id+'c)"><rect width="100" height="140" fill="url(#'+id+')"/><path d="'+r+'" fill="#fff" opacity=".2"/></g><rect x="41" y="'+(h?2.4:5)+'" width="18" height="4.4" rx="2.2" fill="#e9ebf2"/></svg>')+
  kBy(kBxs(ps,h),h,t).map(function(b){var w=b[3],m=kMx(p[0],p[1],Math.min(1,(b[2]+b[1]*.4)/150)),u=thumb(bySlug[b[0]]);
   return'<span class="kbb" data-kz="'+esc(b[0])+'" style="left:'+b[1]+"%;top:"+(b[2]*100/H).toFixed(2)+"%;width:"+w+"%;height:"+(b[4]*100/H).toFixed(2)+"%"+(th?"":";background:linear-gradient(135deg,#"+kMx(m,"ffffff",.97)+",#"+kMx(m,"ffffff",.86)+")")+'"><img decoding="async" alt="" data-kb="'+w+","+b[4]+'" style="'+(KBX[u]?kFt(KBX[u],w,b[4]):"opacity:0")+'" '+(now?'src="'+u+'"':iq(u))+"></span>"}).join("")+(t?t.replace("<span",'<span style="top:'+(h?7.6:10.6)*100/H+"%;height:"+820/H+'%"'):"")+"</span>"}






function kFpD(b){var x=KU.fx,pm=KU.pm;if(!x||!pm||!x.up.length)return null;var c=1,o=1,e=0,s=b.i.map(function(y){return y[0]});
 s.forEach(function(y){var v=x.k[y];if(!v)return;if(x.m.indexOf(KD.items[y].t)>=0)c*=v;else o*=v;if(x.est.indexOf(y)>=0)e=1});if(c<=1)return null;
 x.fr.forEach(function(r){var a=null,w=null;s.forEach(function(y){if(y in r.a)a=r.a[y];if(y in r.b)w=r.b[y]});var t=a!=null&&r.s.filter(function(y){return y[2]==w&&a<=y[0]})[0];if(t)c*=1-t[1]/100});
 function f(g,j){return Math.pow(Math.max(Math.pow(c/x.s,-x.p)-Math.pow(x.r,-x.p),1e-12)+Math.pow(x.g[g][j],-x.p),-1/x.p)*o}
 var l=keL(),q=l.filter(function(y){return y.pf==1})[0],g=q&&KE.f[q.k],j=pm.res.map(function(r){return r[0]}).indexOf(String(KE.f.res||"")),i=0,n,u=x.up.length-1;if(j<0)j=0;
 if(!g||!x.g[g]){while(i<u&&Math.round(x.g[x.up[i]][j])<x.fps)i++;while(i<u&&Math.round(f(x.up[i],j))/x.g[x.up[i]][j]>=x.use)i++;g=x.up[i]}
 var z=b.fs&&x.g[b.fs[1]]?b.fs:null;if(z){j=z[0];g=z[1]}
 n=(pm.g.filter(function(y){return y[0]==g})[0]||[g,g])[1].replace(/ \d+ GB$/,"");
 var a=z&&z[3]!=null&&z[3]<z[2]?z[3]:null;
 return{res:pm.res[j][1],card:n,est:e,uso:Math.min(100,Math.round((z?z[2]:f(g,j))/x.g[g][j]*100)),n:z?z[2]:Math.round(f(g,j)),hd:z&&!j?z[2]:Math.round(f(g,0)),ant:a,nw:a!=null&&z[4]||0}}



function kPfS(){var p=KU.pf;return p?'<label class="kfor kpf"><span>Prefiero</span><select data-kpf aria-label="¿Qué prefieres?"><option value="" data-sub="'+esc(p.base[1])+'"'+(KE.pf?"":" selected")+">"+esc(p.base[0])+'</option><option value="e" data-sub="'+esc(p.d)+'"'+(KE.pf?" selected":"")+">"+esc(p.n)+"</option></select></label>":""}
function kPfL(u){return kWith(KD,function(){return bBuilds({b:u.pf.b}).filter(function(b){return b.i.every(function(x){return bySlug[x[0]].Price>0})}).map(kWarn)})}
document.addEventListener("change",function(e){if(!e.target.hasAttribute||!e.target.hasAttribute("data-kpf")||!KD)return;KE.pf=e.target.value?1:0;keGo()});
function kFps(b){var d=kFpD(b);return d?'<span class="kfp" title="'+esc((d.nw?"Con esta misma gráfica, el kit anterior daría unos "+d.ant+" FPS. ":"")+KU.fx.note)+'"><span>'+esc(d.res)+" · "+esc(d.card)+"</span><b>"+(d.nw?"<em>"+d.ant+" →</em>":"")+d.n+" FPS</b></span>":""}



function kTj(b){var t=(KU.fx||{}).t,s=b.i.map(function(y){return y[0]}),c,f,n,r,d;if(!t)return"";c=s.filter(function(y){return t.c[y]})[0];f=s.filter(function(y){return t.f[y]})[0];if(!c)return"";
 n=f?t.f[f]:0;r=t.c[c].filter(function(y){return y[0]==n})[0];d=Math.round(r?r[1]:0);return d<1?t.g+" °C o menos":d>15?"más de "+(t.g+15)+" °C":"unos "+(t.g+d)+" °C"}


var KVR=[[20,"ok","Excelente"],[30,"good","Holgada"],[40,"mid","Buena"],[50,"warn","Suficiente"],[null,"bad","Exigida"]];
function kVr(b){var a=0,c=0,q="",v,w;b.i.forEach(function(y){var x=(KD.items[y[0]]||{}).ax||{};if(x.corriente)a=+x.corriente;if(x.vrm_cap){c=+x.vrm_cap;q=/^≈/.test(kSpec(y[0],"Capacidad de alimentación"))?"≈\u00a0":""}});if(!a||!c)return null;
 v=Math.round(a/c*100);w=KVR.filter(function(x){return x[0]==null||v<=x[0]})[0][2];
 return[w+"\u00a0· "+q+v+"%","A plena carga el procesador pide "+Math.round(a)+" A y la placa da "+(q?"unos ":"")+Math.round(c).toLocaleString("en-US")+" A como máximo. Para que dure y sea estable conviene no pasar del 50%; por debajo del 20%, más margen ya casi no se nota."+(v>50?" En juegos va bien; con trabajo pesado de horas puede frenarse un poco.":""),{t:"Uso del máximo de la placa",u:"%",v:v,r:KVR.map(function(x,i){return[i?KVR[i-1][0]:0,x[0],x[1],x[2]]})}]}
function kSpcR(b){var S=[],d=kCd().box&&kCd().rows?kFpD(b):null,t=kTj(b),p=KU.pf,e=b.e,r,h,g=function(x){return(x>0?"+":"−")+Math.abs(x)};
 function add(k,v,x,s){r.push([k,String(v),{}]);h.push(x?{h:x,s:s}:null)}
 if(d){r=[];h=[];add("Tarjeta gráfica",d.card,"No está incluida: es la que usamos para el cálculo. Con el filtro «Tu gráfica» de la lista ves el resultado con la tuya.");add("Resolución",d.res);
  add("FPS promedio",d.n,KU.fx.note.replace(/^FPS: p/,"P").replace(/ La tarjeta gráfica no está incluida\.$/,"")+(d.ant!=null?" Con la misma gráfica y resolución, el kit anterior de la lista daría unos "+d.ant+".":""));
  add("Aprovechamiento gráfico",d.uso+"%","De todo lo que puede dar la "+d.card+" en "+d.res+", la parte que sale con este kit. Cuanto más alto, menos la frena el resto del equipo.");
  if(t)add("Procesador jugando",t,"Temperatura calculada con el disipador de este kit y el cuarto a "+KU.fx.t.r+" °C.");S.push({t:"En juegos",r:r,h:h});var vr=kVr(b);if(vr){r=[];h=[];add("Alimentación de la placa",vr[0],vr[1],vr[2]);S.push({t:"Estabilidad",r:r,h:h})}}
 if(p&&e){r=[];h=[];add("Conjunto",Math.round(e[0]),"De 0 a 100: cuánto se acerca a tener "+p.d+".");KD.slots.forEach(function(s,i){var x=b.i.filter(function(y){return KD.items[y[0]].s==i})[0],z=x&&p.z[x[0]];if(z)add(p.g[s.k]||s.n,z[0],z[1]+".")});
  if(e[2])add(e[2]>0?"Piezas a juego o edición especial":"Colores que no combinan",g(e[2]));if(e[1]>=.5)add("Una pieza por debajo del resto",g(-e[1]));S.push({t:"Puntuación "+p.n.toLowerCase(),r:r,h:h})}
 return S}
function kSpc(n){var k=KC[n],s=kSpcR(k),e=$("kSpec");if(!e||!s.length)return;specPaint(s,e);$("kSpecBox").hidden=false;
 if(!FD)getJSON("data/filters.json",2).then(function(d){if(!FD){FD=d||{};LK=""}if($("kSpec")===e&&KC[n]===k)specPaint(kSpcR(k),e)},function(){})}



var KDT={},KDX=0,KDU={};
function kDesK(b){var t={},d=kFpD(b);if(KE.pf||!b.i.every(function(x){var y=KD.items[x[0]];if(!y||(x[1]||1)>1||t[y.t])return false;t[y.t]=x[0];return/^(cpu|board|ram|air_cooler)$/.test(y.t)})||!t.cpu||!t.board||!t.ram)return null;
 var u=KU.fx?d?"Juegos":"":/trabajo|estudio|oficina/i.test(KU.n)?"Trabajo":/dise|edici/i.test(KU.n)?"Diseño":"";if(!u)return null;
 return{t:t,u:u,fps:d,o:b.o,p:kTot(b.i),id:b.i.map(function(x){return x[0]}).sort().join()}}
function kDesL(){return kSets(KD,KU).map(kDesK).filter(function(x){return x&&x.o>0})}
function kDesH(n){var x=KC[n]&&kDesK(KC[n]),t=x&&KDT[KQ+x.id+JSON.stringify(x.fps)];return'<div class="box dbox" id="kDes"'+(t?"":" hidden")+'><div class="sec">Descripción</div><div class="desc">'+(t?descHtml(t):"")+"</div></div>"}
function kDesGo(n){var x=KC[n]&&kDesK(KC[n]),L,e,k,q=KQ;if(!x||!$("kDes")||!$("kDes").hidden)return;L=kDesL();e=L.filter(function(y){return y.id==x.id})[0];if(!e)return;
 e.par=e.fps&&e.fps.card; e.fps=x.fps;k=q+x.id+JSON.stringify(x.fps);
 Promise.all([FD&&qFv()&&Object.keys(FD).length?0:getJSON("data/filters.json",2).then(function(d){FD=d||{};LK=""}),
  KDU[e.t.cpu]!=null?0:getJSON("data/products/"+enc(e.t.cpu)+".json",2).then(function(d){KDU[e.t.cpu]=d.Description||""}),
  window.__kDesc?0:KDX||(KDX=new Promise(function(ok,no){var s=document.createElement("script");s.src=new URL("kdesc.js",ROOT).href;s.onload=ok;s.onerror=function(){KDX=0;s.remove();no()};document.head.appendChild(s)}))]).then(function(){
  var fv=qFv()||{},T;L.forEach(function(y){y.cpu=fv[y.t.cpu];y.board=fv[y.t.board];y.ram=fv[y.t.ram];y.fan=y.t.air_cooler&&fv[y.t.air_cooler]});
  L=L.filter(function(y){return y.cpu&&y.board&&y.ram&&(y.fan||!y.t.air_cooler)});if(L.indexOf(e)<0)return;
  e.cpu=Object.assign({},e.cpu,{D:KDU[e.t.cpu]});T=KDT[k]=window.__kDesc(e,L);
  var b=$("kDes"),z=document.querySelector("#vBuild:not([hidden]) .kpv");if(b&&z&&KQ==q&&KC[n]&&+z.getAttribute("data-kn")==n&&(x=kDesK(KC[n]))&&q+x.id+JSON.stringify(x.fps)==k){b.querySelector(".desc").innerHTML=descHtml(T);b.hidden=false}
 }).catch(function(){})}
 
function kFpL(x,t){if(!t)return x;var o=document.createElement("div"),c,s,H,N;o.innerHTML=x;c=o.firstChild;s=c.querySelector("svg");H=+s.getAttribute("viewBox").split(" ")[3];N=H+8;
 c.classList.add("kfg");c.style.paddingTop=N+"%";s.setAttribute("preserveAspectRatio","none");
 [].forEach.call(s.querySelectorAll("rect[rx]"),function(e){e.setAttribute("y",e.getAttribute("y")*H/N);e.setAttribute("height",e.getAttribute("height")*H/N)});
 [].forEach.call(c.querySelectorAll(".kbb"),function(b){b.style.top=((parseFloat(b.style.top)*H/100+8)*100/N).toFixed(2)+"%";b.style.height=(parseFloat(b.style.height)*H/N).toFixed(2)+"%"});
 c.insertAdjacentHTML("beforeend",t);t=c.lastChild;t.style.top=(H>100?10.6:7.6)*100/N+"%";t.style.height=820/N+"%";return o.innerHTML}
 
function kSpec(k,f){for(var c in FD||{})for(var s in FD[c]){var d=FD[c][s],r=d.r&&d.r[k];if(r)for(var i=0;i<d.f.length;i++)if(d.f[i][0]==f)return r[i]==null?"":String(r[i])}return""}


function kFa(){return $Z("kFa",this,arguments)}
function kFaT(){return keOwn()?"La pones tú":"Necesaria, no incluida"}
function kFaH(){return $Z("kFaH",this,arguments)}
function kRd(ps){var c=kCd(),mp=c.map||{};
 function fill(s,x){var ok=0,t=s.replace(/\{([^}]+)\}/g,function(m,f){var v=kSpec(x[0],f);if(v)ok=1;return mp.hasOwnProperty(v)?mp[v]:v});return ok?t.replace(/\s+/g," ").trim():""}
 function nb(s){return(s.replace(/ (Hz|W|II|SE|V2)(?= |$)/g,"\u00a0$1"))}
 return c.rows.map(function(r){var x=kGt(ps,[r[0]])[0],p,n,d="",q;if(!x)return r[4]?{c:r[0],l:r[1],b:r[4]}:0;
  p=bySlug[x[0]];q=x[1]>1?x[1]+" × ":"";n=p.Base||p.Label;try{n=n.replace(new RegExp("(?:"+c.cut+")$","i"),"").trim()||n}catch(e){}
  if(r[2]=="@"){d=kSh([x[0],1]);var g=fill(r[3],x),l=n.split(" ")[0];n=g.toLowerCase().indexOf(l.toLowerCase())==0?l+g.slice(l.length):g}else if(r[2])d=fill(r[2],x);
  return{c:r[0],l:r[1],b:nb(q+(d||n)),i:d&&n?nb(n):"",h:r[5],q:keIs(x[0])}}).filter(Boolean).concat(kFa(KD,ps.map(function(x){return x[0]}),KL).map(function(n){return{c:"",l:n,b:kFaT(),fa:keOwn()?"":1}}))}
 
function kRows(ps){if(!FD)fltLoad();var KIC={cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',board:'<rect x="3.5" y="3" width="17" height="18" rx="2"/><rect x="7" y="6.5" width="6" height="6" rx="1"/><path d="M16 6.5v6M18 6.5v6M7 16h10M7 18.5h6"/>',ram:'<path d="M2.5 7h19v3.2a1.8 1.8 0 0 0 0 3.6V17h-19v-3.2a1.8 1.8 0 0 0 0-3.6z"/><path d="M7 10v3M10.5 10v3M14 10v3M17.5 10v3M6 17v2.5M10 17v2.5M14 17v2.5M18 17v2.5"/>',cooler:'<rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="12" cy="12" r="1.7"/><path d="M12 10.3c-1.4-2-.9-4.3 1.6-4.9 1.4 1.8.8 4-1.6 4.9z" transform="rotate(0 12 12)"/><path d="M12 10.3c-1.4-2-.9-4.3 1.6-4.9 1.4 1.8.8 4-1.6 4.9z" transform="rotate(90 12 12)"/><path d="M12 10.3c-1.4-2-.9-4.3 1.6-4.9 1.4 1.8.8 4-1.6 4.9z" transform="rotate(180 12 12)"/><path d="M12 10.3c-1.4-2-.9-4.3 1.6-4.9 1.4 1.8.8 4-1.6 4.9z" transform="rotate(270 12 12)"/>',gpu:'<path d="M2.5 4.5v15"/><rect x="2.5" y="6.5" width="19" height="10" rx="1.5"/><circle cx="8.5" cy="11.5" r="2.6"/><circle cx="16" cy="11.5" r="2.6"/><path d="M6 16.5V19h7v-2.5"/>',psu:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9.5" cy="12" r="4"/><path d="M9.5 8v8M5.5 12h8M16.5 9.5h1.8M16.5 12h1.8M16.5 14.5h1.8"/>',ssd:'<rect x="2.5" y="7.5" width="19" height="9" rx="1.5"/><rect x="6" y="10" width="4.5" height="4" rx=".6"/><rect x="13" y="10" width="4.5" height="4" rx=".6"/>',hdd:'<rect x="5" y="2.5" width="14" height="19" rx="2"/><circle cx="12" cy="9.5" r="4.5"/><path d="M12 9.5h.01M8 18.5l3.5-6"/>',chasis:'<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M9 6h6M9 9h6"/><circle cx="12" cy="15.5" r="2.7"/>',monitor:'<rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M12 16.5V20M8 20h8"/>',teclado:'<rect x="2" y="6.5" width="20" height="11" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M6 14h.01M18 14h.01M9 14h6"/>',mouse:'<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M12 7v3.5"/>'},KIA={air_cooler:"cooler",liquid_cooler:"cooler",gpu_articulo:"gpu",ssd_m_2:"ssd",ssd_2_5:"ssd",hdd_3_5:"hdd"};return'<dl class="kbl">'+kRd(ps).map(function(r){var g=(KD.slots.filter(function(s){return s.k==r.c})[0]||{}).types||[],i=g.map(function(t){return KIC[KIA[t]||t]}).filter(Boolean)[0];
 return"<div"+(r.fa?' class="kfa"':r.q?' class="kq"':r.h?' class="kh"':"")+"><dt"+(i?' class="kd" title="'+esc(r.l)+'"><svg class="ki" viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>":">")+"<span>"+esc(r.l)+"</span>"+(r.q?FCHK:"")+"</dt><dd><b>"+esc(r.b)+"</b>"+(r.i?"<i>"+esc(r.i)+"</i>":"")+"</dd></div>"}).join("")+"</dl>"}


function ksImg(u){return new Promise(function(ok,no){var g=new Image();g.onload=function(){ok(g)};g.onerror=no;g.src=u})}
function ksRR(x,X0,Y0,w,h,r){x.beginPath();x.moveTo(X0+r,Y0);x.arcTo(X0+w,Y0,X0+w,Y0+h,r);x.arcTo(X0+w,Y0+h,X0,Y0+h,r);x.arcTo(X0,Y0+h,X0,Y0,r);x.arcTo(X0,Y0,X0+w,Y0,r);x.closePath()}
function ksDraw(ps,n){
 var B=kBxs(ps),fam=getComputedStyle(document.body).fontFamily;
 function f(w,s){return w+" "+s+"px "+fam}
 return Promise.all([FD?0:getJSON("data/filters.json",2).then(function(d){if(!FD){FD=d||{};LK=""}},function(){}),document.fonts&&document.fonts.load?Promise.all([500,700,800].map(function(w){return document.fonts.load(f(w,30))})).catch(function(){}):0,
  Promise.all(B.map(function(b){var p=bySlug[b[0]];return b[3]>30?ksImg("images/products/"+enc(p.slug)+"-1.webp?v="+p.v).catch(function(){return ksImg(thumb(p))}):ksImg(thumb(p))}))]).then(function(z){
  var W=1080,U=10.8,R=kRd(ps),P=KBP[n%KBP.length],L=Math.ceil(R.length/2),RH=108,TOP=1512,H=TOP+34+L*RH+138,cv=document.createElement("canvas"),x=cv.getContext("2d"),g,i,q=kNs(ps).map(kSh),a=q.length>1?q[0]:"",t=q.slice(a?1:0).join(" · ");
  cv.width=W;cv.height=H;x.fillStyle="#fff";x.fillRect(0,0,W,H);
  function fit(s,w,z0,mn,wt){x.font=f(wt,z0);while(z0>mn&&x.measureText(s).width>w)x.font=f(wt,--z0);if(x.measureText(s).width>w){while(s&&x.measureText(s+"…").width>w)s=s.slice(0,-1);s=s.trim()+"…"}return s}
  var th=kbTh();
  g=x.createLinearGradient(0,0,W/2,TOP);(th?kbSt(th):[[0,"#"+P[0]],[1,"#"+P[1]]]).forEach(function(c){g.addColorStop(c[0],c[1])});x.fillStyle=g;x.fillRect(0,0,W,TOP);
  if(th){x.save();x.scale(U,U);KBF[th[0]].forEach(function(e){x.globalAlpha=e[1];x.fillStyle=e[2]?th[3]:"#fff";x.fill(new Path2D(e[0]))});x.restore();
   x.save();x.globalAlpha=.34;x.fillStyle=th[3];ksRR(x,41*U,5*U,18*U,4.4*U,2.2*U);x.fill();x.restore();
   g=x.createLinearGradient(0,0,W,0);th[6].split(",").forEach(function(c,k,l){g.addColorStop(k/Math.max(1,l.length-1),c)});x.fillStyle=g;x.fillRect(0,TOP-12,W,12)}
  x.save();x.beginPath();x.rect(0,0,W,TOP);x.clip();x.fillStyle="rgba(255,255,255,.2)";
  for(i=0;i<24&&!th;i+=2){x.beginPath();x.moveTo(50*U,59*U);[i,i+1].forEach(function(k){x.lineTo((50+140*Math.cos(k*Math.PI/12))*U,(59+140*Math.sin(k*Math.PI/12))*U)});x.fill()}
  x.restore();x.fillStyle=th?"#eceef2":"#fff";if(th)ksRR(x,41*U,5.7*U,18*U,3.7*U,1.85*U);else ksRR(x,41*U,5*U,18*U,4.4*U,2.2*U);x.fill();
  x.textAlign="center";if(th)x.fillStyle=th[5];else{x.shadowColor="rgba(20,15,60,.45)";x.shadowOffsetY=5}
  if(a){a=fit(a,W*.88,65,30,800);x.fillText(a,W/2,16.2*U)}t=fit(t,W*.88,112,40,800);if(th)x.fillStyle=th[4];x.fillText(t,W/2,26.6*U);x.shadowColor="transparent";x.shadowOffsetY=0;
  B.forEach(function(b,k){var im=z[2][k],bx=b[1]*U,by=b[2]*U,bw=b[3]*U,bh=b[4]*U,m=kMx(P[0],P[1],Math.min(1,(b[2]+b[1]*.4)/150)),o=kbBx(im),pd=Math.min(bw,bh)*.07,s,iw,ih;
   x.save();x.shadowColor=th?"rgba(20,24,40,.2)":"rgba(20,20,60,.32)";x.shadowBlur=16;x.shadowOffsetY=6;g=x.createLinearGradient(bx,by,bx+bw,by+bh);g.addColorStop(0,th?"#fff":"#"+kMx(m,"ffffff",.97));g.addColorStop(1,th?"#e9ecf2":"#"+kMx(m,"ffffff",.86));x.fillStyle=g;ksRR(x,bx,by,bw,bh,30);x.fill();x.restore();
   x.save();ksRR(x,bx,by,bw,bh,30);x.clip();s=Math.min((bw-pd*2)/((o[2]-o[0])*4),(bh-pd*2)/((o[3]-o[1])*3));iw=4*s;ih=3*s;
   x.globalCompositeOperation="multiply";x.drawImage(im,bx+bw/2-(o[0]+o[2])/2*iw,by+bh/2-(o[1]+o[3])/2*ih,iw,ih);x.globalCompositeOperation="source-over";
   g=x.createLinearGradient(bx,by,bx+bw*.9,by+bh*.5);[[0,0],[.1,0],[.11,.34],[.17,.34],[.18,0],[.2,0],[.21,.22],[.225,.22],[.235,0],[1,0]].forEach(function(e){g.addColorStop(e[0],"rgba(255,255,255,"+e[1]+")")});x.fillStyle=g;x.fillRect(bx,by,bw,bh);
   x.restore();x.strokeStyle="rgba(255,255,255,.95)";x.lineWidth=5;ksRR(x,bx+2.5,by+2.5,bw-5,bh-5,28);x.stroke()});
  x.textAlign="left";R.forEach(function(r,k){var c=k<L?0:1,X0=65+c*490,Y0=TOP+34+(k-c*L)*RH,w=455,s;
   if(k-c*L){x.fillStyle="#e9ecf0";x.fillRect(X0,Y0,w,2)}
   x.fillStyle="#667085";x.font=f(500,22);x.fillText(r.l,X0,Y0+32);x.fillStyle=r.fa?"#b45309":"#14171c";s=fit(r.b,w,31,22,700);x.fillText(s,X0,Y0+(r.i?65:70));
   if(r.i){x.fillStyle="#475467";s=fit(r.i,w,25,18,500);x.fillText(s,X0,Y0+95)}});
  var Y=H-138;x.fillStyle="#14171c";x.fillRect(0,Y,W,138);x.fillStyle="#fff";x.font=f(800,84);t=String(usd(kTot(ps))).replace(/<[^>]*>/g,"").replace(/\s*USD\s*$/,"");g=x.measureText(t).width;
  i=(W-g-104)/2;x.fillText(t,i,Y+98);x.font=f(700,36);x.fillStyle="#d0d5dd";x.fillText("USD",i+g+18,Y+98);
  return cv})}
function ksBlob(cv,t){return new Promise(function(ok,no){cv.toBlob(function(b){b?ok(b):no()},t,.9)})}
function ksShare(t,n){if(t.classList.contains("wt"))return;var b=KC[n],ps=kPs(b,kPick(b)),nm=(kNs(ps).map(kSh).join(" ")).replace(/[^\w]+/g,"-").toLowerCase()+".jpg",fl=null,sh=false;
 t.classList.add("wt");T("b",KD.k+":share");
 ksDraw(ps,n).then(function(cv){return ksBlob(cv,"image/jpeg").then(function(j){
  try{fl=new File([j],nm,{type:"image/jpeg"});sh=!!(navigator.canShare&&matchMedia("(pointer:coarse)").matches&&navigator.canShare({files:[fl]}))}catch(e){}
  t.classList.remove("wt");
   
  if(sh)return navigator.share({files:[fl]}).catch(function(e){if(!e||e.name!="AbortError")ksSee(cv,j,nm,fl)});
  ksSee(cv,j,nm,null)})}).catch(function(){t.classList.remove("wt");toast("No se pudieron cargar todas las fotos: prueba otra vez",3500)})}
function ksSee(cv,j,nm,fl){var o=document.createElement("div"),u=URL.createObjectURL(j),cp=!!(navigator.clipboard&&window.ClipboardItem),h0=location.href;o.className="kso";o.setAttribute("role","dialog");o.setAttribute("aria-label","Imagen del equipo");
 o.innerHTML='<div><button type="button" class="ksx" aria-label="Cerrar">×</button><img alt="" src="'+u+'"><p>'+(fl?'<button type="button" class="btn" data-ks="s">Compartir</button>':cp?'<button type="button" class="btn" data-ks="c">Copiar</button>':"")+'<a class="btn alt" download="'+nm+'" href="'+u+'">Guardar</a></p></div>';
 function off(){document.removeEventListener("keydown",key);removeEventListener("popstate",off);o.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
 function key(e){if(e.key=="Escape")off()}
 document.addEventListener("keydown",key);addEventListener("popstate",off);
 o.addEventListener("click",function(e){var k=e.target.closest("[data-ks]");if(e.target===o||e.target.closest(".ksx"))return off();if(!k)return;
  if(k.getAttribute("data-ks")=="s"){navigator.share({files:[fl]}).then(off,function(){});return}
  new Promise(function(ok){ok(navigator.clipboard.write([new ClipboardItem({"image/png":ksBlob(cv,"image/png")})]))}).then(function(){off();toast("Imagen copiada: pégala con Ctrl+V",3500)},function(){toast("Este navegador no deja copiarla: usa Guardar",3500)})});
 document.body.appendChild(o)}
function kCard(b,n){var ps=kPs(b,kPick(b)),c=kCd(),t=kGt(ps,c.text),z=keCz(kIds(ps));if(!t.length)t=ps;
 if(c.box&&c.rows)return'<article class="card kbc" data-kc="'+n+'"><a class="pic" data-ksel="'+n+'" href="'+kUrl(n)+'" aria-label="'+esc(kNa(ps))+'">'+kFpL(kPh(ps,n,0,kHz()),kFps(b))+'</a><div class="info">'+kRows(ps)+'<div class="row"><span class="price">'+usd(kTot(ps))+"</span>"+kBt(kIds(ps))+"</div>"+z+"</div></article>";
 return'<article class="card" data-kc="'+n+'"><a class="pic" data-ksel="'+n+'" href="'+kUrl(n)+'">'+kPh(ps)+'</a><div class="info"><span class="kick">'+esc(c.one||kNm(kO()))+'</span><a class="name" data-ksel="'+n+'" href="'+kUrl(n)+'">'+esc(kNa(ps))+
  '</a><span class="feat">'+esc(t.map(kLb).join(", "))+"</span>"+kFaH(ps)+'<div class="row"><span class="price">'+usd(kTot(ps))+"</span>"+kBt(kIds(ps))+"</div>"+z+"</div></article>"}
function kDet(n){var b=KC[n],Ps=kPick(b),ps=kPs(b,Ps),ids=kIds(ps),o=kOr(ps),f=o[KF]?KF:-1,on=kIn(ids),p=f<0?null:bySlug[o[f][0]],fp=kCd().box&&kCd().rows?kFps(b):"";
 return'<button class="kbk" data-kxb>'+IC.l+esc(kNm(kO()))+'</button><div class="pv kpv" data-kn="'+n+'"><div><div class="gal'+(p||!kCd().box?"":" kbg1")+'"'+(p?' style="background-image:url('+thumb(p)+')"':"")+">"+
   (p?'<img alt="'+esc(p.Label)+'" src="images/products/'+enc(p.slug)+"-1.webp?v="+p.v+'">':kPh(ps,n,0,1,fp))+'</div><div class="kth"><button data-kf="-1" class="'+(f<0?"on":"")+'" aria-label="Conjunto">'+kPh(ps,n,1,1)+"</button>"+
   o.map(function(x,i){return'<button data-kf="'+i+'" class="'+(i==f?"on":"")+'" aria-label="'+esc(bySlug[x[0]].Label)+'">'+kIm(x[0])+"</button>"}).join("")+'</div></div><div><div class="box"><h1>'+esc(kNa(ps))+'</h1><div class="psub">'+esc(kCd().one||kNm(kO()))+" · "+esc(KU.n)+'</div><div class="price">'+usd(kTot(ps))+"</div>"+kFaH(ps)+
  '<div class="kac'+(kCd().box?" ksh":"")+'"><button class="btn" data-kad="'+esc(ids)+'">'+(on?IC.ok+"Ver la cesta":IC.cart+"Añadir a la cesta")+"</button>"+
  (M.Cell>0?'<button class="btn wao" data-kwa="'+esc(ids)+'">'+IC.wa+"Consultar</button>":"")+
  (bList().some(function(x){return x.k==KD.k})?'<a class="btn alt" data-nav href="./?armar='+enc(KD.k)+"&pc="+esc(ids)+keYa()+'">Cambiar piezas</a>':"")+(kCd().box?'<button class="btn alt kss" data-kshare="'+n+'" title="Compartir como imagen" aria-label="Compartir como imagen">'+IC.share+"</button>":"")+"</div></div>"+
  '<div class="kpa">'+ps.map(function(x){var P=Ps.filter(function(q){return q.o==x[2]&&q.l.length>1})[0];return'<div><a data-nav href="'+pUrl(x[0])+'">'+kIm(x[0])+'<span><span class="bl">'+esc(KD.slots[kSl(x[0])].n)+'</span><span class="knm">'+esc(kLb(x))+"</span>"+
    (b.w[x[2]]?'<span class="bw am">Se frena con cargas pesadas largas</span>':"")+'</span><span class="kpx">'+money(bySlug[x[0]].Price*x[1])+(x[1]>1?"<small>"+x[1]+" × "+money(bySlug[x[0]].Price)+"</small>":"")+"</span></a>"+
    (P?'<div class="kpk">'+P.l.map(function(k){return'<button data-kpk="'+esc(k)+'" aria-pressed="'+(k==P.c)+'" title="'+esc(bySlug[k].Label)+'" aria-label="'+esc(bySlug[k].Label)+'"'+(k==P.c?' class="on"':"")+">"+kIm(k)+"</button>"}).join("")+"</div>":"")+"</div>"}).join("")+"</div>"+"</div></div>"}
 
function kZoom(n,x){var b=KC[n];if(!b)return;var ks=kOr(kPs(b,kPick(b))).map(function(y){return y[0]}),z=x.closest("[data-kz]"),i=ks[KF]?KF:Math.max(0,z?ks.indexOf(z.getAttribute("data-kz")):0);
 gal={slug:ks[i],ks:ks,imgs:ks.map(function(k){return"images/products/"+enc(k)+"-1.webp?v="+bySlug[k].v}),i:i,cz:1};zOpen()}
function kUses(d){return(d.uses||[]).map(function(u){return{u:u,b:kSets(d,u)}}).filter(function(x){return x.b.length})}
function kUrl(n){return"./?kits="+enc(KD.k+"-"+KU.k)+keQs()+(n!=null?"&n="+n:"")}
 
function kView(k){var v=$("vBuild");document.title=bSec().t+" · "+(M.Title||"");KQ=k;
 if(!KL){v.innerHTML='<div class="ktv"><div class="msg">Cargando…</div></div>';kLoad();return}
 var ds=KL.map(function(d){return{d:d,us:kUses(d)}}).filter(function(x){return x.us.length}),w=k.split("-"),D=ds.filter(function(x){return x.d.k==w[0]})[0]||ds[0];
 if(!D){v.innerHTML='<div class="ktv"><div class="msg">No disponible por ahora.<br><br><a class="btn" data-nav href="./">Ver el catálogo</a></div></div>';return}
 KD=D.d;var c=D.us.filter(function(x){return x.u.k==w[1]})[0]||D.us[0];KU=c.u;KEUS=D.us;KE={b:0,f:{},q:""};
 var F=keCf(),R=1;if(F){keRead();if(KE.pf)c={u:c.u,b:kPfL(c.u)};R=keAll(c.b)}if(R!==1){if(R===0){R=q0()?null:1;KC=c.b;if(!R)KC=[]}else KC=R?R.l:KEP&&KEP.k==KD.k?KEP.b:[]}else KC=c.b;function q0(){return new URLSearchParams(location.search).get("n")}if(R)KEP={k:KD.k,b:KC};
 var q=new URLSearchParams(location.search).get("n"),n=q!=null&&q!==""&&KC[+q]?+q:-1,g=KQ+"/"+n;if(n<0)KS=0;if(g!=KG){if(n<0&&KY){bY=KY;KY=0}KG=g;KF=-1}if(n>=0)bY=0;
 if(!R&&q){v.innerHTML='<div class="ktv"><div class="msg">'+(KES<0?KEBAD:"Cargando…")+"</div></div>";return}
 if(n>=0){v.innerHTML='<div class="ktv">'+kDet(n)+kDesH(n)+'<div class="box dbox" id="kSpecBox" hidden><div class="sec">Ficha técnica</div><div class="desc"><div class="sxs" id="kSpec"></div><p class="sxn">Datos del conjunto, calculados con pruebas de cada pieza: sirven para comparar y pueden variar en la práctica.</p></div></div></div>';kSpc(n);kDesGo(n);return}
 if(F){var kq=v.querySelector(".kqr"),kx=kq?kq.scrollLeft:0;v.innerHTML='<div class="ktv"><div class="kqt">'+kHead(KD.k,c.u.k)+kePer()+"</div>"+keBar(D.us)+keFnd()+keYaH()+keOut(R,D.us)+(!R&&(KES<0||!KC.length)?'<div class="msg">'+(KES<0?KEBAD:"Armando…")+"</div>":"")+
   (KES<0&&!R?"":'<div class="grid'+(kCd().box?" kbg":"")+(kCd().boxh?" kbo":"")+(R?"":" kqw")+'">'+KC.map(kCard).join("")+"</div>"+(R&&KC.length?keEnd(KC.length):""))+"</div>";if(kx)v.querySelector(".kqr").scrollLeft=kx;return}
 v.innerHTML='<div class="ktv">'+kHead(KD.k,c.u.k,'<label class="kfor"><span>Para</span><select id="kUse" aria-label="¿Para qué es?">'+D.us.map(function(x){return'<option value="'+esc(x.u.k)+'" data-sub="'+esc(x.u.d)+'"'+(x==c?" selected":"")+">"+esc(x.u.n)+"</option>"}).join("")+"</select></label>"+
   (bList().some(function(x){return x.k==KD.k})?'<a class="klk" data-nav href="./?armar='+enc(KD.k)+'">'+pIcon()+"Personalizar"+IC.r+"</a>":""))+
  '<div class="grid'+(kCd().box?" kbg":"")+(kCd().boxh?" kbo":"")+'">'+KC.map(kCard).join("")+"</div></div>"}
function kShut(){if(KS){KS=0;history.back()}else{history.replaceState(history.state,"",new URL(kUrl(),ROOT).href);route(true)}}
function kGet(s){return s.split(",").map(function(x){x=x.split("*");return{s:x[0],q:+x[1]||1,p:bySlug[x[0]]}}).filter(function(x){return x.p})}
document.addEventListener("click",function(e){var x=e.target;if(!x.closest)return;
 if(x.closest("[data-kxb]")){kShut();return}
 var zg=x.closest(".kpv .gal");if(zg){kZoom(+zg.closest("[data-kn]").getAttribute("data-kn"),x);return}
 var ks=x.closest("[data-kshare]");if(ks){ksShare(ks,+ks.getAttribute("data-kshare"));return}
 var t=x.closest("[data-kad],[data-kwa],[data-krt],[data-kpk],[data-kf],[data-ksel]");if(!t)return;
 if(t.hasAttribute("data-krt")){route(true);return}
 var sl=t.getAttribute("data-ksel");
 if(sl!=null){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var y0=window.scrollY;history.pushState({n:hN()+1},"",new URL(kUrl(+sl),ROOT).href);KS=1;KY=y0;route();return}
 if(t.hasAttribute("data-kf")){var tx=t.parentNode.scrollLeft;KF=+t.getAttribute("data-kf");kView(KQ);var th=document.querySelector(".kth");if(th)th.scrollLeft=tx;return}
 var pk=t.getAttribute("data-kpk");
 if(pk){var n=+t.closest("[data-kn]").getAttribute("data-kn"),P=((KC[n]&&kPick(KC[n]))||[]).filter(function(p){return p.l.indexOf(pk)>=0})[0];if(!P)return;
  KP[P.key]=pk;KF=-1;var y=window.scrollY,sx=t.parentNode.scrollLeft;kView(KQ);window.scrollTo(0,y);
  var f=document.querySelector('.kpk [data-kpk="'+pk+'"]');if(f){f.parentNode.scrollLeft=sx;f.focus({preventScroll:true})}return}
 var w=t.getAttribute("data-kwa"),a=kGet(w||t.getAttribute("data-kad")),tot=0;
 if(w){T("wa","armador");T("b",KD.k+":wa");
  window.open(waUrl("Hola, me interesa esta selección ("+kNm(kO())+" · "+KU.n+"):\n"+a.map(function(x){tot+=x.p.Price*x.q;return"- "+KD.slots[KD.items[x.s].s].n+": "+(x.q>1?x.q+" × ":"")+x.p.Label+" ($"+x.p.Price*x.q+")"}).concat(kFa(KD,a.map(function(x){return x.s}),KL).map(function(n){return"- "+n+": "+(keOwn()?"ya la tengo":"no incluida")})).join("\n")+"\n\nTotal: $"+tot+" USD"),"_blank");return}
 if(kIn(t.getAttribute("data-kad"))){go("./?cart=1");return}
 if(!kAdd(t.getAttribute("data-kad")))return;T("b",KD.k+":cart");
   
 if(a.length){toast("Añadido a la cesta");if(t.classList.contains("btn"))t.innerHTML=IC.ok+"Ver la cesta";
  else[].forEach.call(document.querySelectorAll(".ktv .add[data-kad]"),function(b){b.outerHTML=kBt(b.getAttribute("data-kad"))})}});
document.addEventListener("change",function(e){if(e.target.id!="kUse"&&!e.target.hasAttribute("data-kus")||!KD)return;history.replaceState(history.state,"",new URL("./?kits="+enc(KD.k+"-"+e.target.value)+keQs(),ROOT).href);route(true);if(KEH)KEH()});






var KE={b:0,f:{},q:""},KEI=null,KES=0,KEV=null,KEW=null,KEA=null,KER={},KED={},KEN=0,KEM=0,KEO=null,KEH=null,KEP=null,KEZ=0,KEUS=[],KEBAD='No se pudo cargar.<br>Revisa la conexión.<br><br><button class="btn" data-kqr>Reintentar</button>';
function keCf(){return(M.Builders||{}).filters}


function keL(){return $Z("keL",this,arguments)}
function keL0(){var c=keCf();if(!c||!KD||!KU)return[];var q=kWith(KD,function(){return qList(KU.k)});
  
 var pm=(KU.pm||((KD.uses||[]).filter(function(u){return u.k==KU.k})[0]||{}).pm),gx=pm&&c.f.filter(function(x){return x.own&&x.own.t==pm.t})[0],a=[];
 if(gx)a.push({k:gx.k,n:"Tu gráfica",pf:1,v:1,two:"Modelo: 3060, 6600 XT…",o:pm.g.map(function(g){return{k:g[0],n:g[1],g:g[2],b:g[0].split(" ")[0]}})});
 if(pm)a.push({k:"res",n:"Resolución",pf:gx?1:2,v:1,o:pm.res.map(function(r){return{k:r[0],n:r[1],d:r[2]}})});
 return c.f.filter(function(x){return x!==gx&&(KD.slots.some(function(s){return s.k==x.s})||keFa(x))}).map(function(x){return{k:x.k,n:x.n,c:x,m:x.m,v:!x.h}})
  .concat(a,q.filter(function(x){return!pm||x.k!="res"}).map(function(x){return{k:x.k,n:x.n,o:x.opts,v:(c.q||[]).indexOf(x.k)>=0}}))}
 
function keFa(){return $Z("keFa",this,arguments)}
function keOwn(){return $Z("keOwn",this,arguments)}
function keF(k){return keL().filter(function(x){return x.k==k})[0]}
function keRead(){return $Z("keRead",this,arguments)}

 





 

 
function keFind(v){v=v.trim();if(v==KE.q)return;KE.q=v;keGo()}
 
function keKw(){if(KW||!M.Kw||keKw.t)return;kwLoad();var n=0;keKw.t=setInterval(function(){if(KW||++n>60){clearInterval(keKw.t);keKw.t=0;if(KW&&KE.q&&document.querySelector(".kqb"))route(true)}},250)}
function keQs(){return $Z("keQs",this,arguments)}
function keGo(){return $Z("keGo",this,arguments)}
function keDrop(){return $Z("keDrop",this,arguments)}
 



 




 

 
var KEB=[];
function keAll(){return $Z("keAll",this,arguments)}
 
function keEnd(){return $Z("keEnd",this,arguments)}
 
function keFnd(){return $Z("keFnd",this,arguments)}
 
 
function keYaH(){return $Z("keYaH",this,arguments)}
function keYa(){return $Z("keYa",this,arguments)}
function keCz(){return $Z("keCz",this,arguments)}
 
function keIs(){return $Z("keIs",this,arguments)}
 

function keUno(x){return!x.pf&&x.o&&x.o.length==1?x.o[0]:null}


function kePer(){return $Z("kePer",this,arguments)}
function keBar(){return $Z("keBar",this,arguments)}
 
function keOut(){return $Z("keOut",this,arguments)}
 




function keTwo(x,v,s,q){var h="",b=null,op=x.o,m=[],l;
 function row(p,t,w){var on=p.k==v;return'<button type="button" role="option" aria-selected="'+on+'" data-kqk="'+esc(p.k)+'"'+(on?' class="on"':"")+"><span>"+esc(t)+"</span>"+(w?'<i class="ftg">'+esc(w)+"</i>":"")+(on?FCHK:"")+"</button>"}
 if(q){var w=norm(q.replace(/geforce|radeon/gi,"").replace(/(\d)([a-z])/gi,"$1 $2").replace(/([a-z])(\d)/gi,"$1 $2")).split("_").filter(Boolean);
  l=op.filter(function(p){var t=norm(p.b+p.n).replace(/_/g,"");return w.every(function(y){return t.indexOf(y)>=0})});
  return'<div class="ksr" role="listbox" aria-label="'+esc(x.n)+'">'+(l.length?l.map(function(p){return row(p,p.n)}).join(""):'<div class="nsno">No está en la lista</div>')+"</div>"}
 h='<div class="ksl"><button type="button" data-kqk=""'+(v?"":' aria-current="true"')+"><span>Cualquiera</span>"+(v?"":FCHK)+"</button>";
 op.forEach(function(p,i){if(i&&op[i-1].g==p.g)return;if(p.b!=b){b=p.b;h+='<div class="gh">'+esc(b)+"</div>"}h+='<button type="button" data-ksg="'+esc(p.g)+'" aria-pressed="'+(p.g==s)+'"'+(p.g==s?' class="on"':"")+"><span>"+esc(p.g)+"</span></button>"});
 op.forEach(function(p){if(p.g!=s)return;var z=/^(.*) (\d+ GB)$/.exec(p.n)||[0,p.n,""],o=m.filter(function(y){return y.n==z[1]})[0];if(!o)m.push(o={n:z[1],l:[]});o.l.push([p,z[2]])});
 return h+'</div><div class="ksr" role="listbox" aria-label="'+esc(s)+'">'+m.map(function(o){return o.l.length<2?row(o.l[0][0],o.n,o.l[0][1]):'<div class="ksm"><span>'+esc(o.n)+"</span>"+o.l.map(function(y){var on=y[0].k==v;return'<button type="button" role="option" aria-selected="'+on+'" aria-label="'+esc(y[0].n)+'" data-kqk="'+esc(y[0].k)+'"'+(on?' class="on"':"")+">"+esc(y[1])+"</button>"}).join("")+"</div>"}).join("")+"</div>"}
 
function keOpen(){return $Z("keOpen",this,arguments)}
 
function keSheet(){return $Z("keSheet",this,arguments)}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-kqt],[data-kqx],[data-kqo],[data-kqm],[data-kqs],[data-kqb],[data-kqu],[data-kqr]");if(!t||!KD)return;e.preventDefault();var v;
 if(t.hasAttribute("data-kqt")){if(matchMedia("(max-width:779px)").matches)keSheet();else{window.scrollTo({top:0,behavior:"smooth"});var kb=document.querySelector(".kqb");kb.classList.remove("nud");void kb.offsetWidth;kb.classList.add("nud")}return}
 if((v=t.getAttribute("data-kqx"))!=null){keDrop(v);keGo();return}
 if((v=t.getAttribute("data-kqo"))!=null){var y=keF(v),z=y&&keUno(y);if(z){if(KE.f[v]!=null)delete KE.f[v];else{KE.f[v]=z.k;T("b",KD.k+":f:"+v+"="+z.k)}keGo()}else keOpen(v,t);return}
 if(t.hasAttribute("data-kqm")){KEM=1;route(true);return}
 if(t.hasAttribute("data-kqs")){keSheet();return}
 if(t.hasAttribute("data-kqr")){KES=0;route(true);return}
 if((v=t.getAttribute("data-kqb"))!=null){KE.b=+v;keGo();return}
 KU={k:t.getAttribute("data-kqu")};keGo()});
document.addEventListener("change",function(e){var t=e.target;if(!t.closest||!t.closest(".kqp"))return;var b=parseInt(String(t.value).replace(/\D/g,""),10)||0;if(b==KE.b)return;KE.b=b;if(b)T("b",KD.k+":f:b="+Math.ceil(b/100)*100);
  
 history.replaceState(history.state,"",new URL(kUrl(),ROOT).href);setTimeout(keGo,200)});
document.addEventListener("keydown",function(e){if(e.key=="Enter"&&e.target.closest&&e.target.closest(".kqp"))e.target.blur()});

 
 
function bClick(){return $Z("bClick",this,arguments)}
document.addEventListener("click",function(e){
 var wt=e.target.closest("#accMenu a[data-h]");if(wt){txPick=wt.dataset.h;accPaint();return}
 if(e.target.closest("#txRe")){txTry=0;clearTimeout(txTm);txSt(1);stkGet(1);return}
 var mm=$("accMenu");if(mm&&!mm.hidden&&!e.target.closest("#accBtn"))mm.hidden=true;if(e.target.closest("#accMOut")){accOut();return}
 var t=e.target.closest("[data-nav],[data-cat],[data-sub],[data-kw],[data-add],[data-q],[data-cq],[data-rm],[data-gx],[data-wa],#wa,#pAdd,#pShare,#pTr,#inst,#order,#orderB,#czBack,#empty,[data-cz],#zPr,#zNx,[data-bu],[data-bn],[data-bs],[data-bp],[data-bx],[data-bq],#bCart,#bWa,#bShare,#bReset,#bRetry,#gImg,#gPr,#gNx,[data-gi],#cartBtn,#backBtn,#top,#zoom,#accBtn,#accX,#accOut,#accWaGo,[data-prm],[data-acc],#acc,#more");
 if(!t)return;var d=t.dataset,s;
 if(t.id=="more"){more(t);return}
 if(t.id=="pTr"&&gal){ptSheet(gal.x||bySlug[gal.slug]);return}
 if(t.id=="accBtn"){if(AC&&(gesOk()||buyOk()||wkOk()||TXS))accMenu();else accOpen();return}
 if(t.id=="accX"||(t.id=="acc"&&e.target==t)){$("acc").hidden=true;return}
 if(t.id=="acc")return;
 if(t.id=="accOut"){accOut();return}
 if(t.id=="accWaGo"){accWaWait();return}
 if(d.acc!=null){accOpen();return}
 if(d.prm){accWa(d.prm);return}
 if(t.id=="backBtn"){goBack();return}
 if(t.id=="zPr"||t.id=="zNx"){step(t.id=="zNx"?1:-1);return}
 if(t.id=="zoom"){if(e.target.tagName!="IMG")zClose();return}
 if(d.cz!=null){czZoom(d.cz);return}
 var csx=t.closest("[data-cs]");if(csx&&(d.nav!=null||d.add!=null))T("cs",csx.getAttribute("data-cs"));
 if(d.nav!=null){if(e.ctrlKey||e.metaKey||e.shiftKey||t.target)return;e.preventDefault();var hb=t.closest("[data-hb]");if(hb)T("home",hb.getAttribute("data-hb"));go(t.getAttribute("href"));return}
 if(t.id=="inst"){
  if(dip){dip.prompt();dip.userChoice.then(function(){dip=null;$("inst").hidden=true},function(){})}
  else if(hasIt)location.href="intent://"+ROOT.replace(/^https?:\/\//,"")+"#Intent;scheme=https;S.browser_fallback_url="+enc(ROOT)+";end";
  return}
 if(t.id=="wa"||d.wa!=null){if(gal&&!$("vProd").hidden&&bySlug[gal.slug]){T("wa","ficha");T("wap",gal.slug)}else T("wa","general");window.open(waUrl(waMsg),"_blank");return}
 if(d.cat!=null){var fb=!$("vBuild").hidden;F={category:d.cat,subcategory:"",feature:"",search:fb?"":F.search,sort:F.sort};FS={};go(qs(),!fb);return}
 if(d.sub!=null){F.subcategory=F.subcategory==d.sub?"":d.sub;F.feature="";FS={};go(qs(),true);return}
 if(d.kw!=null){F.feature=F.feature==d.kw?"":d.kw;go(qs(),true);return}
 if(d.add!=null){s=d.add;var on=inCart(s),p=bySlug[s];setQty(s,on?0:1);if(!on)T("add",s);t.classList.toggle("on",!on);t.innerHTML=on?IC.plus:IC.ok;
  toast(on?"Quitado de la cesta":"Añadido a la cesta");if(!$("vCart").hidden)cartView();return}
 if(d.q!=null){var q=$("pQty");q.value=Math.min(gal?qMax(gal.slug):99,Math.max(1,(parseInt(q.value,10)||1)+ +d.q));return}
 if(t.id=="pAdd"&&gal){var n=Math.min(99,Math.max(1,parseInt($("pQty").value,10)||1)),pp=bySlug[gal.slug];setQty(gal.slug,n);T("add",gal.slug);toast("Añadido a la cesta");return}
 if(t.id=="pShare"&&gal){T("share",gal.slug);var sp=bySlug[gal.slug],su=new URL(pUrl(gal.slug),ROOT).href;
  if(navigator.share)navigator.share({title:sp?sp.Label:"",url:su}).catch(function(){});
  else if(navigator.clipboard)navigator.clipboard.writeText(su).then(function(){toast("Enlace copiado")},function(){});return}
 if(d.cq!=null){var c=getCart().items.filter(function(i){return i.productId===d.s})[0],cn=Math.min(99,(c?parseInt(c.qty,10)||0:0)+ +d.cq);if(cn<=0){czSave(d.s);T("rm",d.s)}setQty(d.s,cn);cartView();return}
 if(d.gx!=null){stSet("cgone",cgGet().filter(function(x){return x.s!==d.gx}));cartView();return}
 if(d.rm!=null){T("rm",d.rm);czSave(d.rm);setQty(d.rm,0);cartView();return}
 if(t.id=="bRetry"){bView();return}
 if(d.bu!=null||d.bn!=null||d.bs!=null||d.bp!=null||d.bx!=null||d.bq!=null||/^b(Cart|Wa|Share|Reset)$/.test(t.id)){bClick(t,d);return}
 if(t.id=="order"||t.id=="orderB"){order();return}
 if(t.id=="czBack"){czRestore();return}
 if(t.id=="empty"){czSave();getCart().items.forEach(function(i){T("rm",i.productId)});cartEmpty();cartView();return}
 if(t.id=="gPr"){step(-1);return}
 if(t.id=="gNx"){step(1);return}
 if(t.id=="gImg"&&gal){zOpen();return}
 if(d.gi!=null&&gal){gal.i=Math.min(gal.imgs.length-1,+d.gi||0);$("gal").style.backgroundImage="none";showImg();return}
 if(t.id=="cartBtn"){go("./?cart=1");return}
 if(t.id=="top"){window.scrollTo(0,0);return}
});
document.addEventListener("input",function(e){var t=e.target,bu;if(t.id=="bRange"&&BD&&(bu=bUse())){bFx={};bApply(bu,+t.value);bPaint()}});
document.addEventListener("change",function(e){var t=e.target;
 if(t.id=="sort"){F.sort=t.value;go(qs(),true)}
 else if(t.dataset.ci!=null){var cv=Math.min(99,Math.max(0,parseInt(t.value,10)||0));if(!cv){czSave(t.dataset.ci);T("rm",t.dataset.ci)}setQty(t.dataset.ci,cv);cartView()}});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-qa]");if(!b)return;e.preventDefault();e.stopPropagation();clearTimeout(qT);
 if(!$("vBuild").hidden){$("q").value="";qMark();$("q").dispatchEvent(new Event("input"));return}
 if(b.dataset.qa=="rm"){var dr=qRaw(b.dataset.w);F.search=qRaw(F.search).filter(function(x){return dr.indexOf(x)<0}).join(" ");$("q").value=F.search}
 else if(b.dataset.qa=="off"){$("q").value="";F.search=""}else{F.category=F.subcategory=F.feature=""}qMark();go(qs(),true)},true);
var qT;$("q").addEventListener("input",function(){qMark();clearTimeout(qT);var v=this.value;qT=setTimeout(function(){var fb=!$("vBuild").hidden;if(fb&&document.querySelector(".kqb")){keFind(v);return}if(fb){if(!v.trim())return;F.category=F.subcategory=F.feature=""}F.search=v.trim();go(qs(),!fb)},300)});
var tx=null;document.addEventListener("touchstart",function(e){tx=e.target.closest("#gal,#zoom:not(.zon)")&&e.touches.length==1?e.touches[0].clientX:null},{passive:true});
document.addEventListener("keydown",function(e){if($("zoom").hidden)return;if(e.key=="Escape")zClose();else if(e.key=="ArrowLeft"||e.key=="ArrowRight")step(e.key=="ArrowRight"?1:-1)});
document.addEventListener("touchend",function(e){if(tx==null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>45&&gal&&gal.imgs.length>1)step(dx<0?1:-1)},{passive:true});
window.addEventListener("popstate",function(){zClose();route()});
window.addEventListener("storage",function(e){if(e.key=="cart"&&ready){cartCount();route(true)}});
window.addEventListener("scroll",function(){$("top").hidden=window.scrollY<600},{passive:true});





var dip=null,hasIt=false,demo=new URLSearchParams(location.search).get("demo");
function instBtn(){var b=$("inst"),on=dip||hasIt;b.hidden=!on;if(on)b.innerHTML=dip?IC.down+"Instalar app":IC.up.replace("M5 15l7-7 7 7","M7 17L17 7M9 7h8v8")+"Abrir app"}
var standalone=!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
if(!standalone&&/android/i.test(navigator.userAgent)&&navigator.getInstalledRelatedApps)
 navigator.getInstalledRelatedApps().then(function(a){if(!dip&&!demo){hasIt=a.length>0;instBtn()}},function(){});
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();if(demo)return;dip=e;hasIt=false;instBtn()});
window.addEventListener("appinstalled",function(){T("inst","ok");dip=null;hasIt=false;instBtn()});
 
if(demo=="app"){hasIt=true;instBtn()}else if(demo=="instalar"){dip={prompt:function(){},userChoice:{then:function(){}}};instBtn()}
$("cartBtn").innerHTML=IC.cart;$("top").innerHTML=IC.up;$("wa").innerHTML=IC.wa;$("zoom").lastChild.innerHTML=IC.x;$("zPr").innerHTML=IC.l;$("backBtn").innerHTML=IC.l;$("zNx").innerHTML=IC.r;

 
function swInit(){return $Z("swInit",this,arguments)}
later(swInit);
window.__B.go(load,AC||COMO,part2);
})();
