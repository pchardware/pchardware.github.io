accFirst=$F.accFirst=function(){var n=String((AC&&AC.name)||"").trim();return AC&&AC.nk&&!COMO?n:n.split(/\s+/)[0]||""};
acWho=$F.acWho=function(w){if(!w||!AC||COMO||VAS)return;var n=w.n||w.g||AC.name;if(n===AC.name&&!!AC.nk===!!w.n&&AC.g===w.g)return;
 AC.name=n;AC.g=w.g;AC.nk=w.n?1:0;try{localStorage.setItem("acct",JSON.stringify(AC))}catch(e){}accBtn();
 var v=$("vAcc"),s=v&&v.querySelector(".alay>.aside");if(s&&!v.hidden)s.innerHTML=accSide(v.dataset.s||"direccion");accWaSub()};
accTone=$F.accTone=function(){var n=String((AC&&AC.name)||""),h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;return AC_TONES[h%AC_TONES.length]};
function accHi(){var h=new Date().getHours();return h>=5&&h<12?"Buenos días":h>=12&&h<19?"Buenas tardes":"Buenas noches"}
accOpen=$F.accOpen=function(){if(AC){$("acc").hidden=true;go("./?cuenta");return}var v=$("acc");
 v.firstElementChild.innerHTML='<button id="accX" aria-label="Cerrar">'+IC.x+'</button><div class="who">'+IC.user+"</div><h2>"+esc(M.Title||"Entrar")+'</h2><p>Entra y tu cesta, tus configuraciones y tu dirección quedan guardadas en tu cuenta</p><div id="gbtn"></div><a class="lk pv" href="'+esc(ROOT+"privacidad.html")+'">Privacidad</a>';
 v.hidden=false;gLoad()};
function gesRows(a){var tm=!COMO&&AC&&TX&&TX.menu?TX.menu():null;return tm?tm.filter(function(r){return(r.a=="t"?"tienda":"diseno")==a}):null}
gesOk=$F.gesOk=function(a){if(!a)return gesOk("tienda")||gesOk("diseno");var r=gesRows(a);return!!(r&&r.length)};
accMenu=$F.accMenu=function(){var m=$("accMenu");if(!m.hidden){m.hidden=true;return}var r=$("accBtn").getBoundingClientRect();
 accPaint();m.style.top=Math.round(r.bottom+6)+"px";m.style.right=Math.max(8,Math.round(document.documentElement.clientWidth-r.right))+"px";m.hidden=false;
 if(TX)setTimeout(txSnap,60)};
accPaint=$F.accPaint=function(){var m=$("accMenu"),w="";
 if(TX||COMO)w=(gesOk("tienda")?'<a data-nav href="./?gestion=tienda" role="menuitem">'+IC.shop+"Tienda</a>":"")+
  (gesOk("diseno")?'<a data-nav href="./?gestion=diseno" role="menuitem">'+IC.pal+"Diseño del sitio</a>":"");
 else if(TXS==2)w='<div class="xf">'+IC.warn+'<span>No cargó</span><button type="button" id="txRe">'+IC.re+"Reintentar</button></div>";
 else if(TXS==1)w=txMem()||'<div class="xsk"><i class="c"></i><i></i></div>';
 m.innerHTML='<div class="mh"><span class="av" style="background:'+accTone()+'">'+esc(String(AC.name||"?").charAt(0).toUpperCase())+"</span><b>"+esc(AC.name||"")+"</b></div>"+w+
  (buyOk()?'<a data-nav href="./?compras" role="menuitem">'+IC.rcp+"Mis compras</a>":"")+
  '<a data-nav href="./?cuenta" role="menuitem">'+IC.user+"Mi cuenta</a>"+
  '<button class="mo" id="accMOut" role="menuitem">'+IC.out+(COMO?"Salir de la vista como cliente":"Cerrar sesión")+"</button>";
 if(!TX&&TXS==1)[].forEach.call(m.querySelectorAll("a[data-h]"),function(a){a.classList.toggle("pk",a.dataset.h===txPick)})};
txMem=$F.txMem=function(v){try{if(v===undefined)return localStorage.getItem("txm")||"";if(v)localStorage.setItem("txm",v);else localStorage.removeItem("txm")}catch(e){}return""};
function txSnap(){var m=$("accMenu");if(!TX||COMO||!m||m.hidden)return;
 var h=[].map.call(m.querySelectorAll('a[href*="?gestion"],a[href*="uso="]'),function(a){var c=a.cloneNode(true);c.setAttribute("data-h",a.getAttribute("href"));
  c.removeAttribute("href");c.removeAttribute("data-nav");c.className="wt";return c.outerHTML}).join("");txMem(h||null)}
txSt=$F.txSt=function(s){if(s==TXS)return;TXS=s;var a=$("accBtn"),v=a&&a.querySelector(".av");if(v){v.classList.toggle("ld",s==1);v.classList.toggle("ko",s==2)}
 var m=$("accMenu");if(m&&!m.hidden&&AC)accPaint()};
txFail=$F.txFail=function(){txSt(2);clearTimeout(txTm);if(txTry<3)txTm=setTimeout(function(){if(TX||!AC)return;txSt(1);stkGet(1)},[3000,10000,30000][txTry++])};
function txCache(){return window.caches&&window.isSecureContext?caches.open("eq"):Promise.reject(0)}
function txKey(h){return new URL("__eq/"+h,ROOT).href}
function txRead(h){return h?txCache().then(function(c){return c.match(txKey(h))}).then(function(r){return r?r.text():null}).catch(function(){return null}):Promise.resolve(null)}
function txSave(h,c){if(h)txCache().then(function(k){return k.keys().then(function(ks){return Promise.all(ks.map(function(x){return k.delete(x)}))}).then(function(){
 return k.put(txKey(h),new Response(c,{headers:{"content-type":"text/javascript"}}))})}).catch(function(){})}
function txDrop(){txCache().then(function(k){return k.keys().then(function(ks){ks.forEach(function(x){k.delete(x)})})}).catch(function(){})}
buyView=$F.buyView=function(){var v=$("vAcc"),T0=M.Title||"";v.dataset.s="*b";document.title="Mis compras · "+T0;
 v.innerHTML='<div class="blay"><aside class="aside"><div class="ahd"><div class="who">'+IC.rcp+"</div><div><h1>Mis compras</h1><p>Lo que has comprado en "+esc(T0||"la tienda")+
  '</p></div></div><div id="buySide"></div></aside><section class="amain"><div id="accBuy"></div></section></div>';accBuy()};
gesView=$F.gesView=function(){var v=$("vAcc"),a=new URLSearchParams(location.search).get("gestion")||"",T0=M.Title||"",G=[],B={},tm;
 if(a!="tienda"&&a!="diseno")a=gesOk("tienda")||!gesOk("diseno")?"tienda":"diseno";
 tm=gesRows(a);var dz=a=="diseno",nm=dz?"Diseño del sitio":"Tienda";
 (tm||[]).forEach(function(r){var g=r.g||"";if(!B[g]){B[g]=[];G.push(g)}B[g].push(r)});
 v.dataset.s="*g"+a;document.title=nm+" · "+T0;
 v.innerHTML='<div class="gpage"><h1 class="at">'+nm+'</h1><p class="ap">'+(dz?"Cómo se ve "+esc(T0||"el catálogo")+" y lo que lee el cliente":"El trabajo de cada día en "+esc(T0||"el catálogo"))+"</p>"+
  (!tm?'<div class="msg">Cargando…</div>':G.map(function(g){return(g?'<p class="acap">'+esc(g)+"</p>":"")+'<div class="amenu">'+B[g].map(function(r){return accRow(r.h,r.i,r.t,r.s)}).join("")+"</div>"}).join(""))+"</div>"};
function accRow(h,i,t,sb,id,on){return'<a data-nav href="'+esc(h)+'"'+(id?' id="'+id+'"':"")+(on?' class="on"':"")+">"+(i?'<i class="ai">'+i+"</i>":"")+"<span><b>"+esc(t)+"</b>"+
 (sb!=null?"<small>"+esc(sb)+"</small>":"")+"</span>"+IC.r+"</a>"}
function accSide(cur){var a=adGet(),T0=M.Title||"";
 return'<div class="ahd"><div class="who" style="background:'+accTone()+'">'+esc(String(AC.name||"?").charAt(0).toUpperCase())+"</div><div><h1>"+accHi()+", "+esc(accFirst()||AC.name)+"</h1><p>"+
  "Qué bueno tenerte de vuelta"+(T0?" en "+esc(T0):"")+"</p></div></div>"+
  '<p class="acap">Mi cuenta</p><div class="amenu">'+accRow("./?cuenta=nombre",IC.user,"Tu nombre",AC.name||"","",cur=="nombre")+accRow("./?cuenta=direccion",IC.truck,"Dirección de entrega",[a.d,a.z,a.m,a.p].filter(Boolean).join(", ")||"Sin dirección","",cur=="direccion")+
  (M.Cell>0?accRow("./?cuenta=whatsapp",IC.wa,"WhatsApp","…","amWa",cur=="whatsapp"):"")+"</div>"+
  '<div class="afoot"><p class="sv">Tu cesta, tus configuraciones y tu dirección están guardadas en tu cuenta</p><button class="lk" id="accOut">'+(COMO?"Salir de la vista como cliente":"Cerrar sesión")+'</button><a class="lk pv" href="'+esc(ROOT+"privacidad.html")+'">Privacidad</a></div>'}
function accWaSub(){if(COMO){var w=$("amWa");if(w)w.querySelector("small").textContent=(COMO.phones||[]).length?COMO.phones.map(function(p){return"+"+p}).join(", "):"Sin confirmar";return}if(!(M.Cell>0)||!$("amWa"))return;
 fT(M.Auth.url+"/phone",{method:"POST",body:JSON.stringify({t:AC.t})}).then(function(x){return x.ok?x.json():null}).then(function(d){var e=$("amWa");if(!d||!d.phones||!e)return;
  if(!d.wa&&!d.phones.length){e.parentNode.removeChild(e);return}e.querySelector("small").textContent=d.phones.length?d.phones.map(function(p){return"+"+p}).join(", "):"Sin confirmar"}).catch(function(){})}
accView=$F.accView=function(sec,keep){var v=$("vAcc"),T0=M.Title||"",cur=sec=="nombre"?"nombre":sec=="whatsapp"&&M.Cell>0?"whatsapp":"direccion";
 document.title=(sec=="nombre"?"Tu nombre · ":sec=="direccion"?"Dirección · ":sec=="whatsapp"?"WhatsApp · ":"Cuenta · ")+T0;
 if(keep&&v.dataset.s===sec&&v.querySelector(".aside")){v.querySelector(".aside").innerHTML=accSide(cur);accWaSub();return}
 var bk='<a class="abk" data-nav href="./?cuenta">'+IC.l+"Cuenta</a>";
 v.dataset.s=sec;
 v.innerHTML='<div class="alay" data-s="'+esc(sec)+'"><aside class="aside">'+accSide(cur)+'</aside><section class="amain">'+bk+
  (cur=="nombre"?'<h1 class="at">Tu nombre</h1><p class="ap">Cómo quieres que te llamemos</p><div class="apanel"><div id="accNm"></div></div>':cur=="whatsapp"?'<h1 class="at">WhatsApp</h1><p class="ap">Para hablar contigo de tus pedidos</p><div class="apanel"><div id="accWa"></div></div>':
   '<h1 class="at">Dirección de entrega</h1><p class="ap">Para la entrega de tus pedidos</p><div class="apanel"><div id="accAd" class="adf"></div></div>')+"</section></div>";
 if(cur=="whatsapp"){accWa.n=null;accWa()}else if(cur=="nombre")accNm();else accAd();
 accWaSub()};
function accNm(){var e=$("accNm");if(!e||!AC)return;
 if(!syOn()){e.innerHTML='<label for="nmI">Nombre</label><input id="nmI" value="'+esc(AC.name||"")+'" disabled>';return}
 var g=AC.g||(AC.nk?"":AC.name)||"",now=AC.nk?AC.name:"";
 e.innerHTML='<label for="nmI">Nombre</label><input id="nmI" maxlength="40" autocomplete="nickname" placeholder="'+esc(g)+'" value="'+esc(now)+'">'+
  '<button class="btn" id="nmOk" disabled>Guardar nombre</button>';
 var i=$("nmI"),b=$("nmOk");
 function val(){return i.value.split(/\s+/).filter(Boolean).join(" ")}
 i.oninput=function(){b.disabled=val()==(AC.nk?AC.name:"")};
 i.onkeydown=function(ev){if(ev.key=="Enter"&&!b.disabled)b.click()};
 b.onclick=function(){var n=val();b.disabled=true;
  syPost({nm:n}).then(function(d){if(!d||d.va||!d.who){toast("No se pudo guardar",2500);b.disabled=false;return}
   acWho(d.who);toast("Nombre guardado",1500);accNm()}).catch(function(){toast("No se pudo guardar",2500);b.disabled=false})}}
function vcOn(st){VC=st?{cart:st.cart&&typeof st.cart=="object"?st.cart:{items:[]},pcs:st.pcs&&typeof st.pcs=="object"?st.pcs:{},addr:st.addr&&typeof st.addr=="object"?st.addr:{}}:null;clearTimeout(syT);cartCount();PCS=pcLoad();route(true);if(!VC)syPush()}
osHas=$F.osHas=function(o,k){return!!o&&typeof o=="object"&&Object.prototype.hasOwnProperty.call(o,k)};
osPut=$F.osPut=function(k,v){var c=getCart(),o=c.o&&typeof c.o=="object"?c.o:{};if(!VAS&&!VC)try{localStorage.removeItem(k)}catch(e){}
 if(osHas(o,k)&&o[k]===v)return;o[k]=v;c.o=o;setCart(c)};
vaEnter=$F.vaEnter=function(d){VAS={cart:d.cart&&d.cart.v||{items:[]},pcs:d.pcs&&d.pcs.v||{},addr:d.addr&&d.addr.v||{}};clearTimeout(syT);cartCount();PCS=pcLoad();route(true)};
function syVal(k){return k=="cart"?getCart():k=="pcs"?pcLoad():adGet()}
adGet=$F.adGet=function(){if(COMO)return COMO.addr||{};var o=stGet("addr");return o&&typeof o=="object"?o:{}};
function adSet(o){stSet("addr",o);syMark("addr")}
adAlt=$F.adAlt=function(){var a=adGet(),b=a&&a.alt;return b&&typeof b=="object"&&(b.p||b.m||b.d||gOk(b.g))?b:null};
function shArea(p,m){var A=M.Ship&&M.Ship.areas;return p&&m&&A&&A[p]&&A[p][m]&&typeof A[p][m]=="object"?A[p][m]:null}
function shRg(v,tot){var b=shBulk();function f(p){p=+p||0;if(b.big&&p<b.min)p=b.min;p=p*b.v;if(+M.Ship.free>0&&tot>=+M.Ship.free)p=0;return p}return{lo:f(v[0]),hi:f(v[1]),v:b.v}}
shVar=$F.shVar=function(tot,a){a=a||adGet();var A=shArea(a.p,a.m);if(!A||!Array.isArray(A.v))return null;if(gOk(a.g)&&ptHave(a.g)!==null)return null;
 var R=shRg(A.v,tot);return R.lo!=R.hi||A.p==null?R:null};
function shRgT(R){return R.lo==R.hi?(R.lo?money(R.lo):"Gratis"):money(R.lo)+"–"+String(money(R.hi)).replace("$","")}
shOf=$F.shOf=function(tot,a){a=a||adGet();var A=shArea(a.p,a.m),z=null,G=gOk(a.g)?ptHave(a.g):undefined;
 if(G&&G.price!=null)z={n:G.m||a.m,p:G.price};else if(G)return null;
 if(!z&&A&&Array.isArray(A.v)){var R=shRg(A.v,tot);if(R.lo!=R.hi||A.p==null)return null;return{n:a.m,p:R.lo,v:R.v}}
 if(!z&&A){var rr=a.z?(A.r||[]).filter(function(x){return x[0]===a.z})[0]:null,v=rr?rr[1]:A.p;if(v!=null)z={n:rr?rr[0]:a.m,p:v}}
 if(!z)z=shZones().filter(function(x){return x.n===a.m||x.n===a.p})[0];if(!z)return null;
 var p=+z.p||0,b=shBulk();if(b.big&&p<b.min)p=b.min;p=p*b.v;if(+M.Ship.free>0&&tot>=+M.Ship.free)p=0;return{n:z.n,p:p,v:b.v}};
function shBulk(){var B=(M.Ship&&M.Ship.bulk)||{},S=B.subs||[],R=B.room||{},big=false,sz=[],bins=[];
 getCart().items.forEach(function(i){var p=bySlug[i.productId],q=parseInt(i.qty,10)||0;if(!p||q<=0)return;
  if(S.indexOf(p.SubCategory)>=0)big=true;for(var k=0,r=+R[p.SubCategory]||0;r>0&&k<q;k++)sz.push(r)});
 sz.sort(function(x,y){return y-x});
 sz.forEach(function(r){for(var i=0;i<bins.length;i++)if(bins[i]+r<=100.001){bins[i]+=r;return}bins.push(r)});
 return{big:big,min:+B.min||0,v:Math.max(1,bins.length)}}
function dlSet(pk){try{if(pk)OS.setItem("dlv","pk");else OS.removeItem("dlv")}catch(e){}}
function tvL(){return(M.Ship&&Array.isArray(M.Ship.trips)?M.Ship.trips:[]).filter(function(t){return t&&t.n&&Array.isArray(t.days)&&t.days.length})}
function tvNext(t){var n=etNow();for(var i=0;i<8;i++)if(t.days.indexOf(etDay(i).getDay())>=0&&(i||n<(+t.cut||0)))return i;return null}
function tvFor(a){return a&&a.p&&a.m?tvL().filter(function(t){return t.p==a.p&&t.m==a.m&&t.price!=null})[0]||null:null}
tvPr=$F.tvPr=function(T){var E=T&&tvHave(adGet(),tvSel(T));return E&&E.price!=null?+E.price:+(T&&T.price)||0};
function tvPk(){return tvL().filter(function(t){return t.pk!=null})[0]||null}
function tvMd(){try{return OS.getItem("dlt")||""}catch(e){return""}}
function tvOn(){return tvMd()=="1"}
function tvSet(v){try{if(v&&v!="0")OS.setItem("dlt",String(v));else OS.removeItem("dlt")}catch(e){}}
function tvPkFor(a){var q=tvPk();return q&&a&&a.p&&a.p==q.p?q:null}
tvCur=$F.tvCur=function(tot,pk){var md=tvMd(),a=adGet(),T=pk?null:tvFor(a),Q=pk?null:tvPkFor(a),rg="";
 if(T){var tE=tvHave(a,tvSel(T));if(tE===undefined||(tE&&tE.out))T=null}
 if(T||Q){var s0=shOf(tot,a),v0=s0?null:shVar(tot,a);if(T&&(s0?s0.p<=tvPr(T):v0?v0.lo<=tvPr(T):false))T=null;rg=s0?(s0.p?money(s0.p):"Gratis"):v0?shRgT(v0):"Por definir"}
 return{T:T,Q:Q,A:!!T&&md=="1",K:Q&&md=="2"?Q:null,rg:rg}};
function tvDates(t){var f=tvNext(t),o=[];if(f==null)return o;for(var i=f;i<f+7;i++)o.push(i);return o}
function tvEnd(){return 1200}
function tvLim(a,d){var L=etKey(a)&&TVL[etKey(a)+"/"+d];return L&&L.lo!=null&&L.hi!=null&&L.lo<=L.hi?L:null}
function tvCk(a,s){return etKey(a)+"/tv/"+s.d+"/"+s.a+"/"+s.b}
function tvHave(a,s){var e=etKey(a)&&TVV[tvCk(a,s)];return e&&Date.now()-e.at<3e5?e.d:undefined}
function tvGet(a,s){var k=tvCk(a,s);if(!etKey(a)||!(M.Auth&&M.Auth.url)||s.d==null)return Promise.resolve(null);if(TVQ[k])return TVQ[k];
 var b=gOk(a.g)?{lat:+a.g[0],lon:+a.g[1]}:{p:a.p,m:a.m};b.tv=1;b.d=s.d;if(s.a!=null)b.a=s.a;if(s.b!=null)b.b=s.b;
 return(TVQ[k]=fT(M.Auth.url+"/entrega",{method:"POST",body:JSON.stringify(b)}).then(function(r){return r.ok?r.json():null})
  .then(function(d){delete TVQ[k];if(d&&d.lim)TVL[etKey(a)+"/"+s.d]=d.lim;TVV[k]={at:Date.now(),d:d&&("r" in d)?d:null};return TVV[k].d}).catch(function(){delete TVQ[k];return null}))}
function tvR(r){return etDn(r.d)+", "+(r.b!=null?(r.a!=null?"entre "+etAt(r.a)+" y "+etAt(r.b):"antes de "+etAt(r.b)):"a partir de "+etAt(r.a))}
function tvSel(t){var o=null;try{o=JSON.parse(OS.getItem("tvh")||"null")}catch(e){}o=o&&typeof o=="object"?o:{};var L=tvDates(t),d=null;
 if(o.f){var x=Math.round((new Date(o.f+"T12:00:00")-etDay(0))/864e5);if(L.indexOf(x)>=0)d=x}if(d==null)d=L.length?L[0]:null;
 var A=480,Z=tvEnd(t),k=["a","b","e"].indexOf(o.k)>=0?o.k:"";
 function cl(v,lo,hi,df){v=v==null?NaN:+v;return isFinite(v)&&v>=lo&&v<=hi&&v%15==0?v:Math.max(lo,Math.min(hi,df))}
 var a=k=="a"||k=="e"?cl(o.a,A,Z-15,1080):null,b=k=="b"||k=="e"?cl(o.b,(a!=null?a:A)+15,Z,(a!=null?a:1020)+60):null;
 return{d:d,k:k,a:a,b:b}}
function tvSave(s){try{if(s.d==null)OS.removeItem("tvh");else OS.setItem("tvh",JSON.stringify({f:etIso(etDay(s.d)),k:s.k,a:s.a,b:s.b}))}catch(e){}}
function tvWin(E,s){var L=E&&E.lim,d=etDn(s.d);d=d.charAt(0).toUpperCase()+d.slice(1);
 return L&&L.lo!=null&&L.hi!=null&&L.lo<=L.hi?d+" llega de "+etAt(L.lo)+" a "+etAt(L.hi):d+" no llega"}
tvTxt=$F.tvTxt=function(t,s,w){s=s||tvSel(t);var E=tvHave(adGet(),s);if(E===undefined)return w?"Llega: …":"Llega …";if(E&&E.r)return(w?"Llega: ":"Llega ")+tvR(E.r);
 var q=etAsk(s);return w?"Horario pedido: "+q+" (a coordinar: ¿se puede? "+tvWin(E,s).toLowerCase()+")":s.k?q.charAt(0).toUpperCase()+q.slice(1)+": no tenemos entrega a esa hora":"Ninguno de esos días llega"};
function tvSheet(t){var ov=document.createElement("div"),tch=false,snap=rw();ov.className="adsh";
 function rw(){try{return OS.getItem("tvh")}catch(e){return null}}
 function dirty(){return tch&&rw()!==snap}
 function opts(v,lo,hi){var h="";for(var m=lo;m<=hi;m+=15)h+='<option value="'+m+'"'+(m==v?" selected":"")+">"+etHm(m)+"</option>";return h}
 function draw(){var s=tvSel(t),A=480,Z=tvEnd(t),days=tvDates(t).map(function(i){var nm=etDn(i).replace(/^el /,"");return'<option value="'+i+'"'+(i==s.d?" selected":"")+">"+nm.charAt(0).toUpperCase()+nm.slice(1)+"</option>"}).join("");
  var K=[["","Lo antes posible"],["b","Antes de"],["a","Después de"],["e","Entre"]].map(function(x){return'<button type="button" data-k="'+x[0]+'" class="'+(s.k==x[0]?"on":"")+'" aria-pressed="'+(s.k==x[0])+'">'+x[1]+"</button>"}).join("");
  


  var L=tvLim(adGet(),s.d);
  var E=tvHave(adGet(),s);if(E===undefined)tvGet(adGet(),s).then(function(){if(ov.parentNode)draw()});
  var RR=E===undefined?'<p class="etr etw">Calculando…</p>':E&&E.r?'<p class="etr">'+IC.clock+"<span>"+(E.r.d>s.d?"Ese día no da tiempo. ":"")+"Llega <b>"+esc(tvR(E.r))+"</b></span></p>":
   (s.k?'<p class="etr etd">'+IC.wa+"<span><b>"+esc(etAsk(s).charAt(0).toUpperCase()+etAsk(s).slice(1))+"</b>: no tenemos entrega a esa hora. Elige otro horario o"+
    ' <a href="'+waUrl("Hola, ¿pueden entregarme un pedido "+etAsk(s)+"?")+'" target="_blank" rel="noopener">escríbenos por WhatsApp</a> para ver si se puede.</span></p>':
    '<p class="etr etd">'+IC.clock+"<span>Ninguno de esos días llega</span></p>");
  var T=s.k=="b"?'<div class="ettm"><select data-t="b" aria-label="Antes de">'+opts(s.b,A+15,Z)+"</select></div>":
   s.k=="a"?'<div class="ettm"><select data-t="a" aria-label="Después de">'+opts(s.a,A,Z-15)+"</select></div>":
   s.k=="e"?'<div class="ettm"><select data-t="a" aria-label="Desde">'+opts(s.a,A,Z-15)+'</select><span>y</span><select data-t="b" aria-label="Hasta">'+opts(s.b,s.a+15,Z)+"</select></div>":"";
  ov.innerHTML='<div class="adbx" role="dialog" aria-modal="true" aria-label="Horario de entrega"><div class="adhd"><b>Horario de entrega</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+"</button></div>"+
   '<div class="etg"><small>Día</small><select data-t="d" aria-label="Día">'+days+"</select></div>"+
   '<div class="etg"><small>Hora'+(L?" · ese día llega de "+etHm(L.lo)+" a "+etHm(L.hi):"")+'</small><div class="etk">'+K+"</div>"+T+"</div>"+
   RR+
   '<div class="adft"><button type="button" class="btn etok" data-ok>Listo</button></div></div>'}
 function close(keep){if(!keep&&dirty())try{if(snap==null)OS.removeItem("tvh");else OS.setItem("tvh",snap)}catch(e){}
  ov.remove();document.removeEventListener("keydown",key,true);document.body.classList.remove("adon");cartView()}
 function nag(){var b=ov.querySelector(".etok");if(!b)return;b.classList.remove("nag");void b.offsetWidth;b.classList.add("nag")}
 function key(ev){if(ev.key=="Escape"&&!document.querySelector(".nsov")&&ov===etTop()){ev.stopPropagation();close()}}
 ov.onchange=function(ev){var k=ev.target.getAttribute&&ev.target.getAttribute("data-t");if(!k)return;tch=true;var s=tvSel(t);s[k]=+ev.target.value;
  if(s.k=="e"&&s.b<=s.a)s.b=Math.min(tvEnd(t),s.a+60);tvSave(s);draw()};
 ov.onclick=function(ev){var b=ev.target.closest&&ev.target.closest("[data-k]");
  if(b){var s=tvSel(t),k=b.getAttribute("data-k");if(k!=s.k){tch=true;s.k=k;s.a=k=="a"||k=="e"?1080:null;s.b=k=="b"||k=="e"?1140:null;tvSave(s);draw()}return}
  if(ev.target.closest&&ev.target.closest(".etok"))close(true);else if(ev.target.closest&&ev.target.closest(".adcl"))close();
  else if(ev.target===ov){if(dirty())nag();else close()}};
 document.addEventListener("keydown",key,true);draw();document.body.appendChild(ov);document.body.classList.add("adon")}
tvWhen=$F.tvWhen=function(t,m){var d=tvNext(t);return d==null?"":etDn(d)+", a partir de "+etAt(+m||0)};
function shNote(p){if(!p||!M.Ship||!M.Ship.prov||!Object.keys(M.Ship.prov).length)return"";var v=M.Ship.prov[p];
 return v==1?"":v==2?"Entregas en "+p+": solo a veces, se confirma con el pedido":"Por ahora no hacemos entregas en "+p}
function buyDay(s){var p=String(s||"").split("-");return +p[2]+" de "+BUYM[+p[1]-1]+(+p[0]!=new Date().getFullYear()?" de "+p[0]:"")}
function buySvcs(b){return(b.svcs||[]).map(function(s){var ic=BUYS[s.svc]||BUYS.montaje;return'<div class="bln bsv"><span class="bim"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic+'</svg></span><span class="bnm">'+esc(s.name)+'</span>'+(s.price!=null?'<span class="bpr">'+money(s.price)+'</span>':'')+'</div>'}).join("")}
function buyLines(b,as){return b.lines.map(function(l){var p=l.slug&&bySlug[l.slug],k=l.d+"/"+l.pid;
  var im=p?'<img src="'+esc(thumb(p))+'" alt="" loading="lazy">':BUYT[k]?'<img src="'+BUYT[k]+'" alt="">':
   "<i"+(l.img?' data-bd="'+l.d+'" data-bp="'+l.pid+'"'+(as?' data-ba="'+esc(as)+'"':""):"")+"></i>";
  var nm=esc(l.name);
  return'<div class="bln"><span class="bim">'+im+'</span><span class="bnm">'+(p?'<a data-nav href="./?p='+encodeURIComponent(l.slug)+'">'+nm+"</a>":nm)+
   (l.qty!=1?"<small>"+l.qty+" × "+money(l.price)+"</small>":"")+'</span><span class="bpr">'+money(l.price*l.qty)+"</span></div>"}).join("")+buySvcs(b)}
function buyCard(e,as){var g=e.type=="garantia",n=g?0:e.lines.reduce(function(a,l){return a+(+l.qty||0)},0);
 var body=g?(e.back?'<p class="bsub">Devolviste</p>'+buyLines(e.back,as):"")+(e.out?'<p class="bsub">Te llevaste</p>'+buyLines(e.out,as):""):buyLines(e,as);
 var tag=g?'<span class="btag">Garantía</span>':e.type=="devolucion"?'<span class="btag">Devolución</span>':"";
 return'<div class="bcard"><div class="bchd"><div class="bhw"><b>'+buyDay(e.day)+"</b>"+tag+"<small>"+(g?"Cambio en garantía":n==1?"1 artículo":n+" artículos")+"</small></div>"+
  (g?"":'<div class="bmt"><small>'+(e.type=="devolucion"?"Devuelto":"Total")+"</small><b>"+money(e.paid!=null?e.paid:e.total)+"</b></div>")+"</div>"+body+"</div>"}
function buyImgs(el){if(!window.IntersectionObserver)return;var io=new IntersectionObserver(function(xs){xs.forEach(function(x){if(!x.isIntersecting)return;var i=x.target;io.unobserve(i);
  var k=i.getAttribute("data-bd")+"/"+i.getAttribute("data-bp");
  fT(M.Auth.url+"/cmt",{method:"POST",body:JSON.stringify({t:AC&&AC.t,d:i.getAttribute("data-bd"),p:i.getAttribute("data-bp"),as:i.getAttribute("data-ba")||undefined})})
   .then(function(r){return r.ok?r.blob():null}).then(function(b){if(!b||!i.isConnected)return;BUYT[k]=URL.createObjectURL(b);var g=document.createElement("img");g.alt="";g.src=BUYT[k];i.replaceWith(g)}).catch(function(){})})},{rootMargin:"300px"});
 [].forEach.call(el.querySelectorAll("[data-bd]"),function(x){io.observe(x)})}
function accBuy(){var e=$("accBuy");if(!e||!AC||!M.Auth||!M.Auth.url)return;var as=COMO?COMO.id:"";
 e.innerHTML='<p class="bnote">Cargando…</p>';
 fT(M.Auth.url+"/compras",{method:"POST",body:JSON.stringify({t:AC.t,as:as||undefined})}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!e.isConnected)return;
  if(!d||d.off||!d.events){e.innerHTML='<p class="bnote">Todavía no está disponible.</p>';return}
  var h=d.as!==undefined?'<p class="bwho">Así lo ve '+esc(d.as||"el cliente")+(d.on?"":" · aún no está encendido para los clientes")+"</p>":d.on?"":'<p class="bwho">Solo lo ve el equipo: aún no está encendido para los clientes</p>';
  


   
  var n=(d.nums||[]).map(function(p){p=String(p).replace(/\D/g,"").slice(-8);return p.length==8?p.slice(0,2)+" "+p.slice(2):p}),
   nbox=n.length?'<div class="box bnum"><p>'+(n.length>1?"Buscamos tus compras por tus números":"Buscamos tus compras por tu número")+"</p>"+
    n.map(function(x){return"<b>"+esc(x)+"</b>"}).join("")+(d.as===undefined&&M.Cell>0?'<a class="blk" data-nav href="./?cuenta=whatsapp">¿Compraste con otro número? Añádelo</a>':"")+"</div>":"";
  function frame(main,side){e.innerHTML=h+main;var sd=$("buySide");if(sd)sd.innerHTML=side}
  if(!d.events.length){
   frame('<div class="bempty"><div class="ico">'+IC.rcp+"</div>"+(d.as!==undefined?"<h2>Este cliente no tiene compras</h2>":
    !d.phones&&M.Cell>0?"<h2>Confirma tu número</h2><p>Tus compras se buscan por tu número de celular. Se confirma con un mensaje de WhatsApp.</p>"+
     '<a class="btn" data-nav href="./?cuenta=whatsapp">Confirmar mi número</a>':
    "<h2>Aún no tienes compras</h2><p>Cuando compres, aquí verás tus compras.</p>")+"</div>",nbox);return}
  var s=d.summary,mo=[],cur="";
  d.events.forEach(function(x){var m=BUYM[+x.day.slice(5,7)-1]+" "+x.day.slice(0,4);if(m!=cur){mo.push([m,[]]);cur=m}mo[mo.length-1][1].push(x)});
  frame(mo.map(function(m){return'<p class="acap bmon">'+m[0]+"</p>"+m[1].map(function(x){return buyCard(x,as)}).join("")}).join(""),
   '<div class="bsum"><div><b>'+s.buys+"</b><span>"+(s.buys==1?"compra":"compras")+"</span></div>"+(s.garantias?"<div><b>"+s.garantias+"</b><span>"+(s.garantias==1?"garantía":"garantías")+"</span></div>":"")+"</div>"+nbox);
  buyImgs(e)}).catch(function(){if(e.isConnected)e.innerHTML='<p class="bnote">No se pudo cargar. Revisa la conexión.</p>'})}
comoExit=$F.comoExit=function(){COMO=null;try{sessionStorage.removeItem("como")}catch(e){}location.href=location.pathname+"?cuenta"};
comoBar=$F.comoBar=function(){var b=$("comoBar");if(!COMO){if(b)b.remove();return}
 if(!b){b=document.createElement("div");b.id="comoBar";document.body.appendChild(b)}
 b.innerHTML="<span>Viendo como <b>"+esc(COMO.name||"…")+"</b>"+(COMO.ok&&!COMO.linked?" · sin cuenta en el catálogo":"")+'</span><button type="button">Salir</button>';
 b.querySelector("button").onclick=comoExit};
function gKey(g){return(+g[0]).toFixed(4)+","+(+g[1]).toFixed(4)}
function ptHave(g){return gOk(g)?PTV[gKey(g)]:undefined}
function ptGet(g){var k=gKey(g);if(PTV[k])return Promise.resolve(PTV[k]);if(PTQ[k])return PTQ[k];
 if(!M.Auth||!M.Auth.url)return Promise.resolve(null);
 return(PTQ[k]=fT(M.Auth.url+"/envio",{method:"POST",body:JSON.stringify({lat:+g[0],lon:+g[1]})}).then(function(r){return r.ok?r.json():null})
  .then(function(d){delete PTQ[k];PTV[k]=d&&!d.error?d:null;return PTV[k]}).catch(function(){delete PTQ[k];PTV[k]=null;return null}))}
function etDay(i){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+i);return d}
function etIso(d){return d.getFullYear()+"-"+(d.getMonth()<9?"0":"")+(d.getMonth()+1)+"-"+(d.getDate()<10?"0":"")+d.getDate()}
function etNow(){var d=new Date();return d.getHours()*60+d.getMinutes()}
function etLate(){return etNow()>=1185}
etSel=$F.etSel=function(){var o=null;try{o=JSON.parse(OS.getItem("eta2")||"null")}catch(e){}o=o&&typeof o=="object"?o:{};
 var d=0;if(o.f){var x=new Date(o.f+"T12:00:00");d=Math.round((x-etDay(0))/864e5);if(!(d>=0))o={},d=0}
 var k=["b","a","e"].indexOf(o.k)>=0?o.k:"",a=+o.a,b=+o.b;
 

 if(!d&&k&&(etLate()||k!="a"&&isFinite(b)&&b<=etNow()))return{d:etLate()?1:0,k:"",a:null,b:null,x:null};
 if(!d&&etLate())d=1;
 var x=o.x&&typeof o.x=="object"&&["b","a","e"].indexOf(o.x.k)>=0?o.x:null,X=null;
  
 if(x){var xa=x.a==null?NaN:+x.a,xb=x.b==null?NaN:+x.b;X={k:x.k,a:x.k=="a"||x.k=="e"?(isFinite(xa)?xa:null):null,b:x.k=="b"||x.k=="e"?(isFinite(xb)?xb:null):null}}
 var P={d:isFinite(d)?Math.min(d,13):0,k:k,a:k=="a"||k=="e"?(isFinite(a)?a:720):null,b:k=="b"||k=="e"?(isFinite(b)?b:840):null,x:X};
 

 if(X&&k){if(X.k=="e"||X.k==k)X={k:k=="a"?"b":"a",a:null,b:null};
  if(X.k=="a")X.a=Math.min(1185,Math.max(P.b,X.a==null?P.b:X.a));else X.b=Math.max(495,Math.min(P.a,X.b==null?P.a:X.b));
  if(X.k=="a"?P.b>1185:P.a<495)X=null;P.x=X}
 return P};
function etSave(s){try{if(!s.d&&!s.k&&!s.x)OS.removeItem("eta2");else OS.setItem("eta2",JSON.stringify({f:etIso(etDay(s.d)),k:s.k,a:s.a,b:s.b,x:s.x||undefined}))}catch(e){}}
function etKey(a){return gOk(a.g)?gKey(a.g):a.p&&a.m?a.p+"|"+a.m:""}
function etMnt(){var m=mtSel();return m?m.p:0}
function etCk(a,s){return etKey(a)+"/"+s.d+"/"+s.a+"/"+s.b+"/"+etMnt()}
function etHave(a,s){s=s||etSel();var e=etKey(a)&&ETV[etCk(a,s)];if(!(e&&Date.now()-e.at<3e5))return undefined;var d=e.d;
  
 if(d&&d.rd&&(!d.r||d.r.d>s.d))d=Object.assign({},d,{r:d.rd,dif:1});
  
 return d&&d.r&&d.lim&&s.k=="e"&&s.b>d.lim.a+15?Object.assign({},d,{r:null}):d}
function etGet(a,s){s=s||etSel();var k=etCk(a,s);if(!etKey(a)||!(M.Auth&&M.Auth.url))return Promise.resolve(null);if(ETQ[k])return ETQ[k];
 var b=gOk(a.g)?{lat:+a.g[0],lon:+a.g[1]}:{p:a.p,m:a.m};b.d=s.d;if(s.a!=null)b.a=s.a;if(s.b!=null)b.b=s.b;if(etMnt())b.mnt=etMnt();
 return(ETQ[k]=fT(M.Auth.url+"/entrega",{method:"POST",body:JSON.stringify(b)}).then(function(r){return r.ok?r.json():null})
  .then(function(d){delete ETQ[k];ETV[k]={at:Date.now(),d:d&&"r" in d?d:null};return ETV[k].d}).catch(function(){delete ETQ[k];return null}))}
function etS2(s){return{d:s.d,k:s.x.k,a:s.x.a,b:s.x.b}}
function etOut(a){var q=gOk(a.g)?ptHave(a.g):undefined;return!!(q&&q.price==null)}
etDest=$F.etDest=function(){var a=adGet(),s=etSel(),E=etKey(a)?etHave(a,s):null,D={a:a,s:s,E:E,i:0};if(!etOn(s))return D;
 var b=adAlt(),s2=etS2(s),E2=etKey(b)&&!etOut(b)?etHave(b,s2):null;
 function ok(X,q){return X&&X.r&&X.r.d==q.d&&!etDif(X,q)}
 if(ok(E,s))return D;if(E===undefined||E2===undefined||(gOk(b.g)&&ptHave(b.g)===undefined)){D.E=undefined;return D}
 var B={a:b,s:s2,E:E2,i:1};if(ok(E2,s2))return B;
 function t(X){return X&&X.r?X.r.d*1e4+(X.r.a!=null?X.r.a:X.r.b!=null?X.r.b:0):1e9}
 return t(E2)<t(E)?B:D};
function etNeed(){var s=etSel(),a=adGet(),P=[];if(etKey(a)&&etHave(a,s)===undefined)P.push(function(){return etGet(a,s)});
 if(etOn(s)){var b=adAlt(),s2=etS2(s);if(gOk(b.g)&&ptHave(b.g)===undefined)P.push(function(){return ptGet(b.g)});
  else if(etKey(b)&&!etOut(b)&&etHave(b,s2)===undefined)P.push(function(){return etGet(b,s2)})}return P}
function etLoad(cb){var P=etNeed(),n=P.length;if(n)Promise.all(P.map(function(f){return f()})).then(function(){if(etNeed().length<n)cb()});return n}
function adNm(a){return a&&(a.z||a.m||a.p||(a.d?a.d.split(/[,\n]/)[0].slice(0,40):""))||"la otra dirección"}
function etTop(){var L=document.querySelectorAll(".adsh");return L[L.length-1]}
function etHm(m){var h=Math.floor(m/60),i=m%60,a=h<12?"AM":"PM";h=h%12||12;return h+":"+(i<10?"0":"")+i+" "+a}
function etAt(m){return(Math.floor(m/60)%12==1?"la ":"las ")+etHm(m)}
etDn=$F.etDn=function(i){if(i==0)return"hoy";if(i==1)return"mañana";var d=etDay(i);
 return"el "+["dom","lun","mar","mié","jue","vie","sáb"][d.getDay()]+" "+d.getDate()+" "+["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"][d.getMonth()]};
etWin=$F.etWin=function(a,b){return a!=null&&b!=null?"entre "+etAt(a)+" y "+etAt(b):a!=null?"después de "+etAt(a):b!=null?"antes de "+etAt(b):""};
function etNar(s){return s.k=="e"&&s.b-s.a<ET_MIN}
etDif=$F.etDif=function(E,s){return!!(E&&s.k&&!E.r||E&&E.r&&(E.dif||E.r.t||etNar(s)||"x" in E&&(s.k=="b"&&(E.x==null||s.b<E.x)||s.k=="e"&&E.x==null)))};
function etSheet(ad){var ov=document.createElement("div"),LH=null,LX=null,tch=false,snap=etRw();ov.className="adsh";
 function etRw(){try{return OS.getItem("eta2")}catch(e){return null}}
 function dirty(){return tch&&etRw()!==snap}
  
 

 

 function tOpt(v,lo,hi,t,L,X){var h="";for(var m=lo;m<=hi;m+=15){var n=L&&(t=="b"||t=="h"?m<L.b:m>L.a)||t=="h"&&L&&m>L.a+15||t!="a"&&X!=null&&m<X?ET_TAG:"";
  h+='<option value="'+m+'"'+(m==v?" selected":"")+(n?' data-n="'+n+'"':"")+">"+etHm(m)+"</option>"}return h}
 




 function tSel(dt,lb,v,lo,hi,t,L,X){var H={},hs=[],o=document.createElement("div");o.innerHTML="<select>"+tOpt(v,lo,hi,t,L,X)+"</select>";
  [].forEach.call(o.firstChild.options,function(p){var m=+p.value,h=Math.floor(m/60);if(!H[h]){H[h]=[];hs.push(h)}H[h].push([m,p.getAttribute("data-n")])});
  if(!hs.length)return"";var ch=Math.floor(v/60);if(!H[ch])ch=v<lo?hs[0]:hs[hs.length-1];
  function q(n){return n?' data-n="'+n+'"':""}
  var hh="";hs.forEach(function(h){var M=H[h],b=M[0];
   M.forEach(function(x){if(Math.abs(x[0]%60-v%60)<Math.abs(b[0]%60-v%60))b=x});
   hh+='<option value="'+(h==ch?v:b[0])+'"'+(h==ch?" selected":"")+q(M.every(function(x){return x[1]})?ET_TAG:"")+">"+(h%12||12)+" "+(h<12?"AM":"PM")+"</option>"});
  var mm=H[ch].map(function(x){var i=x[0]%60;return'<option value="'+x[0]+'"'+(x[0]==v?" selected":"")+q(x[1])+">"+(i<10?"0":"")+i+"</option>"}).join("");
  return'<div class="etpr" data-p="'+dt+'"><button type="button" class="nsel ettb" aria-label="'+lb+'"><span>'+etHm(v)+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>'+
   '<select data-t="'+dt+'" data-q="h" aria-label="'+lb+'">'+hh+'</select><select data-t="'+dt+'" data-q="m" aria-label="'+lb+', minutos">'+mm+"</select></div>"}
 function draw(){var s=etSel(),E=etHave(ad),L=E&&E.lim,days="",i,LO=480,HI=1200;
   
  if(E){LH=E.h;LX={d:s.d,x:E.x}}var mn=!s.d&&LH!=null&&LH<=HI-15?LH:0;
  if(mn&&s.k&&((s.k!="a"&&s.b<mn)||(s.k!="b"&&s.a<mn))){if(s.k=="b")s.b=LX&&LX.d==s.d&&LX.x!=null?Math.max(mn,LX.x):mn;
   else{s.a=Math.max(s.a,mn);if(s.k=="e"&&s.b<=s.a)s.b=Math.min(HI,s.a+60)}etSave(s);if(!tch)snap=etRw();E=etHave(ad);L=E&&E.lim}
   
  

  

  var TA=Math.max(LO,mn,Math.min(HI-15,LX&&LX.d==s.d&&LX.x!=null?LX.x:L&&L.b!=null?L.b:0));if(s.k&&s.k!="b"&&s.a<TA){s.a=TA;if(s.k=="e"&&s.b<=s.a)s.b=Math.min(HI,s.a+60);etSave(s);if(!tch)snap=etRw();E=etHave(ad);L=E&&E.lim}
  var TB=L&&L.a!=null?L.a:HI,TC=Math.max(TB,s.k=="e"?s.a+15:Math.max(LO+15,mn));if(s.k&&s.k!="a"&&s.b>TC){s.b=TC;etSave(s);if(!tch)snap=etRw();E=etHave(ad);L=E&&E.lim}
  var X=LX&&LX.d==s.d?(LX.x==null?1e9:LX.x):null;  for(i=etLate()?1:0;i<7;i++){var nm=etDn(i).replace(/^el /,"");days+='<option value="'+i+'"'+(i==s.d?" selected":"")+">"+nm.charAt(0).toUpperCase()+nm.slice(1)+"</option>"}
  var K=[["","Lo antes posible"],["b","Antes de"],["a","Después de"],["e","Entre"]].map(function(x){return'<button type="button" data-k="'+x[0]+'" class="'+(s.k==x[0]?"on":"")+'" aria-pressed="'+(s.k==x[0])+'">'+x[1]+"</button>"}).join("");
  var T=s.k=="b"?'<div class="ettm">'+tSel("b","Antes de",s.b,Math.max(LO+15,mn),Math.max(TB,LO+15,mn),"b",L,X)+"</div>":
   s.k=="a"?'<div class="ettm">'+tSel("a","Después de",s.a,TA,HI-15,"a",L)+"</div>":
   s.k=="e"?'<div class="ettm">'+tSel("a","Desde",s.a,TA,HI-15,"a",L)+'<span>y</span>'+tSel("b","Hasta",s.b,s.a+15,Math.max(TB,s.a+15),"h",L,s.a+ET_MIN)+"</div>":"";
  var eQ=etAsk(s);eQ=eQ.charAt(0).toUpperCase()+eQ.slice(1);
  var R=E===undefined?'<p class="etr etw">Calculando…</p>':
   etDif(E,s)?'<p class="etr etd">'+IC.wa+"<span>"+(!s.k?"Puede llegar <b>"+esc(etTxt(E.r))+"</b> si lo coordinamos contigo.":"<b>"+esc(eQ)+"</b>: "+(etNar(s)?"una franja tan corta la":"ese horario lo")+" coordinamos contigo.")+
    ' <a href="'+waUrl("Hola, ¿pueden entregarme un pedido "+etAsk(s)+"?")+'" target="_blank" rel="noopener">Escríbenos por WhatsApp</a> y buscamos cómo llegarte.</span></p>':
   !E||!E.r?'<p class="etr etd">'+IC.clock+"<span>Con ese horario la entrega se acuerda con el pedido</span></p>":
   '<p class="etr">'+IC.clock+"<span>"+(E.r.d>s.d?"Ese día no da tiempo. ":"")+"Llega <b>"+esc(etTxt(E.r))+"</b></span></p>";
   
  var XB="",XA="",xb=adAlt();
  




  var E2=s.k&&s.x&&xb&&etKey(xb)&&!etOut(xb)?etHave(xb,etS2(s)):null,L2=E2&&E2.lim,XR={};
  if(s.k){if(s.k!="b"){var r0=Math.max(LO+15,mn),r1=Math.min(s.a,L2&&L2.a!=null?Math.max(L2.a,r0):HI);if(r0<=r1)XR.b=[r0,r1]}
   if(s.k!="a"){var r2=Math.max(LO,mn,s.b);if(r2<=HI-15)XR.a=[r2,HI-15]}}
  var XK=["b","a"].filter(function(k){return XR[k]});
  if(s.k&&s.x){var x0=JSON.stringify(s.x),x=s.x;if(!XK.length)s.x=null;else{if(!XR[x.k])x={k:XK[0],a:null,b:null};var xr=XR[x.k];
    if(x.k=="a")x={k:"a",a:Math.min(xr[1],Math.max(xr[0],x.a==null?xr[0]:x.a)),b:null};else x={k:"b",a:null,b:Math.min(xr[1],Math.max(xr[0],x.b==null?xr[1]:x.b))};s.x=x}
   if(JSON.stringify(s.x)!==x0){etSave(s);if(!tch)snap=etRw()}}
  var xs=s.x;
   
  if(s.k&&!xs&&XK.length)XA='<button type="button" class="czch etxa" data-x="1">¿A otra hora estás en otra dirección?</button>';
  else if(s.k&&xs){var NM={b:"Antes de",a:"Después de"},xv=xs.k=="a"?xs.a:xs.b,
    K2=XK.length>1?'<div class="etk">'+XK.map(function(k){return'<button type="button" data-k2="'+k+'" class="'+(xs.k==k?"on":"")+'" aria-pressed="'+(xs.k==k)+'">'+NM[k]+"</button>"}).join("")+"</div>":"",
    T2='<div class="ettm">'+(XK.length>1?"":"<span>"+NM[xs.k].toLowerCase()+"</span>")+tSel("x"+xs.k,NM[xs.k],xv,XR[xs.k][0],XR[xs.k][1],xs.k,L2,xs.k=="b"&&E2&&"x" in E2?(E2.x==null?1e9:E2.x):null)+"</div>";
   XB='<div class="etx"><div class="etxh"><small>Si no, en otra dirección</small><button type="button" class="etxq" data-x="0" aria-label="Quitar la otra dirección" title="Quitar">'+IC.x+"</button></div>"+
    K2+T2+(xb?'<div class="etxd">'+IC.pin+'<span class="adpt"><b>'+esc(adNm(xb))+"</b>"+(xb.d?"<small>"+esc(xb.d)+"</small>":"")+
    '<button type="button" class="czch" data-xa>Cambiar</button></span></div>':'<button type="button" class="czch" data-xa>Añadir la otra dirección</button>')+"</div>";
   if(xb){var D=etDest(),dE=D.E,dS=D.s,nm=" · "+esc(adNm(D.a));
    R=dE===undefined?'<p class="etr etw">Calculando…</p>':
     etDif(dE,dS)?'<p class="etr etd">'+IC.wa+'<span>Esos horarios los coordinamos contigo. <a href="'+waUrl("Hola, ¿pueden entregarme un pedido "+etAsk(s)+", o si no "+etWin(xs.a,xs.b)+" en otra dirección?")+
      '" target="_blank" rel="noopener">Escríbenos por WhatsApp</a> y buscamos cómo llegarte.</span></p>':
     !dE||!dE.r?'<p class="etr etd">'+IC.clock+"<span>Con esos horarios la entrega se acuerda con el pedido</span></p>":
     '<p class="etr">'+IC.clock+"<span>"+(dE.r.d>s.d?"Ese día no da tiempo. ":"")+"Llega <b>"+esc(etTxt(dE.r))+"</b>"+nm+"</span></p>";
    if(dE===undefined)etLoad(function(){later()})}}
  ov.innerHTML='<div class="adbx" role="dialog" aria-modal="true" aria-label="Horario de entrega"><div class="adhd"><b>Horario de entrega</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+"</button></div>"+
   '<div class="etg"><small>Día</small><select data-t="d" aria-label="Día">'+days+"</select></div>"+
   '<div class="etg"><small>Hora</small><div class="etk">'+K+"</div>"+T+"</div>"+XB+R+XA+
   '<div class="adft"><button type="button" class="btn etok">Listo</button></div></div>';
  if(E===undefined)etGet(ad).then(function(){later()})}
 

 function later(){if(!ov.parentNode)return;if(document.querySelector(".nsov"))setTimeout(later,250);else draw()}
 function close(keep){if(!keep&&dirty())try{if(snap==null)OS.removeItem("eta2");else OS.setItem("eta2",snap)}catch(e){}
  ov.remove();document.removeEventListener("keydown",key,true);document.body.classList.remove("adon");cartView()}
  
 function nag(){var b=ov.querySelector(".etok");if(!b)return;b.classList.remove("nag");void b.offsetWidth;b.classList.add("nag")}
 function key(ev){if(ev.key=="Escape"&&!document.querySelector(".nsov")&&ov===etTop()){ev.stopPropagation();close()}}
 ov.onchange=function(ev){var t=ev.target.getAttribute&&ev.target.getAttribute("data-t");if(!t)return;tch=true;
  if(ev.target.getAttribute("data-q")=="h")setTimeout(function(){var m=ov.querySelector('.etpr[data-p="'+t+'"] select[data-q="m"]');if(m&&m._nsel&&ov.parentNode)m._nsel.click()},0);var s=etSel(),v=+ev.target.value;
  if(t=="xa"||t=="xb"){if(!s.x)return;s.x[t.slice(1)]=v;if(s.x.k=="e"&&s.x.b<=s.x.a)s.x.b=Math.min(1200,s.x.a+60);etSave(s);draw();return}
  if(t=="d")s.d=v;else s[t]=v;if(s.k=="e"&&s.b<=s.a)s.b=Math.min(1200,s.a+60);etSave(s);draw()};
 ov.onclick=function(ev){var tb=ev.target.closest&&ev.target.closest(".ettb");if(tb){var hq=tb.parentNode.querySelector('select[data-q="h"]');if(hq&&hq._nsel)hq._nsel.click();return}
  var c=ev.target.closest&&ev.target.closest("[data-x],[data-k2],[data-xa]");
  if(c){var s=etSel();if(c.hasAttribute("data-xa")){adSheet(1,draw);return}tch=true;
    
   if(c.hasAttribute("data-x")){s.x=c.getAttribute("data-x")=="1"?{k:s.k=="a"?"b":"a",a:null,b:null}:null;etSave(s);draw();if(s.x&&!adAlt())adSheet(1,draw);return}
   var k2=c.getAttribute("data-k2");if(s.x&&k2!=s.x.k){s.x={k:k2,a:null,b:null};etSave(s);draw()}return}
  var b=ev.target.closest&&ev.target.closest("[data-k]");
  if(b){var s=etSel(),k=b.getAttribute("data-k");if(k!=s.k){tch=true;s.k=k;if(k&&!s.d&&etLate())s.d=1;
    
   var f=s.d?0:Math.max(LH!=null?LH:0,Math.ceil((etNow()+1)/15)*15+15),ea=Math.min(1185,Math.max(720,f));
   s.a=k=="a"?Math.max(960,Math.min(1185,f)):k=="e"?ea:null;s.b=k=="b"?Math.min(1200,Math.max(720,f)):k=="e"?Math.min(1200,Math.max(840,ea+60)):null;etSave(s);draw()}return}
  if(ev.target.closest&&ev.target.closest(".etok"))close(true);else if(ev.target.closest&&ev.target.closest(".adcl"))close();
  else if(ev.target===ov){if(dirty())nag();else close()}};
 document.addEventListener("keydown",key,true);draw();document.body.appendChild(ov);document.body.classList.add("adon")}
gLink=$F.gLink=function(g){return"https://www.google.com/maps?q="+(+g[0]).toFixed(5)+","+(+g[1]).toFixed(5)};
function mapLib(){if(window.L)return Promise.resolve(window.L);if(MLB)return MLB;var b="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";
 var c=document.createElement("link");c.rel="stylesheet";c.href=b+"leaflet.min.css";document.head.appendChild(c);
 return(MLB=new Promise(function(ok,ko){var s=document.createElement("script");s.src=b+"leaflet.min.js";s.onload=function(){ok(window.L)};
  s.onerror=function(){MLB=null;ko()};document.head.appendChild(s)}))}
function accAd(){var e=$("accAd");if(e&&AC)adForm(e,{})}
function adForm(e,opt){var ro=!!COMO,dis=ro?" disabled":"",X=opt.alt?1:0,A0=ro?(COMO.addr||{}):adGet(),a=X?(A0.alt&&typeof A0.alt=="object"?A0.alt:{}):A0,G=(M.Ship&&M.Ship.geo)||{},P=Object.keys(G),
  pt=!ro&&M.Auth&&M.Auth.url,g=gOk(a.g)?[+a.g[0],+a.g[1]]:null,map=null,mk=null,
   
  DP=!ro&&!a.p&&!a.m&&!g&&G["La Habana"]?"La Habana":"",ap=a.p||DP;
 function q(s){return e.querySelector(s)}
  
 function opN(x,p){var S=M.Ship||{},V=S.prov||{},A=S.areas;if(!Object.keys(V).length)return"";
  if(!p)return V[x]==2?"Solo a veces":V[x]?"":"Sin servicio por ahora";
  if(!V[p]||!A||!A[p])return"";var z=shArea(p,x);return!z||(z.p==null&&!z.v&&!(z.r||[]).some(function(r){return r[1]!=null}))?"Sin servicio por ahora":""}
  
 function op(L,cur,p){if(cur&&L.indexOf(cur)<0)L=L.concat([cur]);var h='<option value="">'+(ro?"":"Elegir")+"</option>",Y=[],N=[];
  function o(x,n){return"<option"+(x===cur?" selected":"")+(n?' data-n="'+esc(n)+'"':"")+">"+esc(x)+"</option>"}
  L.forEach(function(x){var n=ro?"":opN(x,p);(n=="Sin servicio por ahora"?N:Y).push(o(x,n=="Solo a veces"?n:""))});
  return h+(N.length&&Y.length?'<optgroup label="Con entrega">'+Y.join("")+'</optgroup><optgroup label="Sin servicio por ahora">'+N.join("")+"</optgroup>":Y.concat(N).join(""))}
 function zw(p,m,z){var A=shArea(p,m);if(!A||!A.r||!A.r.length)return"";var L=A.r.map(function(x){return x[0]});if(z&&L.indexOf(z)<0)L=L.concat([z]);
  return'<label>Reparto</label><select data-ad="z"'+dis+'><option value="">'+(ro?"":"Otro, o no sé")+"</option>"+L.map(function(x){return"<option"+(x===z?" selected":"")+">"+esc(x)+"</option>"}).join("")+"</select>"}
 e.innerHTML=(pt||(ro&&g)?'<label>Ubicación</label>'+(ro?"":'<div class="adpb"><button type="button" class="adb" data-gps>'+IC.gps+'Usar mi ubicación</button><button type="button" class="adb" data-map>'+IC.map+"Elegir en el mapa</button></div>"+
   

   

   '<div class="adsr"><div class="adsi adsq"><input type="search" data-sq enterkeyhint="search" maxlength="300" autocomplete="off" placeholder="Ej. 23 / C y D, Vedado" aria-label="Buscar la dirección">'+
   '<button type="button" class="adb" data-srb aria-label="Buscar">'+IC.search+"</button></div>"+'<div class="adsl" hidden></div></div>')+
   '<div class="admap" hidden></div><div class="adps" hidden></div>':"")+
  (P.length?'<label>Provincia</label><select data-ad="p" data-find'+dis+">"+op(P,ap)+'</select><p class="an" data-ad="n">'+esc(shNote(ap))+
   '</p><label>Municipio</label><select data-ad="m" data-find'+dis+">"+op(G[ap]||[],a.m,ap)+'</select><div data-ad="zw">'+zw(ap,a.m,a.z)+"</div>":"")+
   
   
  '<label>Dirección</label><div class="adtw'+(pt&&!ro?" sch":"")+'"><textarea data-ad="d" maxlength="300"'+dis+' placeholder="'+(ro?"Sin dirección":"Calle, número, entre calles, referencias")+'">'+esc(a.d||"")+"</textarea>"+
  (pt&&!ro?'<button type="button" class="adsd" data-srd aria-label="Buscar en el mapa" title="Buscar en el mapa">'+IC.search+"</button>":"")+"</div>"+
  (ro?"":'<div class="adfm" hidden></div>')+
   
  '<label>Observación <small class="adop">(opcional)</small></label><textarea data-ad="o" maxlength="200" rows="2"'+dis+' placeholder="'+(ro?"Sin observación":"Ej. portón verde, llamar al llegar")+'">'+esc(a.o||"")+"</textarea>"+
  (ro?"":'<div class="adft"><button class="btn adok" disabled>Guardar dirección</button></div>');
  
  
 function mis(){if(!g)return false;var r=ptHave(g),p=q('[data-ad="p"]'),m=q('[data-ad="m"]');return!!(r&&r.m&&p&&(p.value!==r.p||m.value!==r.m))}
  
 function vr(){var p=q('[data-ad="p"]'),m=q('[data-ad="m"]'),A=p&&m?shArea(p.value,m.value):null;return A&&Array.isArray(A.v)?{n:m.value,v:A.v,c:A.c}:null}
 function ps(){var b=q(".adps");if(!b)return;
  if(!g){var V=ro||!pt?null:vr();b.hidden=!V;b.classList.toggle("adbad",!!V);
   if(V)b.innerHTML='<span class="adpi">'+IC.pin+'</span><span class="adpt"><b>Envío en '+esc(V.n)+": "+shRgT(shRg(V.v,0))+"</b><small>"+(map?"Depende del lugar: tócalo en el mapa":"Depende del lugar")+"</small>"+
    (map?"":'<button type="button" class="czch" data-map>Marcar en el mapa</button>')+"</span>";
   return}
  var r=ptHave(g),x=mis();b.hidden=false;b.classList.toggle("adbad",x);
  b.innerHTML='<span class="adpi">'+IC.pin+'</span><span class="adpt"><b>'+(r&&r.m?esc(r.m)+(r.p?", "+esc(r.p):""):"Punto marcado")+"</b><small>"+
   (x?"No coincide con el municipio elegido":r===undefined?(pt?"Calculando el envío…":"Punto marcado en el mapa"):!r?"Punto marcado en el mapa":r.price!=null?"Envío hasta aquí: "+shRgT(shRg([r.price,r.price],0)) :"Ese punto queda fuera de la zona de entrega")+"</small>"+
   (x&&!ro&&(G[r.p]||[]).indexOf(r.m)>=0?'<button type="button" class="czch" data-use>Usar '+esc(r.m)+"</button>":"")+"</span>"+
   (ro?'<a class="adx2" href="'+gLink(g)+'" target="_blank" rel="noopener">Ver</a>':'<button type="button" class="adx2" data-clr aria-label="Quitar el punto">'+IC.x+"</button>")}
 function setP(v){var p=q('[data-ad="p"]'),m=q('[data-ad="m"]');if(!p||!v||!v.p||!G[v.p])return;
  if(p.value!==v.p){p.value=v.p;m.innerHTML=op(G[v.p]||[],"",v.p);q('[data-ad="n"]').textContent=shNote(v.p)}
  if(v.m&&(G[v.p]||[]).indexOf(v.m)>=0)m.value=v.m;q('[data-ad="zw"]').innerHTML=zw(p.value,m.value,"")}
 function setG(v,move){g=v;ps();dirty();if(map){if(!g){if(mk){mk.remove();mk=null}}else{if(mk)mk.setLatLng(g);else mkAdd();if(move)map.setView(g,Math.max(map.getZoom(),16))}}
  if(g){var k=g;ptGet(g).then(function(r){if(g!==k||!e.isConnected)return;if(r)setP(r);ps();dirty()})}}
 function mkAdd(){mk=L.marker(g,{draggable:true,autoPan:true,icon:L.divIcon({className:"admk",html:IC.pin,iconSize:[34,34],iconAnchor:[17,32]})}).addTo(map);
  mk.on("dragend",function(){var l=mk.getLatLng();setG([+l.lat.toFixed(6),+l.lng.toFixed(6)])})}
 function mapOpen(){var box=q(".admap");if(!box||map){if(box)box.hidden=false;return Promise.resolve()}box.hidden=false;box.innerHTML='<p class="an">Cargando el mapa…</p>';
  return mapLib().then(function(){if(!e.isConnected)return;box.innerHTML="";
   map=L.map(box,{zoomControl:true,maxBounds:[[18.8,-86.2],[24.2,-72.9]],minZoom:6});
   L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
   var V=vr();if(g){map.setView(g,16);mkAdd()}else if(V&&gOk(V.c))map.setView(V.c,14);else map.setView([23.115,-82.38],12);ps();
   map.on("click",function(ev){setG([+ev.latlng.lat.toFixed(6),+ev.latlng.lng.toFixed(6)])});
    
   if(window.ResizeObserver)new ResizeObserver(function(){if(map)map.invalidateSize()}).observe(box);else setTimeout(function(){map.invalidateSize()},300);
    
   var FC=L.Control.extend({options:{position:"topright"},onAdd:function(){fsB=L.DomUtil.create("button","adfsb");fsB.type="button";
    L.DomEvent.disableClickPropagation(fsB);L.DomEvent.on(fsB,"click",function(ev){L.DomEvent.stop(ev);fs(!full)});fsD();return fsB}});
   map.addControl(new FC())}).catch(function(){box.innerHTML='<p class="an">No cargó el mapa: revisa la conexión</p>'})}
 

 



 function adFmt(s){var t=String(s==null?"":s).replace(/[\s ]+/g," ").trim();if(!t||GMX.test(t))return t;   
 t=t.replace(/\s*&\s*/g," y ").replace(/(\d)\s*y\s*(?=\d)/gi,"$1 y ")
  .replace(/\s*,?\s*(?:^|\s)(?:entre|entr|e\s*\/|e\.|btw)\s+/gi," / ").replace(/\s*\/\s*/g," / ")
  .replace(/(^|[\s,])(?:#|n[º°o]\.?|no\.?|n[uú]m(?:ero)?\.?|nro\.?)\s*(?=\d)/gi,"$1#").replace(/([^\s,#])#(?=\d)/g,"$1 #")
  .replace(/#(\d+)\s?([a-z])(?=\s|,|$)/gi,function(_,n,l){return"#"+n+l.toUpperCase()})
  .replace(/\s*,?\s*\b(?:esquina|esq)\b\.?\s*/gi," esq. ")
  .replace(/\b(?:apto|apartamento|apt)\b\.?\s*(?=\S)/gi,"Apto. ").replace(/\b(?:edif|edificio)\b\.?\s*(?=\S)/gi,"Edif. ")
  .replace(/(^|\/ |\by |esq\. )calle\s+(?=\d|[a-z](?:\s|$|,))/gi,"$1")
  .replace(/\s*,\s*/g,", ").replace(/(,\s*)+/g,", ").replace(/^[\s,/]+|[\s,]+$/g,"").replace(/\s+/g," ");
 if(t.indexOf("#")<0)t=t.replace(/^([^,/]*?\S)\s+(\d{3,}[a-z]?)(?=\s*(?:\/|,|$|Apto\.|Edif\.|esq\.))/i,function(a,st,n){return/\b(km|kil[oó]metro)\s*$/i.test(st)?a:st+" #"+n.toUpperCase()});
 

 t=t.replace(/^([^#,/]+?)( \/ | esq\. )((?:(?!Apto\.|Edif\.|\bpiso\b)[^#,/])+?),? (#\d+[A-Z]?(?: ?(?:interior|int|altos|alto|bajos|bajo|fondo)(?=[\s,.]|$)\.?)?)(?=\s|,|$)/i,"$1 $4$2$3");
 if(/#| \/ | esq\. /.test(t))t=t.replace(/(^| \/ | y | esq\. )calle\s+(?!(?:de|del)\s)(?=[^\s,/#])/gi,"$1");
 var SW={y:1,e:1,de:1,del:1,la:1,las:1,los:1,el:1,en:1,al:1,a:1,"esq.":1,km:1,entre:1};
 function cap(seg,all){var k=0;return seg.replace(/[^\s/]+/g,function(w){var i=k++,lw=w.toLowerCase();if(w!==lw)return w;
  if(/^\d+[a-z]$/.test(w))return w.toUpperCase();if(/^[\d#]/.test(w))return w;if(lw=="y"&&i)return w;if(w.length==1)return w.toUpperCase();
  if(!all||SW[lw]&&i)return w;return w.charAt(0).toUpperCase()+w.slice(1)})}
 return t.split(", ").map(function(g,i){var sx=/#|\/|esq\.|^\S+ y \S+$/.test(g),pl=i>0&&g.split(" ").length<=4&&!/\d/.test(g);
  return cap(g,sx||pl)}).join(", ")}
 function fm(){var b=q(".adfm"),d=q('[data-ad="d"]');if(!b||!d)return;var v=d.value.trim(),f=adFmt(v);b.hidden=!v||f===v;
  if(!b.hidden)b.innerHTML="<span>Ordenada: <b>"+esc(f)+'</b></span><button type="button" data-fmt>Usar</button>'}
 var SR=[],SRK=-1,SRO=false,SRL=null,SRQ=null;
 function srAp(r){return r.t=="numero"||r.t=="entre"||r.t=="esquina"||r.t=="lugar"||r.t=="punto"?"":"Aproximado: "}
 


 var GMX=/(goo\s*\.\s*gl|google\s*\.[a-z.]+\s*\/\s*maps|maps\s*\.\s*google)|-?\d{1,2}\.\d{4,}\s*,\s*-?\d{2}\.\d{4,}|\d{1,2}\s*°\s*\d{1,2}\s*['′]/i,GML="";
 function srDraw(){var L=q(".adsl");if(!L)return;L.hidden=false;
  

  if(SR.length<2){var r=SR[SRK];L.innerHTML=r&&srAp(r)?'<p class="an">Aproximado: ajusta el punto</p>':"";L.hidden=!L.innerHTML;return}
  if(!SRO&&!SR[SRK]){L.innerHTML='<button type="button" class="adsx adsv" data-srv><span><b>'+SR.length+" opciones</b><small>Ninguna elegida</small></span><em>Ver opciones</em></button>";return}
  if(!SRO&&SR[SRK]){var r=SR[SRK];L.innerHTML='<button type="button" class="adsx adsv on" data-srv><span class="adsn">'+(SRK+1)+"</span><span><b>"+srAp(r)+esc(r.n)+"</b><small>"+esc(r.m+", "+r.p)+"</small></span><em>"+(SRK+1)+" de "+SR.length+" · Ver opciones</em></button>";return}
  L.innerHTML=SR.map(function(r,k){return'<button type="button" class="adsx'+(k==SRK?" on":"")+'" data-sri="'+k+'"><span class="adsn">'+(k+1)+"</span><span><b>"+srAp(r)+esc(r.n)+"</b><small>"+esc(r.m+", "+r.p)+"</small></span></button>"}).join("")}
 function srPins(fit){if(!map)return;if(SRL){SRL.remove();SRL=null}if(SR.length<2)return;SRL=L.layerGroup().addTo(map);
  SR.forEach(function(r,k){var m=L.marker([+r.ll[0],+r.ll[1]],{zIndexOffset:-100,icon:L.divIcon({className:"admo"+(k==SRK?" on":""),html:"<b>"+(k+1)+"</b>",iconSize:[26,26],iconAnchor:[13,13]})});
   m.on("click",function(){if(e.isConnected)srPick(k)});SRL.addLayer(m)});
  if(fit){map.invalidateSize();var b=q(".adsr"),t=full&&b?b.offsetHeight+30:30;   
   map.fitBounds(SR.map(function(r){return[+r.ll[0],+r.ll[1]]}),{paddingTopLeft:[30,t],paddingBottomRight:[30,full?90:30],maxZoom:16})}}
 function sr(){var i=q('[data-ad="d"]'),L=q(".adsl"),v=i?i.value.trim():"",p=q('[data-ad="p"]'),m=q('[data-ad="m"]');if(!i)return;if(v.length<2){mapOpen();return}SRQ=v;
  L.hidden=false;L.innerHTML='<p class="an">Buscando…</p>';SR=[];SRK=-1;srPins();
  fT(M.Auth.url+"/calle",{method:"POST",body:JSON.stringify({q:v,p:p?p.value:"",m:m?m.value:""})}).then(function(r){return r.ok?r.json():null})
   .then(function(d){if(!e.isConnected)return;SR=(d&&d.r)||[];SRK=-1;SRO=true;
    if(!d){L.innerHTML='<p class="an">No se pudo buscar: prueba otra vez</p>';return}
    if(d.live){L.innerHTML='<p class="an">Es una ubicación en tiempo real: ábrela en Google Maps, haz clic derecho sobre la persona (en el teléfono, deja el dedo) y pega aquí las coordenadas que salen</p>';return}
    if(d.err){L.innerHTML='<p class="an">'+esc(d.err)+"</p>";return}
    if(d.f&&i.value.trim()==v){i.value=GML=adFmt(d.f);fm();dirty()}
    if(!SR.length){L.innerHTML='<p class="an">No la encontré: márcala en el mapa</p>';mapOpen();return}
    if(SR.length==1){srPick(0);return}
    srDraw();mapOpen().then(function(){if(e.isConnected)srPins(true)})})
   .catch(function(){if(e.isConnected)L.innerHTML='<p class="an">Sin conexión: prueba otra vez</p>'})}
  
 function srPick(k){var r=SR[k],d=q('[data-ad="d"]'),i=q("[data-sr]");if(!r)return;
  if(d&&!d.value.trim()&&i)d.value=i.value.trim();
  SRK=k;SRO=false;srDraw();
  mapOpen().then(function(){if(!e.isConnected)return;srPins();setG([+r.ll[0],+r.ll[1]],true)})}
 var full=false,fsB=null;
  
 function fsTop(){var b=q(".adsr"),m=q(".admap");if(!b||!m)return;var t=10;
  if(full){var r=b.getBoundingClientRect(),w=fsB?fsB.offsetWidth+24:110;if(r.left<64||r.right>innerWidth-w)t=b.offsetHeight+20}
  m.style.setProperty("--fst",t+"px")}
 function fsD(){if(!fsB)return;fsB.innerHTML=full?IC.fsOut+"<span>Listo</span>":IC.fsIn;fsB.setAttribute("aria-label",full?"Salir de pantalla completa":"Ver el mapa en pantalla completa");fsB.title=fsB.getAttribute("aria-label")}
  
 function fsK(ev){if(!e.isConnected){fs(false);return}if(ev.key=="Escape"){ev.stopPropagation();ev.preventDefault();fs(false)}}
 function fs(on){full=!!on&&e.isConnected;e.classList.toggle("adfs",full);document.body.classList.toggle("adfson",full);document.documentElement.classList.toggle("adfson",full);fsD();if(full){var s1=q("[data-sq]"),d1=q('[data-ad="d"]');if(s1&&d1)s1.value=d1.value}fsTop();
  window[full?"addEventListener":"removeEventListener"]("keydown",fsK,true);window[full?"addEventListener":"removeEventListener"]("resize",fsTop);
  if(SRO&&SR.length>1)setTimeout(function(){if(e.isConnected)srPins(true)},120);if(full&&map&&g)setTimeout(function(){if(map)map.panTo(g)},80)}
 function gps(btn){if(!navigator.geolocation){toast("Este teléfono no da la ubicación",2500);return}btn.disabled=true;btn.classList.add("on");
  navigator.geolocation.getCurrentPosition(function(p){btn.disabled=false;btn.classList.remove("on");var v=[+p.coords.latitude.toFixed(6),+p.coords.longitude.toFixed(6)];
    if(!(v[0]>=18.8&&v[0]<=24.2&&v[1]>=-86.2&&v[1]<=-72.9)){toast("Tu ubicación no está en Cuba: elígela en el mapa",3000);return}
    mapOpen().then(function(){setG(v,true)})},
   function(er){btn.disabled=false;btn.classList.remove("on");toast(er&&er.code==1?"Sin permiso para la ubicación: elígela en el mapa":"No se pudo obtener tu ubicación: elígela en el mapa",3200)},
   {enableHighAccuracy:true,timeout:15000,maximumAge:60000})}
  
 function cur(){var o={d:q('[data-ad="d"]').value.trim()},ob=q('[data-ad="o"]').value.trim(),p=q('[data-ad="p"]'),m=q('[data-ad="m"]'),z=q('[data-ad="z"]');
  if(p&&p.value){o.p=p.value;if(m.value){o.m=m.value;if(z&&z.value)o.z=z.value}}if(g)o.g=g;if(ob)o.o=ob;return o}
 function dirty(){var b=q(".adok");if(!b)return;var o=cur(),s=adGet();if(X)s=s.alt&&typeof s.alt=="object"?s.alt:{};
   
  if(mis()||(g&&pt&&ptHave(g)===undefined)){b.disabled=true;return}
  b.disabled=(o.d||"")==(s.d||"")&&(o.o||"")==(s.o||"")&&(o.p||"")==(s.p||(s.m||gOk(s.g)?"":DP))&&(o.m||"")==(s.m||"")&&(o.z||"")==(s.z||"")&&(o.g?gKey(o.g):"")==(gOk(s.g)?gKey(s.g):"")}
 ps();
 if(ro)return;
 if(g)ptGet(g).then(function(){if(e.isConnected)ps()});
 e.onchange=function(ev){var p=q('[data-ad="p"]'),m=q('[data-ad="m"]');if(p&&ev.target===p){m.innerHTML=op(G[p.value]||[],"",p.value);q('[data-ad="n"]').textContent=shNote(p.value)}
  if(p&&(ev.target===p||ev.target===m)){q('[data-ad="zw"]').innerHTML=zw(p.value,m.value,"");ps();var V=vr();if(map&&!g&&V&&gOk(V.c))map.setView(V.c,14)}dirty()};
 e.oninput=function(ev){dirty();fm();var d=q('[data-ad="d"]');
  if(d&&ev&&ev.target===d&&pt&&GMX.test(d.value)&&d.value.trim()!=GML){GML=d.value.trim();clearTimeout(e._gm);e._gm=setTimeout(function(){if(e.isConnected&&d.value.trim()==GML)sr()},400)}};fm();
 var sri=q("[data-sr]");if(sri)sri.addEventListener("keydown",function(ev){if(ev.key=="Enter"){ev.preventDefault();sr()}});
  
  
 function srOut(ev){if(!e.isConnected){document.removeEventListener("pointerdown",srOut,true);return}
  var b=q(".adsr");if(SRO&&SR.length>1&&b&&!b.contains(ev.target)){SRO=false;srDraw()}}
 document.addEventListener("pointerdown",srOut,true);
 if(sri)sri.addEventListener("input",function(){if(sri.value.trim())return;SR=[];SRK=-1;SRO=false;srPins();var l=q(".adsl");if(l){l.innerHTML="";l.hidden=true}});
 var sqi=q("[data-sq]"),dta=q('[data-ad="d"]');
 if(sqi&&dta){sqi.addEventListener("input",function(){dta.value=sqi.value;dirty();fm();if(!sqi.value.trim()){SR=[];SRK=-1;SRO=false;srPins();var l=q(".adsl");if(l){l.innerHTML="";l.hidden=true}}});
  sqi.addEventListener("keydown",function(ev){if(ev.key=="Enter"){ev.preventDefault();sr()}});
  dta.addEventListener("input",function(){sqi.value=dta.value})}
  
 var srb=q(".adsr");if(srb&&window.ResizeObserver)new ResizeObserver(fsTop).observe(srb);
 e.onclick=function(ev){var t=ev.target.closest&&ev.target.closest("button");if(!t||!e.contains(t))return;
  if(t.hasAttribute("data-gps"))gps(t);else if(t.hasAttribute("data-map")){var dv=q('[data-ad="d"]');dv=dv?dv.value.trim():"";if(dv.length>=2&&dv!=SRQ)sr();else{mapOpen().then(function(){if(e.isConnected&&SR.length>1)srPins(true)})}}else if(t.hasAttribute("data-clr"))setG(null);
  else if(t.hasAttribute("data-use")){setP(ptHave(g));ps();dirty()}
  else if(t.hasAttribute("data-srb"))sr();
  else if(t.hasAttribute("data-fmt")){var df=q('[data-ad="d"]'),sf=q("[data-sq]");if(df){df.value=adFmt(df.value);if(sf)sf.value=df.value}dirty();fm()}
  else if(t.hasAttribute("data-srd")){var dd=q('[data-ad="d"]');if(dd&&dd.value.trim().length<2){dd.focus();return}sr();var sb=q(".adpb");if(sb)sb.scrollIntoView({block:"start",behavior:"smooth"})}else if(t.hasAttribute("data-sri"))srPick(+t.getAttribute("data-sri"));
  else if(t.hasAttribute("data-srv")){SRO=true;srDraw();srPins(true)}
  else if(t.classList.contains("adok")){fs(false);var A=adGet(),o=cur();if(X){A=Object.assign({},A);A.alt=o;adSet(A)}else{if(A.alt)o.alt=A.alt;adSet(o)}dirty();toast("Dirección guardada",1500);if(opt.saved)opt.saved();else route(true)}};
 if(opt.map&&(g||(pt&&vr())))mapOpen()}
function adSheet(i,after){var ov=document.createElement("div"),TT;ov.className="adsh";i=i===1?1:0;TT=i?"Otra dirección":"Dirección de entrega";
 ov.innerHTML='<div class="adbx" role="dialog" aria-modal="true" aria-label="'+TT+'"><div class="adhd"><b>'+TT+'</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+'</button></div><div class="adf"></div></div>';
 function close(){ov.remove();document.removeEventListener("keydown",key,true);if(!document.querySelector(".adsh"))document.body.classList.remove("adon")}
 function key(ev){if(ev.key=="Escape"&&!document.querySelector(".nsov")&&ov===etTop()){ev.stopPropagation();close()}}
 ov.onclick=function(ev){if(ev.target===ov||(ev.target.closest&&ev.target.closest(".adcl")))close()};
 document.addEventListener("keydown",key,true);document.body.appendChild(ov);document.body.classList.add("adon");
 adForm(ov.querySelector(".adf"),{map:1,alt:i,saved:function(){close();if(after)after();cartView()}})}
syHas=$F.syHas=function(k){var v=syVal(k);return k=="cart"?v.items.length>0:Object.keys(v).length>0};
syPost=$F.syPost=function(put){return fT(M.Auth.url+"/state",{method:"POST",body:JSON.stringify(put?{t:AC.t,put:put,va:1}:{t:AC.t,va:1})}).then(function(x){return x.ok?x.json():null})};
syPush=$F.syPush=function(){if(!syOn())return;var S=syGet(),put={},n=syN,any=0;syK.forEach(function(k){if(S[k].d){put[k]=syVal(k);any=1}});if(!any)return;
 syPost(put).then(function(d){if(!d)return;if(d.va){vaEnter(d);return}acWho(d.who);Object.keys(put).forEach(function(k){if(d[k]){S[k].r=d[k].r;if(n==syN)S[k].d=0}});sySet();
  if(n!=syN){clearTimeout(syT);syT=setTimeout(syPush,1500)}}).catch(function(){})};
syMerge=$F.syMerge=function(k,sv){var lv=syVal(k);
 if(k=="cart"&&czL){var cc=czU&&czU.c||{items:[],o:lv.o,mt:sv&&sv.mt||{}},cn=cc.items.length;    
  ((sv&&sv.items)||[]).forEach(function(i){if(i&&typeof i.productId=="string"&&!cc.items.some(function(x){return x.productId===i.productId}))cc.items.push(i)});
  if(cc.items.length>cn){czU={c:cc,t:czU?czU.t:"Tu cesta es ahora la cotización"}}return}
 if(k=="cart"){((sv&&sv.items)||[]).forEach(function(i){if(i&&typeof i.productId=="string"&&!lv.items.some(function(x){return x.productId===i.productId}))lv.items.push(i)});
  var lm=lv.mt||mtSt(),sm=sv&&sv.mt;if(sm&&typeof sm=="object"){if(sm.on)lm.on=1;if(!lm.x&&sm.x)lm.x=sm.x;lv.mt=lm}
  var so=sv&&sv.o;if(so&&typeof so=="object"){var lo=lv.o&&typeof lv.o=="object"?lv.o:{};OSK.forEach(function(k){if(osHas(so,k)&&!osHas(lo,k))lo[k]=so[k]});lv.o=lo}}
 else Object.keys(sv||{}).forEach(function(b){if(!lv[b])lv[b]=sv[b]});syLocal(k,lv)};
function accNote(what){if(!M.Auth||!M.Auth.client)return"";
 return AC?'<p class="sv"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Guardada en tu cuenta</p>':'<button class="sv" data-acc>'+IC.user+"Entra para guardar "+what+"</button>"}
accWaWait=$F.accWaWait=function(){var k=0;clearInterval(waT);waT=setInterval(function(){if(++k>75||!AC){clearInterval(waT);waT=0}accWa()},4000);setTimeout(accWa,300)};
function gLoad(){if(window.google&&google.accounts){gInit();return}var s=document.createElement("script");s.src="https://accounts.google.com/gsi/client";s.async=true;
 s.onload=gInit;s.onerror=function(){toast("No se pudo abrir la entrada con Google",3000)};document.head.appendChild(s)}
function gInit(){try{google.accounts.id.initialize({client_id:M.Auth.client,callback:gCred,ux_mode:"popup",auto_select:false});
 var e=$("gbtn");if(e)google.accounts.id.renderButton(e,{theme:"outline",size:"large",shape:"pill",text:"continue_with",logo_alignment:"center",locale:"es",width:Math.min(312,e.clientWidth||312)})}catch(e){}}
function gCred(r){if(!r||!r.credential)return;
 fT(M.Auth.url,{method:"POST",body:JSON.stringify({c:r.credential})}).then(function(x){return x.ok?x.json():null}).then(function(d){
  if(!d||!d.t){toast("No se pudo entrar",3000);return}AC={t:d.t,name:d.name,g:d.g,nk:d.nk};try{localStorage.setItem("acct",JSON.stringify(AC))}catch(e){}
  $("acc").hidden=true;accBtn();T("auth","in");toast("Hola, "+d.name,2500);route(true);syPull(true);stkGet(1)}).catch(function(){toast("No se pudo entrar",3000)})}
accOut=$F.accOut=function(){if(COMO){comoExit();return}T("auth","out");tSend();txMem(null);txDrop();txPick=null;clearTimeout(txTm);txSt(0);VC=null;AC=null;STK=null;STKv={};TX=null;txL=0;try{localStorage.removeItem("acct");localStorage.removeItem("addr")}catch(e){}syGet().addr={r:0,d:0};sySet();try{google.accounts.id.disableAutoSelect()}catch(e){}$("acc").hidden=true;accBtn();route(true)};
nwSt=$F.nwSt=function(id){try{return JSON.parse(localStorage.getItem("nw:"+id)||"{}")||{}}catch(e){return{}}};
function nwLive(n){var s=n.s();if(s==null)return false;if(s){var d=Date.parse(s+"T00:00:00");if(!(d>0)||Date.now()>d+n.days*864e5)return false}
 var o=nwSt(n.id),fr=0;try{fr=sessionStorage.getItem("nwv:"+n.id)?1:0}catch(e){}return!o.done&&((o.v||0)<3||fr)}
nwTry=$F.nwTry=function(){if(!ready||$("nwTip"))return;
 for(var i=0;i<NW.length;i++){var n=NW[i];if(!nwLive(n))continue;var a=n.at();if(a===null)continue;
  if(!a){window.removeEventListener("scroll",nwScroll);window.addEventListener("scroll",nwScroll,{passive:true});return}
  window.removeEventListener("scroll",nwScroll);
  var o=nwSt(n.id);try{if(!sessionStorage.getItem("nwv:"+n.id)){sessionStorage.setItem("nwv:"+n.id,"1");o.v=(o.v||0)+1;nwPut(n.id,o);if(n.ev)T(n.ev,"nw",true)}}catch(e){}
  var b=document.createElement("div");b.id="nwTip";b.setAttribute("role","dialog");b.setAttribute("aria-label",n.h);
  b.innerHTML='<i class="nwAr"></i><button type="button" class="nwX" data-nwok aria-label="Cerrar">'+IC.x+"</button><b>"+esc(n.h)+"</b><p>"+esc(n.t)+'</p><button type="button" class="nwOk" data-nwok>Entendido</button>';
  b.onclick=function(e){if(!e.target.closest("[data-nwok]"))return;var q=nwSt(n.id);q.done=1;nwPut(n.id,q);if(n.ev)T(n.ev,"nwok",true);nwOff()};
  document.body.appendChild(b);a.classList.add("nwOn");nwPos(b,a);
   
  var mv=function(){if(!b.isConnected){window.removeEventListener("resize",mv);document.removeEventListener("scroll",mv,true);return}nwPos(b,a)};
  window.addEventListener("resize",mv);document.addEventListener("scroll",mv,{capture:true,passive:true});
  return}};
function nwPos(b,a){var r=a.getBoundingClientRect();b.style.visibility=r.width&&r.right>8&&r.left<innerWidth-8?"":"hidden";r=a.getBoundingClientRect();var w=Math.min(290,innerWidth-24),x=Math.max(12,Math.min(innerWidth-w-12,r.right+12-w));
 b.style.width=w+"px";b.style.left=x+scrollX+"px";b.style.top=r.bottom+scrollY+12+"px";b.querySelector(".nwAr").style.left=(r.left+r.width/2-x-7)+"px"}
nwTags=$F.nwTags=function(){NW.forEach(function(n){var e=n.tag&&n.tag();if(e&&nwLive(n)&&!e.querySelector(".nwTag"))e.insertAdjacentHTML("beforeend",'<i class="nwTag">Nuevo</i>')})};
txGet=$F.txGet=function(h){if(COMO)return;if(txL||!AC||!AC.t||!M.Auth||!M.Auth.url)return;txL=1;txSt(1);
 txRead(h).then(function(c){if(c){txK=1;return c}txK=0;return fT(M.Auth.url+"/x",{method:"POST",body:JSON.stringify({t:AC.t})}).then(function(x){if(!x.ok&&x.status>=500)throw 0;return x.ok?x.text():null}).then(function(c){if(c)txSave(h,c);return c})}).then(function(c){
  if(!c){txL=0;txSt(0);return}try{TX=new Function("X",c)({M:M,clink:ckUrl,clinz:1,relist:function(){LK="";if(ready&&!$("vList").hidden)list()},ac:function(){return AC},$:$,esc:esc,go:go,desc:descPaint,need:needHtml,specJ:1,specC:1,kx:function(){return kDemo.apply(null,arguments)},kxf:function(k,f){return kDemoF(k,f)},spec:function(s,ss){if(gal&&gal.slug===s&&!gal.x){gal.tsp=ss;specPaint(ss)}},xprod:function(x){$("vX").hidden=true;$("vProd").hidden=false;product(x.slug,x)},url:M.Auth.url,buy:1,como:1,slug:toSlug,hero:{go:heroGo,st:HR,kick:heroKick},season:{list:seList,key:seKey,look:seTry},vc:{on:vcOn,get:function(){return VC},own:function(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},find:function(q,n){var ws=qWords(q);if(!ws.length)return[];return all.filter(function(p){return qHit(p.t,ws)}).sort(function(a,b){return b.u-a.u}).slice(0,n||8).map(function(p){return{s:p.slug,l:p.Label,c:p.SubCategory||p.Category||"",pr:p.Price,img:thumb(p),mx:qMax(p.slug)}})},add:function(s){var i=getCart().items.filter(function(x){return x.productId===s})[0];setQty(s,(i?parseInt(i.qty,10)||0:0)+1);if(!$("vCart").hidden)cartView()}}})}catch(e){TX=null;if(txK){txDrop();txL=0;txGet();return}throw e}route(true);txOk()}).catch(function(){txL=0;if(!TX)txFail()})};
function txOk(){txTry=0;clearTimeout(txTm);txSt(0);var m=$("accMenu");if(m&&!m.hidden){accPaint();setTimeout(txSnap,60)}
 if(txPick){var p=txPick;txPick=null;if(m)m.hidden=true;go(p)}}
fT=$F.fT=function(u,o){if(!window.AbortController)return fetch(u,o);var c=new AbortController(),t=setTimeout(function(){c.abort()},15000);o=o||{};o.signal=c.signal;
 return fetch(u,o).then(function(r){clearTimeout(t);return r},function(e){clearTimeout(t);throw e})};
pyList=$F.pyList=function(){var o=M.Pay.on.map(function(k){return{usd:"USD",cup:"CUP",eur:"EUR"}[k]||PYN[k]});return o.length>1?o.slice(0,-1).join(", ")+" o "+o[o.length-1]:o[0]||""};
ptSheet=$F.ptSheet=function(p){if(!p)return;var t=wTerm(p),b=wBody(),h="",n=p.SubCategory||p.Category||"";
 function blk(ic,ti,x){h+='<div class="pts"><b>'+ic+ti+"</b>"+x+"</div>"}
 if(t||b)blk(IC.shield,"Garantía",(t?'<div class="wdr"><span>'+esc(n)+"</span><b>"+esc(t)+"</b></div>":"")+(b?"<p>"+b+"</p>":""));
 if(M.CartShipping)blk(IC.truck,"Envío","<p>"+esc(String(M.CartShipping).replace(/\r/g,"").replace(/\n\s*\n+/g,"\n").trim())+"</p>");
 if(M.CartPayMethod||pyOn())blk(IC.cash,"Pago","<p>"+esc(pyOn()?[s1(M.CartPayMethod),pyList()].filter(Boolean).join(".\n"):String(M.CartPayMethod).replace(/\r/g,"").replace(/\n\s*\n+/g,"\n").trim())+"</p>");
 var ov=document.createElement("div");ov.className="adsh";
 ov.innerHTML='<div class="adbx" role="dialog" aria-modal="true" aria-label="Garantía, envío y pago"><div class="adhd"><b>Garantía, envío y pago</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+"</button></div>"+h+"</div>";
 function close(){ov.remove();document.removeEventListener("keydown",key,true);if(!document.querySelector(".adsh"))document.body.classList.remove("adon")}
 function key(ev){if(ev.key=="Escape"&&ov===etTop()){ev.stopPropagation();close()}}
 ov.onclick=function(ev){if(ev.target===ov||ev.target.closest&&ev.target.closest(".adcl"))close()};
 document.addEventListener("keydown",key,true);document.body.appendChild(ov);document.body.classList.add("adon")};
seSet=$F.seSet=function(){SE={
 navidad:{n:"Navidad",t:"Felices fiestas",w:"1201-1225",a:"#8a1616",b:"#b4231c",x:"#fff",k:"#ffe2a8",ic:["#8fe0ae","#15803d"],i:"tree",m:["snow","star","bauble"],tr:"s:#ffffff,#1f8a4c",g:"bulb",gl:1,gc:["#ef4444","#fbbf24","#22c55e","#60a5fa"],p:"flake",pc:["#93c5fd","#bfdbfe","#60a5fa"]},
 finanio:{n:"Fin de año",t:"Feliz año nuevo",w:"1226-0101",a:"#0a1330",b:"#1c2a66",x:"#fff",k:"#f5c84c",ic:["#f5c84c","#a16207"],i:"burst",m:["spark","burst","star"],tr:"d:#f5c84c",g:"star",gc:["#fcd34d","#f59e0b","#fde68a"],p:"star"},
 reyes:{n:"Día de Reyes",t:"Feliz Día de Reyes",w:"0102-0106",a:"#3a1a6b",b:"#5d2a9a",x:"#fff",k:"#fcd34d",ic:["#fcd34d","#7e22ce"],i:"crown",m:["crown","star","gift"],tr:"b:#fcd34d,#c4b5fd",g:"star",gc:["#fcd34d","#c084fc"],p:"star"},
 enamorados:{n:"Día de los Enamorados",t:"Feliz Día de los Enamorados",w:"0207-0214",a:"#9d174d",b:"#c2185b",x:"#fff",k:"#fecdd9",ic:["#fb7fa8","#be185d"],i:"heart",m:["heart","spark","heart"],tr:"d:#fecdd9",g:"heart",gc:["#fb7185","#f472b6","#e11d48"],p:"heart",pu:1},
 mujer:{n:"Día de la Mujer",t:"Feliz Día de la Mujer",w:"0304-0308",a:"#6d28d9",b:"#a21caf",x:"#fff",k:"#f5d0fe",ic:["#e9a8f7","#a21caf"],i:"tulip",m:["tulip","blossom","spark"],tr:"g:#f0abfc,#c084fc,#f0abfc",g:"flower",gc:["#e879f9","#c084fc","#f472b6"],p:"flower"},
 primavera:{n:"Primavera",t:"Llegó la primavera",w:"0321-0620",s:1,a:"#dcf5d0",b:"#fde1ec",x:"#1f4d2b",k:"#db2777",ic:["#f9a8d4","#be185d"],i:"butterfly",m:["blossom","butterfly","leaf"],tr:"g:#4ade80,#f472b6,#facc15,#4ade80",g:"flower",gc:["#f472b6","#facc15","#a78bfa","#4ade80"],p:"flower"},
 madres:{n:"Día de las Madres",t:"Feliz Día de las Madres",w:[5,2,0,9,0],a:"#b83465",b:"#de5a84",x:"#fff",k:"#ffe0e8",ic:["#ffb3c7","#be185d"],i:"blossom",m:["blossom","heart","tulip"],tr:"w:#ffe0e8",g:"flower",gc:["#fb7185","#f9a8d4","#f43f5e"],p:"heart",pu:1},
 padres:{n:"Día de los Padres",t:"Feliz Día de los Padres",w:[6,3,0,9,0],a:"#10304a",b:"#1c4f6e",x:"#fff",k:"#fbbf24",ic:["#fbbf24","#b45309"],i:"tie",m:["tie","medal","star"],tr:"s:#fbbf24,#10304a",g:"flag",gc:["#fbbf24","#38bdf8","#f97316"],p:"star"},
 verano:{n:"Verano",t:"Feliz verano",w:"0621-0922",s:1,a:"#0687a8",b:"#06b6d4",x:"#fff",k:"#fde047",ic:["#fde047","#0e7490"],i:"sun",m:["sun","wave","cone"],tr:"w:#fde047",g:"flag",gc:["#fde047","#fb7185","#22d3ee","#fb923c"]},
 ninos:{n:"Día de los Niños",t:"Feliz Día de los Niños",w:[7,3,0,6,0],a:"#1d4ed8",b:"#4f46e5",x:"#fff",k:"#fde047",ic:["#fde047","#1d4ed8"],i:"balloon",m:["balloon","kite","star"],tr:"b:#ef4444,#f59e0b,#22c55e,#38bdf8,#a855f7",g:"flag",gc:["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"],p:"ball",pu:1},
 clases:{n:"Regreso a clases",t:"Feliz regreso a clases",w:"0825-0910",a:"#14532d",b:"#17683a",x:"#f8fafc",k:"#fde047",ic:["#fde047","#166534"],i:"pencil",m:["pencil","book","cap"],tr:"t:#fde047",g:"flag",gc:["#fde047","#f87171","#60a5fa","#4ade80"],p:"star"},
 gamer:{n:"Día del Gamer",t:"Feliz Día del Gamer",w:"0827-0829",o:1,a:"#0b0b14",b:"#1d1238",x:"#fff",k:"#a78bfa",ic:["#a78bfa","#6d28d9"],i:"pad",m:["pad","bolt","spark"],tr:"g:#f43f5e,#22c55e,#3b82f6,#f43f5e",g:"ball",gc:["#f43f5e","#22c55e","#3b82f6"],p:"ball"},
 otono:{n:"Otoño",t:"Llegó el otoño",w:"0923-1220",s:1,a:"#9a3412",b:"#c2410c",x:"#fff",k:"#fed7aa",ic:["#fdba74","#c2410c"],i:"leaf",m:["leaf","wind","cup"],tr:"g:#fbbf24,#ea580c,#7c2d12,#ea580c,#fbbf24",g:"leaf",gc:["#f97316","#ca8a04","#dc2626","#b45309"],p:"leaf"},
 halloween:{n:"Halloween",t:"Feliz Halloween",w:"1024-1031",a:"#170f24",b:"#2e1065",x:"#fff",k:"#fb923c",ic:["#fb923c","#c2410c"],i:"pumpkin",m:["bat","ghost","moon"],tr:"z:#fb923c",g:"bat",gc:["#a855f7","#fb923c"],p:"bat"},
 blackfriday:{n:"Black Friday",t:"Black Friday",w:[11,4,4,3,3],a:"#000000",b:"#191919",x:"#fff",k:"#facc15",ic:["#facc15","#111111"],i:"pct",m:["pct","tag","bolt"],tr:"s:#facc15,#000000",g:"tag",gc:["#facc15","#a3a3a3"],p:"tag",pc:["#facc15","#737373"]},
 cybermonday:{n:"Cyber Monday",t:"Cyber Monday",w:[11,4,4,-4,5],a:"#040a1e",b:"#0b1d52",x:"#fff",k:"#22d3ee",ic:["#22d3ee","#0369a1"],i:"cursor",m:["cursor","bolt","pct"],tr:"g:#22d3ee,#e879f9",g:"ball",gc:["#22d3ee","#e879f9","#818cf8"],p:"ball"},
 invierno:{n:"Invierno",t:"Llegó el invierno",w:"1221-0320",s:1,a:"#dbeafe",b:"#f0f7ff",x:"#1e3a5f",k:"#2563eb",ic:["#bfdbfe","#2563eb"],i:"snow",m:["snow","cup","spark"],tr:"w:#ffffff",g:"flake",gc:["#60a5fa","#38bdf8","#93c5fd"],p:"flake"},
 aniversario:{n:"Aniversario",t:"Estamos de aniversario",a:"#1e1b4b",b:"#3730a3",x:"#fff",k:"#fcd34d",ic:["#fcd34d","#4338ca"],i:"cake",m:["cake","balloon","spark"],tr:"b:#f43f5e,#fbbf24,#22c55e,#38bdf8,#a855f7",g:"flag",gc:["#f43f5e","#fbbf24","#22c55e","#3b82f6","#a855f7"],p:"flag"}};};
function seNth(y,m,n,w){var d=new Date(y,m-1,1);return new Date(y,m-1,1+(w-d.getDay()+7)%7+7*(n-1))}
function seWin(k,y){var w=SE[k]&&SE[k].w,a,b;if(!w)return null;
 if(typeof w=="string"){a=new Date(y,+w.slice(0,2)-1,+w.slice(2,4));b=new Date(y,+w.slice(5,7)-1,+w.slice(7,9));if(b<a)b.setFullYear(y+1)}
 else{var d=seNth(y,w[0],w[1],w[2]);a=new Date(d);a.setDate(d.getDate()-w[3]);b=new Date(d);b.setDate(d.getDate()+w[4])}
 return[a,b]}
seNext=$F.seNext=function(k,d,inn){for(var y=d.getFullYear()-1;y<=d.getFullYear()+1;y++){var w=seWin(k,y);if(w&&d<=w[1]&&(!inn||d>=w[0]))return w}return null};
function seLvl(){var n=+(M.Season||{}).lvl;return n>=1&&n<=3?n:2}
seTxt=$F.seTxt=function(k){var s=M.Season||{},own=s.mode=="auto"?(s.texts||{})[k]:s.key==k?s.text:"";return own||M.HeadNotification||""};
function seUri(s){return'url("data:image/svg+xml,'+encodeURIComponent(s)+'")'}
function seIc(n){return IC[n].replace(/<\/?svg[^>]*>/g,"")}
function seTr(s){var k=s.charAt(0),c=s.slice(2).split(",");
 return k=="s"?"repeating-linear-gradient(135deg,"+c[0]+" 0 5px,"+c[1]+" 5px 10px)":
  k=="d"?"radial-gradient(circle,"+c[0]+" 1.1px,transparent 1.5px) 50% 50%/9px 3px":
  k=="w"?"radial-gradient(circle at 50% 100%,"+c[0]+" 2.8px,transparent 3.3px) 50% 100%/8px 3px":
  k=="t"?"repeating-linear-gradient(90deg,"+c[0]+" 0 1.5px,transparent 1.5px 7px)":
  k=="z"?"conic-gradient(from 135deg at 50% 0,"+c[0]+" 90deg,transparent 0) 50% 0/6px 3px":
  k=="b"?"repeating-linear-gradient(90deg,"+c.map(function(x,i){return x+" "+i*12+"px "+(i*12+12)+"px"}).join(",")+")":
  "linear-gradient(90deg,"+c.join(",")+")"}
function sePat(se){var P=[[8,6,15,-14],[58,13,11,12],[104,4,17,8]],s='<svg xmlns="http://www.w3.org/2000/svg" width="150" height="30" viewBox="0 0 150 30" fill="none" stroke="'+se.k+'" stroke-linecap="round" stroke-linejoin="round" opacity=".5">';
 P.forEach(function(p,i){var z=p[2]/24;s+='<g transform="translate('+p[0]+" "+p[1]+") rotate("+p[3]+" "+p[2]/2+" "+p[2]/2+") scale("+z+')" stroke-width="'+(1.25/z).toFixed(2)+'">'+seIc(se.m[i%se.m.length])+"</g>"});
 return seUri(s+"</svg>")}
function seArt(){if(SEA!==null)return;SEA=0;var done=function(d){if(SEA)return;SEA=d&&d.o&&d.k?d:-1;if(ready){chrome();var he=$("hero");if(he&&!he.hidden)hero(true)}};
 window.__seArt=done;var s=document.createElement("script");s.src=new URL("season.js",ROOT).href;s.onerror=function(){done(null)};document.head.appendChild(s)}
function seObj(q){var p=String(q).split(":"),o=SEA.o[p[0]];return typeof o=="function"?o(p[1],p[2],p[3]):String(o||"").replace(/@1/g,p[1]||"#888").replace(/@2/g,p[2]||"#fff")}
function seKit(sk){return SEA&&SEA.k&&SEA.k[sk]||null}
function seGar(sk,gl,low){var se=SE[sk],a=seKit(sk),j=0,s,d,i,t;
 if(a&&a.g){var n=a.gn||3,k=low?Math.min(a.gs||20,14):a.gs||20,F=low?16:36,H=low?k+9:k+16;s='<svg xmlns="http://www.w3.org/2000/svg" width="264" height="'+H+'" viewBox="0 0 264 '+H+'">'+(gl?"":'<path d="M0 3Q66 '+(low?11:21)+' 132 3T264 3" fill="none" stroke="'+(a.gw||"#8b9099")+'" stroke-width="1.2"/>');
  for(d=0;d<2;d++)for(i=0;i<n;i++,j++){t=(i+.5)/n;var x=d*132+t*132,y=3+F*t*(1-t),q=a.g[j%a.g.length];
   s+=gl?'<circle fill="'+(q.split(":")[1]||"#fff")+'" fill-opacity=".3" cx="'+x.toFixed(1)+'" cy="'+(y+1+k*.56).toFixed(1)+'" r="'+(k*.6).toFixed(1)+'"/>':
    '<g transform="translate('+(x-k/2).toFixed(1)+" "+(y+.5).toFixed(1)+") scale("+(k/48).toFixed(3)+')">'+seObj(q)+"</g>"}
  return[seUri(s+"</svg>"),264,H]}
 var m=se.g=="flag"?5:3;s='<svg xmlns="http://www.w3.org/2000/svg" width="240" height="28" viewBox="0 0 240 28">'+(gl?"":'<path d="M0 2Q60 16 120 2T240 2" fill="none" stroke="#8b9099" stroke-width="1.1"/>');
 for(d=0;d<2;d++)for(i=0;i<m;i++,j++){t=(i+.5)/m;
  s+='<g transform="translate('+(d*120+t*120-6).toFixed(1)+" "+(1.5+28*t*(1-t)).toFixed(1)+')">'+(gl?'<circle fill="@" fill-opacity=".3" cx="6" cy="8.5" r="7.5"/>':SG[se.g]).replace(/@/g,se.gc[j%se.gc.length])+"</g>"}
 return[seUri(s+"</svg>"),240,28]}
function seInk(b){var im=b.querySelector("img.bi"),r;
 if(im&&im.offsetWidth){r=im.getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height,im:1}}
 var w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT,null),n,i;while((n=w.nextNode())){i=n.nodeValue.search(/\S/);if(i>=0)break}
 if(!n)return null;var g=document.createRange();g.setStart(n,i);g.setEnd(n,i+1);r=g.getBoundingClientRect();if(!r.width)return null;
 var cs=getComputedStyle(n.parentNode),fs=parseFloat(cs.fontSize)||16,ch=n.nodeValue.charAt(i),asc=fs*.72,base=r.top+r.height*.78;
 if(cs.textTransform=="uppercase")ch=ch.toUpperCase();
 try{var x=document.createElement("canvas").getContext("2d");x.font=cs.fontStyle+" "+cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily;var m=x.measureText(ch);
  if(m.actualBoundingBoxAscent>0)asc=m.actualBoundingBoxAscent;if(m.fontBoundingBoxAscent>0)base=r.top+(r.height-m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2+m.fontBoundingBoxAscent}catch(e){}
 return{l:r.left,t:base-asc,w:r.width,h:asc}}
function seTop(){var b=$("brand"),bar=b.parentNode,t=$("seT"),sk=document.documentElement.getAttribute("data-se"),a=seKit(sk),k=a&&a.t&&b.offsetWidth?seInk(b):null;
 if(!k){if(t)t.remove();return}
 if(!t){t=document.createElement("i");t.id="seT";bar.appendChild(t)}
 if(t._k!=sk){t._k=sk;t.className=a.t[1]=="b"?"b":"";t.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+seObj(a.t[0])+"</svg>"}
  
 var br=bar.getBoundingClientRect(),top=b.closest("header").getBoundingClientRect().top+5,hat=a.t[1]!="b",
  W=hat?Math.max(19,k.h*(k.im?.8:1.4)):Math.max(15,k.h*(k.im?.52:1.05)),sink=.13;
 if(hat){sink=Math.min(.42,Math.max(.13,(W*.76+top-k.t)/k.h));W=Math.min(W,(k.t+k.h*sink-top)/.76)}
 else W=Math.min(W,(k.t+k.h*.05-top)*2);
 var x=k.l+k.w*(hat?.64:.94)-W/2,y=hat?k.t+k.h*sink-W*.875:k.t+k.h*.05-W/2,
  put=function(p,v){v=Math.round(v*10)/10+"px";if(t.style[p]!=v)t.style[p]=v};
 put("width",W);put("left",x-br.left);put("top",y-br.top)}
seTone=$F.seTone=function(){var de=document.documentElement,se=SE[de.getAttribute("data-se")];if(!se||!$("brand").querySelector(".sei")){seFit();return}
 var st=de.style,f=function(e){var c=lgCol(getComputedStyle(e).color);return lgY(c[0],c[1],c[2])>.4?0:1},
  put=function(k,v){if(st.getPropertyValue(k)!=v)st.setProperty(k,v)};
 put("--sei",se.ic[f($("brand"))]);seFit()};
function seAir(e,c){if(e.style.paddingTop)e.style.paddingTop="";var g=e.querySelector(".seg");if(!g||!c||e.hidden||!e.offsetHeight)return;
 var n=g.getBoundingClientRect().bottom+6-c.getBoundingClientRect().top;
 if(n>0)e.style.paddingTop=Math.round(parseFloat(getComputedStyle(e).paddingTop)+n)+"px"}
seFit=$F.seFit=function(){var h=$("hero"),f=$("contacto");seAir(h,h.querySelector(".hsd.on .hin")||h.querySelector(".hin"));
 seAir(f,[].filter.call(f.querySelectorAll(".wrap>*"),function(x){return x.offsetHeight})[0]);seTop();
 seScene(h)};
function seScene(h){var s=h.querySelector(".ses");if(h.style.paddingBottom)h.style.paddingBottom="";if(!s||h.hidden)return;
 s.style.right=s.style.width=s.style.visibility="";
 var m=h.querySelector(".hn"),box=function(e){var g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect()},
  hit=function(a,b){return Math.min(a.right,b.right)-Math.max(a.left,b.left)>4?Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top):0},
  tx=[].filter.call((h.querySelector(".hsd.on")||h).querySelectorAll(".hk,.ht,.hs"),function(e){return e.offsetWidth}),
  over=function(){var a=s.getBoundingClientRect(),o=0;tx.forEach(function(e){o=Math.max(o,hit(a,box(e)))});return o};
 if(m&&m.offsetWidth&&hit(s.getBoundingClientRect(),m.getBoundingClientRect())>4)s.style.right=Math.round(h.getBoundingClientRect().right-m.getBoundingClientRect().left+10)+"px";
 var w=s.offsetWidth,o=over(),f=[.8,.64,.5];
 for(var i=0;o>4&&i<f.length&&w*f[i]>=64;i++){s.style.width=Math.round(w*f[i])+"px";o=over()}
 if(o>4){if(o<=64)h.style.paddingBottom=Math.round(parseFloat(getComputedStyle(h).paddingBottom)+o+6)+"px";else s.style.visibility="hidden"}}
function seInHero(){return!!SEGH[document.documentElement.getAttribute("data-theme")]}
sePaint=$F.sePaint=function(sk){var de=document.documentElement,st=de.style,se=SE[sk],V=["--sea","--sex","--sek","--sep","--set","--seg","--seh","--sgw","--sgh","--shg","--shl","--shw","--shh","--sei"],
  art=SEA?"1":"",key=(sk||"")+"|"+seLvl()+"|"+art+"|"+(seInHero()?1:0),rk=(sk||"")+"|"+seLvl();
 if(se&&!SEA)calm(seArt);
 if(de._sek===key){seTone();return}de._sek=key;
 var ft=$("contacto"),fg=ft.querySelector(".seg"),want=!!se&&!!art&&seLvl()>=2;
 if(want&&!fg)ft.insertAdjacentHTML("afterbegin",'<span class="seg"></span>');else if(!want&&fg)fg.remove();
 var hg=$("seH"),wh=want&&!seInHero();if(wh&&!hg)$("brand").closest("header").insertAdjacentHTML("beforeend",'<span class="seg" id="seH"></span>');else if(!wh&&hg)hg.remove();
 if(!se){de.removeAttribute("data-se");de.removeAttribute("data-sel");V.forEach(function(v){st.removeProperty(v)});de._ser="";seRain("");seTone();return}
 de.setAttribute("data-se",sk);de.setAttribute("data-sel",seLvl());
 st.setProperty("--sea","linear-gradient(90deg,"+se.a+","+se.b+" 50%,"+se.a+")");st.setProperty("--sex",se.x);st.setProperty("--sek",se.k);
 st.setProperty("--sep",sePat(se));st.setProperty("--set",seTr(se.tr));
 if(art){var g=seGar(sk);st.setProperty("--seg",g[0]);st.setProperty("--sgw",g[1]+"px");st.setProperty("--sgh",g[2]+"px");st.setProperty("--seh",se.gl?seGar(sk,1)[0]:"none");
  g=seGar(sk,0,1);st.setProperty("--shg",g[0]);st.setProperty("--shw",g[1]+"px");st.setProperty("--shh",g[2]+"px");st.setProperty("--shl",se.gl?seGar(sk,1,1)[0]:"none")}
 seTone();
 if(de._ser!==rk){de._ser=rk;if(seLvl()>=3)seRain(sk,SEF!=null);else seRain("")}};
seHero=$F.seHero=function(){var sk=seKey(),se=SE[sk],a=seKit(sk);if(!se||!SEA||seLvl()<2)return"";
 return(seInHero()?'<span class="seg"></span>':"")+(a&&a.s?'<span class="ses"><svg viewBox="0 0 200 150" aria-hidden="true">'+a.s.map(function(q){
  return'<g transform="translate('+q[1]+" "+q[2]+") rotate("+(q[4]||0)+" "+q[3]/2+" "+q[3]/2+") scale("+(q[3]/48).toFixed(3)+')">'+seObj(q[0])+"</g>"}).join("")+"</svg></span>":"")};
function seRain(sk,force){var se=SE[sk],o=$("seP");if(o)o.remove();if(!se||!se.p)return;
 try{if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(!force){if(sessionStorage.getItem("seR")==sk)return;sessionStorage.setItem("seR",sk)}}catch(e){}
 var r=function(a,b){return a+Math.random()*(b-a)},n=innerWidth<600?12:20,c=se.pc||se.gc,h="";
 for(var i=0;i<n;i++)h+='<i style="left:'+r(1,97).toFixed(1)+"%;--s:"+r(10,19).toFixed(0)+"px;--c:"+c[i%c.length]+";--d:"+r(6,11).toFixed(1)+"s;--w:"+r(0,5).toFixed(1)+"s;--dx:"+r(-70,70).toFixed(0)+"px;--r:"+r(-220,220).toFixed(0)+'deg"></i>';
 o=document.createElement("div");o.id="seP";if(se.pu)o.className="up";
 o.style.setProperty("--m",seUri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 16">'+SG[se.p].replace(/<path (stroke|fill)="#8b9099"[^>]*>/g,"").replace(/@/g,"#000")+"</svg>"));
 o.innerHTML=h;document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},17500)}
function seList(){var d=seDay();return Object.keys(SE).map(function(k){var e=SE[k],w=seNext(k,d);
 return{k:k,n:e.n,t:e.t,a:e.a,b:e.b,x:e.x,c:e.k,tr:seTr(e.tr),i:IC[e.i],s:e.s?1:0,o:e.o?1:0,f:w?ymd(w[0]):"",u:w?ymd(w[1]):"",now:!!(w&&d>=w[0])}})}
function seTry(k){SEF=k;chrome();route(true)}
fltLoad=$F.fltLoad=function(){if(FD||FDb)return;FDb=1;getJSON("data/filters.json",2).then(function(d){FD=d||{};LK="";if(!$("vList").hidden)list();if(document.querySelector("#vBuild:not([hidden]) .kbl"))route(true);if(BD&&BD.q&&!$("vBuild").hidden&&new URLSearchParams(location.search).get("c")==null)bView()},function(){FD={}})};
function fNum(v){var m=/^([\d][\d,]*(?:\.\d+)?)\s*([^\d].*)?$/.exec(String(v).trim().replace(/^[≈~]\s*/,""));if(!m)return null;var n=parseFloat(m[1].replace(/,/g,"")),u=(m[2]||"").trim();
 if(FSC[u.toUpperCase()]){n*=FSC[u.toUpperCase()];u="MB*"}return{n:n,u:u}}
function fNice(x){if(x<=0)return 0;var e=Math.pow(10,Math.floor(Math.log10(x))),f=x/e,c=[1,1.5,2,2.5,3,4,5,6,8,10],b=c[0];c.forEach(function(k){if(Math.abs(k-f)<Math.abs(b-f))b=k});return +(b*e).toFixed(6)}
function fN(n){return n.toLocaleString("en-US")}
function fH(cs){var t=0,h=0;cs.forEach(function(c){t+=c});cs.forEach(function(c){if(c>0){var p=c/t;h-=p*Math.log2(p)}});return h}
function fltBm(bw){var m={},bs={},ok=Object.keys(bw).every(function(k){var x=Object.keys(bw[k]);if(x.length!=1||!x[0])return false;m[k]=x[0];bs[x[0]]=1;return true});
 return ok&&Object.keys(bs).length>=2?m:null}
function fltBg(name){if(FBG[name])return FBG[name];var G={};
 Object.keys(FD||{}).forEach(function(c){Object.keys(FD[c]||{}).forEach(function(s){var g=FD[c][s],i=(g.f||[]).findIndex(function(x){return x[0]===name});if(i<0)return;var bw={};
  Object.keys(g.r||{}).forEach(function(sl){var it=bySlug[sl],v=g.r[sl][i];if(!it||v==null||v==="")return;v=String(v);var w=String(it.Label||"").split(/\s+/)[0];
   (/,\s/.test(v)&&v.split(/,\s*/).every(function(p){return p.length<=14})?v.split(/,\s*/):[v]).forEach(function(p){(bw["v"+p]=bw["v"+p]||{})[w]=1})});
  var m=fltBm(bw);if(m)Object.keys(m).forEach(function(k){G[k]=G[k]===undefined||G[k]===m[k]?m[k]:null})})});
 return FBG[name]=G}
function fltBt(f){if(/^[bgt]/.test((f.opts[0]||{}).key||""))return;var bw={};f.of.forEach(function(ks,s){var w=String((fltP(s)||{}).Label||"").split(/\s+/)[0];ks.forEach(function(k){(bw[k]=bw[k]||{})[w]=1})});
 var b1=function(o){var x=Object.keys(bw[o.key]||{});return x.length==1&&x[0]?x[0]:null},bs={},
  ok=function(){bs={};return f.opts.every(function(o){var b=b1(o);if(b)bs[b]=1;return b&&o.label.split(/\s+/)[0].toLowerCase()!==b.toLowerCase()})&&Object.keys(bs).length>=2};
 if(!ok()){var G=fltBg(f.name);b1=function(o){return G[o.key]||null};if(!ok())return}
 {
   
  f.k0=f.grouped?new Set(f.opts.map(function(o){return o.grp})).size:f.opts.length;f.opts.forEach(function(o){o.grp=b1(o)});f.grouped=f.bt=1;
  f.opts.sort(function(a,b){return a.grp.localeCompare(b.grp,"es")||a.label.localeCompare(b.label,"es",{numeric:true})})}}
function fYes(v){return!/^(no|ninguna?|0|sin\b.*)$/i.test(String(v).trim())}
function fltShort(ws){if(ws.length<2)return ws.join("");var t=ws.map(function(w){return w.split(/\s+/)}),n=Math.min.apply(null,t.map(function(x){return x.length})),a=0,z=0;
 while(a<n-1&&t.every(function(x){return x[a]===t[0][a]}))a++;
 while(z<n-1-a&&t.every(function(x){return x[x.length-1-z]===t[0][t[0].length-1-z]}))z++;
 if(!a&&!z)return ws.join(" · ");
 return(a?t[0].slice(0,a).join(" ")+" ":"")+t.map(function(x){return x.slice(a,x.length-z).join(" ")}).join(" · ")+(z?" "+t[0].slice(t[0].length-z).join(" "):"")}
function fltSub(f,sub,sv){var m={};
 if(sv)Object.keys(sv).forEach(function(v){(sv[v]||[]).forEach(function(w){(m["v"+v]=m["v"+v]||{})[w]=1})});
 else Object.keys(FD||{}).forEach(function(c){Object.keys(FD[c]||{}).forEach(function(s){var g=FD[c][s],fs=g.f||[],
  i=fs.findIndex(function(x){return x[0]===f.name}),j=fs.findIndex(function(x){return x[0]===sub});if(i<0||j<0)return;
  Object.keys(g.r||{}).forEach(function(sl){var r=g.r[sl],v=r[i],w=r[j];if(v==null||v===""||w==null||w==="")return;(m["v"+v]=m["v"+v]||{})[w]=1})})});
 f.opts.forEach(function(o){var ws=Object.keys(m[o.key]||{});if(ws.length)o.sub=fltShort(ws.sort(function(a,b){return a.localeCompare(b,"es",{numeric:true})}))})}
function fltSame(f,nt){var G=(M.Same||{})[f.name];
 if(nt)f.opts.forEach(function(o){var t=nt[o.key.slice(1)];if(t)o.sub=t});
 if(!G)return;f.al={};
 G.forEach(function(g){var os=g.map(function(x){return f.opts.filter(function(o){return o.key==="v"+x})[0]}).filter(Boolean);if(os.length<2)return;
  var o=os[0],ks=os.map(function(x){return x.key}),sb=os.map(function(x){return x.sub}).filter(function(x,i,a){return x&&a.indexOf(x)===i});
  o.label=sameLb(os.map(function(x){return x.label})," / ");if(sb.length)o.sub=sb.join(" · ");ks.slice(1).forEach(function(k){f.al[k]=o.key});
  f.opts=f.opts.filter(function(x){return x===o||ks.indexOf(x.key)<0});f.of.forEach(function(s){if(ks.some(function(k){return s.has(k)})){ks.forEach(function(k){s.delete(k)});s.add(o.key)}})});
  
 var fam=function(o){return/^\D*/.exec(o.label)[0]};f.opts.sort(function(a,b){return fam(a).localeCompare(fam(b),"es")||b.label.localeCompare(a.label,"es",{numeric:true})})}
function fltGp(f,gp,g){var os=[];f.al=f.al||{};
 gp.forEach(function(G){var ks=(G.v||[]).map(function(v){return"v"+v}),gk="g"+G.n,ch=[],j=G["in"]?g.f.findIndex(function(y){return y[0]===G["in"]}):-1;
  f.of.forEach(function(s,sl){if(!ks.some(function(k){return s.has(k)}))return;s.add(gk);if(!G["in"])return;
   ks.forEach(function(k){s.delete(k)});var w=j>=0?g.r[sl][j]:null;if(w==null||w==="")return;var k="i"+w;s.add(k);
   if(!ch.some(function(o){return o.key===k}))ch.push({key:k,label:G.s?String(w):G["in"]+" "+w,n:G.s?null:fNum(String(w)),i:G.s?G.s.indexOf(String(w)):0})});
  if(G["in"]){ks.forEach(function(k){f.al[k]=gk});(G.s||[]).forEach(function(v){f.al["v"+v]="i"+v});ch.sort(function(a,b){return a.i-b.i||(a.n&&b.n?a.n.n-b.n.n:a.label.localeCompare(b.label,"es",{numeric:true}))})}
  else ks.forEach(function(k){var o=f.opts.filter(function(x){return x.key===k})[0];if(o)ch.push(o)});
  f.opts=f.opts.filter(function(x){return ks.indexOf(x.key)<0});if(!ch.length&&!Array.from(f.of.values()).some(function(s){return s.has(gk)}))return;
  os.push({key:gk,label:G.n,hd:1});ch.forEach(function(o){o.ind=1;os.push(o)})});
 f.opts=os.concat(f.opts)}
function fltCur(g){
 var its=Object.keys(g.r).filter(function(s){return fltP(s)}),out=[],srt=[];
 


 var col=function(i){var m={};its.forEach(function(s){var n=fNum(g.r[s][i]);if(n&&n.n>0)m[s]=n.n});return m},
  pos=function(nm){return g.f.findIndex(function(y){return y[0]===nm})},
  addS=function(c,k,nm,i,sn){var m=col(i);if(Object.keys(m).length<2)return;var j=c.t?pos(c.t):-1;
   

   var gj=c.g&&c.gr?pos(c.g):-1,gm=null;if(gj>=0){gm={};its.forEach(function(s){var q=c.gr.indexOf(String(g.r[s][gj]));if(q>=0)gm[s]=q})}
   srt.push({name:nm,label:c.lb||k,sn:c.pp?"":sn,o:+c.o||99,v:m,asc:!!(c.a||c.pp),pp:!!c.pp,tv:j>=0?col(j):null,ta:!!c.ta,gv:gm})};
 g.f.forEach(function(x,i){var c=x[2];if(!c)return;var k=x[0],rows=[];
  (c.ord||[]).forEach(function(e,n){if(e&&e.lb)addS(e,k,k+"~"+(n+1),i,"")});if(!c.at)return;
  its.forEach(function(s){var v=g.r[s][i];if(v!=null&&v!=="")rows.push([s,String(v)])});if(!rows.length)return;
  if(c.at=="s"){addS(c,k,k,i,c.sn||"");return}
  var f={name:k,label:c.lb||k,opts:[],of:new Map(),uso:x[1]||"",o:+c.o||99,at:c.at=="m"?"m":"x"},by=c.by||"v",w1=function(t){return t.split(/\s+/)[0]},
   add=function(s,lab,key){if(!f.of.has(s))f.of.set(s,new Set());f.of.get(s).add(key);if(!f.opts.some(function(o){return o.key===key}))f.opts.push({key:key,label:lab})};
  if(by=="t"){rows.forEach(function(r){if(c.is!=null?r[1]===String(c.is):fYes(r[1]))add(r[0],c.on||k,"t1")});f.tog=1;f.label=c.on||k;
   if(!f.opts.length||f.of.size===its.length)return;out.push(f);return}
  if(by=="w"){rows.forEach(function(r){var w=(g.w&&g.w[r[0]]&&g.w[r[0]][i])||w1(r[1]);add(r[0],w,"g"+w)});    f.opts.sort(function(a,b){return a.label.localeCompare(b.label,"es")})}
  else if(by=="g"){rows.forEach(function(r){add(r[0],r[1],"v"+r[1])});f.opts.forEach(function(o){o.grp=w1(o.label)});f.grouped=1;
   f.opts.sort(function(a,b){return a.grp.localeCompare(b.grp,"es")||a.label.localeCompare(b.label,"es",{numeric:true})})}
  else if(by=="n"){
   var us0={};rows.forEach(function(r){var n=fNum(r[1]);if(n)us0[n.u]=(us0[n.u]||0)+1});var u=Object.keys(us0).sort(function(a,b){return us0[b]-us0[a]})[0];
   var cuts=(c.cuts||[]).map(Number).filter(function(n){return n>0}).sort(function(a,b){return a-b});if(u==null||!cuts.length||u==="MB*")return;
   var vs=rows.map(function(r){var n=fNum(r[1]);return n&&n.u===u?[r[0],n.n]:null}).filter(Boolean),us=u?" "+u:"",
    small=vs.every(function(p){return p[1]===Math.round(p[1])&&p[1]<100}),bj=function(n){var j=0;while(j<cuts.length&&n>=cuts[j])j++;return j},mm={};
   vs.forEach(function(p){var j=bj(p[1]);mm[j]=mm[j]||[p[1],p[1]];mm[j][0]=Math.min(mm[j][0],p[1]);mm[j][1]=Math.max(mm[j][1],p[1])});
    
   var lbl=function(j){if(j===cuts.length)return fN(cuts[j-1])+us+" o más";if(small){var a=mm[j];return a[0]===a[1]?fN(a[0])+us:fN(a[0])+" – "+fN(a[1])+us}
    return j===0?"Menos de "+fN(cuts[0])+us:fN(cuts[j-1])+" – "+fN(cuts[j])+us};
   vs.forEach(function(p){var j=bj(p[1]);add(p[0],lbl(j),"b"+j)});f.opts.sort(function(a,b){return +a.key.slice(1)-+b.key.slice(1)})}
  else if(by=="h"){var hc=(c.cuts||[]).map(Number).filter(function(n){return n>0});rows.forEach(function(r){var n=fNum(r[1]);if(n)hc.forEach(function(t){if(n.n<=t)add(r[0],"Hasta "+fN(t)+(n.u?" "+n.u:""),"h"+t)})});
   f.opts.sort(function(a,b){return +a.key.slice(1)-+b.key.slice(1)})}
  else if(by=="m"){var mv=rows.map(function(r){var n=fNum(r[1]);return n?[r[0],n,r[1]]:null}).filter(Boolean),mo={};    
   mv.forEach(function(p){mo["v"+p[2]]=p[1]});var mk=Object.keys(mo).sort(function(a,b){return mo[a].n-mo[b].n});
   mk.forEach(function(k){mv.forEach(function(p){if(p[1].u===mo[k].u&&p[1].n>=mo[k].n)add(p[0],k.slice(1)+" o más",k)})})}
  else{rows.forEach(function(r){var ps=/,\s/.test(r[1])&&r[1].split(/,\s*/).every(function(p){return p.length<=14})?r[1].split(/,\s*/):[r[1]];ps.forEach(function(p){add(r[0],p,"v"+p)})});
   f.opts.sort(function(a,b){var x=fNum(a.label),y=fNum(b.label);if(x&&y&&x.u===y.u)return x.n-y.n;return a.label.localeCompare(b.label,"es",{numeric:true})});if(f.uso.indexOf("c")>=0)fltBt(f)}
  if(c.gp&&by=="v")fltGp(f,c.gp,g);if(f.opts.length<2)return;if(c.sub&&by=="v")fltSub(f,c.sub,c.subv);if(by=="v")fltSame(f,c.nt);if(f.opts.length>1)out.push(f)});
 out.sort(function(a,b){return(a.at=="m"?0:1)-(b.at=="m"?0:1)||a.o-b.o});srt.sort(function(a,b){return a.o-b.o});
 return{fields:out,np:Math.min(3,out.filter(function(f){return f.at=="m"}).length),sorts:srt,cur:1}}
fltBuild=$F.fltBuild=function(g){
 if(g.f.some(function(x){return x[2]&&x[2].at}))return fltCur(g);
 var its=Object.keys(g.r).filter(function(s){return fltP(s)}),n=its.length,raw={},order=[],uso={};
 g.f.forEach(function(x,i){uso[x[0]]=x[1]||""});
 its.forEach(function(s){g.r[s].forEach(function(v,i){if(v==null||v==="")return;var k=g.f[i][0];if(!raw[k]){raw[k]=[];order.push(k)}raw[k].push([s,String(v)])})});
 var out=[];if(n<4)return{fields:[],np:0};
  
 order.forEach(function(k){if(/^(marca|ensamble)$/i.test(k))return;
  var rows=raw[k],cov=new Set(rows.map(function(r){return r[0]})).size/n,f={name:k,opts:[],of:new Map()};if(cov<.4)return;
  var nums=rows.map(function(r){return fNum(r[1])}),units={};nums.forEach(function(x){if(x)units[x.u]=(units[x.u]||0)+1});
  var u=Object.keys(units).sort(function(a,b){return units[b]-units[a]})[0],numeric=nums.filter(function(x){return x&&x.u===u}).length>=rows.length*.8,
   distinct=new Set(rows.map(function(r){return r[1]})).size;
  var add=function(s,lab,key){if(!f.of.has(s))f.of.set(s,new Set());f.of.get(s).add(key);if(!f.opts.some(function(o){return o.key===key}))f.opts.push({key:key,label:lab})};
  if(numeric&&distinct>5){
   if(u==="MB*")return;
   var vals=rows.map(function(r){var x=fNum(r[1]);return x&&x.u===u?x.n:null}).filter(function(x){return x!=null}).sort(function(a,b){return a-b}),k3=vals.length>=24?4:3,cuts=[];
   for(var i=1;i<k3;i++){var c=fNice(vals[Math.floor(vals.length*i/k3)]);if(cuts.indexOf(c)<0&&c>vals[0]&&c<=vals[vals.length-1])cuts.push(c)}
   cuts.sort(function(a,b){return a-b});if(!cuts.length)return;
    
   var us=u?" "+u:"",small=vals.every(function(v){return v===Math.round(v)&&v<100}),mm={},bj=function(x){var j=0;while(j<cuts.length&&x>=cuts[j])j++;return j};
   vals.forEach(function(v){var j=bj(v);mm[j]=mm[j]||[v,v];mm[j][0]=Math.min(mm[j][0],v);mm[j][1]=Math.max(mm[j][1],v)});
   var lbl=function(j){if(small){var a=mm[j];return a[0]===a[1]?fN(a[0])+us:fN(a[0])+" – "+fN(a[1])+us}
    if(j===0)return"Menos de "+fN(cuts[0])+us;if(j===cuts.length)return fN(cuts[j-1])+us+" o más";return fN(cuts[j-1])+" – "+fN(cuts[j])+us};
   rows.forEach(function(r){var x=fNum(r[1]);if(!x||x.u!==u)return;var j=bj(x.n);add(r[0],lbl(j),"b"+j)});
   f.opts.sort(function(a,b){return +a.key.slice(1)-+b.key.slice(1)});
  }else if(!numeric&&distinct>4&&(function(){var q={};rows.forEach(function(r){q[r[1].split(/\s+/)[0]]=1});var n2=Object.keys(q).length;return n2>=2&&n2<=7&&n2<=distinct*.75})()){
    
   var w1=function(x){return x.split(/\s+/)[0]};
   if(distinct>rows.length*.6){if(/^modelo$/i.test(k))return;rows.forEach(function(r){var w=w1(r[1]);add(r[0],w,"g"+w)})}
   else{rows.forEach(function(r){add(r[0],r[1],"v"+r[1])});f.opts.forEach(function(o){o.grp=w1(o.label)});f.grouped=1}
   f.opts.sort(function(a,b){return(a.grp||"").localeCompare(b.grp||"","es")||a.label.localeCompare(b.label,"es",{numeric:true})});
  }else if(!numeric&&distinct>7)return;
  else{rows.forEach(function(r){var ps=/,\s/.test(r[1])&&r[1].split(/,\s*/).every(function(p){return p.length<=14})?r[1].split(/,\s*/):[r[1]];ps.forEach(function(p){add(r[0],p,"v"+p)})});
   f.opts.sort(function(a,b){var x=fNum(a.label),y=fNum(b.label);if(x&&y&&x.u===y.u)return x.n-y.n;return a.label.localeCompare(b.label,"es",{numeric:true})})}
   
  if((uso[k]||"").indexOf("c")>=0)fltBt(f);
  var cnt=f.opts.map(function(o){var c=0;f.of.forEach(function(s){if(s.has(o.key))c++});return c});
  if(f.opts.length<2||Math.max.apply(null,cnt)/f.of.size>.85)return;
  f.uso=uso[k]||"";var kE=f.k0?f.k0:f.grouped?new Set(f.opts.map(function(o){return o.grp})).size:f.opts.length;
  f.score=cov*Math.min(fH(cnt),2)*(kE>4?4/kE:1)*(f.uso.indexOf("c")>=0?1.5:f.uso?1.2:.6);f.label=f.label||k;out.push(f)});
  
 var key1=function(f,s){var x=f.of.get(s);return x?Array.from(x).sort().join("|"):null},
  says=function(s,c){var gr={};its.forEach(function(it){var a=key1(s,it),b=key1(c,it);if(a==null||b==null)return;(gr[a]=gr[a]||{})[b]=(gr[a][b]||0)+1});
   var tot=0,hc=0,al={};Object.keys(gr).forEach(function(a){var o=gr[a],t=0;Object.keys(o).forEach(function(b){t+=o[b];al[b]=(al[b]||0)+o[b]});tot+=t;hc+=t*fH(Object.keys(o).map(function(b){return o[b]}))});
   var h0=fH(Object.keys(al).map(function(b){return al[b]}));return tot&&h0>0&&tot/Object.keys(gr).length>=3&&hc/tot/h0<.2},
  better=function(c,s){var cc=c.uso.indexOf("c")>=0,sc=s.uso.indexOf("c")>=0;if(cc!==sc)return cc;return c.opts.length<s.opts.length},picked=[];
 out.sort(function(a,b){return b.score-a.score}).forEach(function(c){var red=null;picked.forEach(function(s){if(!red&&says(s,c))red=s});
  if(red&&(c.uso.indexOf("c")>=0&&red.uso.indexOf("c")<0||says(c,red)&&better(c,red))){picked[picked.indexOf(red)]=c;return}if(!red)picked.push(c)});
 picked.sort(function(a,b){return(a.uso?0:1)-(b.uso?0:1)||b.score-a.score});
 return{fields:picked,np:Math.max(1,Math.min(3,picked.filter(function(f){return f.uso}).length))}};
function fltP(s){return bySlug[s]||FXP[s]}
fltG=$F.fltG=function(c,s,pool){var g=FD[c]&&FD[c][s],xs=pool.filter(function(p){return p.Fl&&p.Fl.length&&!bySlug[p.slug]});if(!xs.length)return g;
 var f=g?g.f.map(function(x){return x.slice()}):[],r={},w={};if(g){Object.keys(g.r).forEach(function(k){r[k]=g.r[k].slice()});Object.keys(g.w||{}).forEach(function(k){w[k]=g.w[k]})}
 xs.forEach(function(p){var row={},bw={};FXP[p.slug]=p;
  p.Fl.forEach(function(x){var i=f.findIndex(function(y){return y[0]===x[0]});if(i<0){i=f.length;f.push([x[0],x[1]||""].concat(x[2]?[x[2]]:[]))}
   else if(x[2]&&f[i].length<3)f[i].push(x[2]);row[i]=x[3];if(x[4])bw[i]=x[4]});
  r[p.slug]=row;if(Object.keys(bw).length)w[p.slug]=bw});
 Object.keys(r).forEach(function(k){var v=r[k],a=[];for(var i=0;i<f.length;i++)a.push(Array.isArray(v)?(i<v.length?v[i]:null):(v[i]==null?null:v[i]));r[k]=a});
 return{f:f,r:r,w:w}};
fltOk=$F.fltOk=function(X,slug,skip){for(var k in FS){if(k===skip||!FS[k].length)continue;var f=X.fields.filter(function(x){return x.name===k})[0];if(!f)continue;var s=f.of.get(slug);if(!s||!FS[k].some(function(o){return s.has(o)}))return false}return true};
function fltAv(f,pool){var ok=new Set();pool.forEach(function(p){if(!fltOk(FX,p.slug,f.name))return;var s=f.of.get(p.slug);if(s)s.forEach(function(k){ok.add(k)})});return ok}
function fltLab(f,k){var o=f.opts.filter(function(x){return x.key===k})[0];return o?o.label:k}
function fltTx(f){var a=FS[f.name]||[];if(!a.length||f.tog)return esc(f.label);
  
 if(f.grouped&&FX&&FX.pool){var av=fltAv(f,FX.pool),gs=[],rest=a.slice();f.opts.forEach(function(o){if(gs.indexOf(o.grp)>=0)return;var ks=f.opts.filter(function(x){return x.grp===o.grp&&(av.has(x.key)||a.indexOf(x.key)>=0)}).map(function(x){return x.key});
   if(ks.length>1&&ks.every(function(k){return a.indexOf(k)>=0})){gs.push(o.grp);rest=rest.filter(function(k){return ks.indexOf(k)<0})}});
  if(gs.length&&!rest.length)return esc(gs.join(", "))}if(a.length==1){var l=fltLab(f,a[0]);return esc(/^(sí|no|\d+)$/i.test(l)?f.label+": "+l:l)}return esc(f.label)+" · "+a.length}
fltSorts=$F.fltSorts=function(){var s=$("sort");if(!s)return;var want=(FX&&FX.sorts)||[],has=function(v){return want.some(function(x){return"f:"+x.name===v})};
 if(!FX&&M.Filt&&F.subcategory&&!FD)return;
 [].slice.call(s.options).forEach(function(o){if(/^f:/.test(o.value)&&!has(o.value))o.remove()});
 

 var g=s.querySelector("optgroup.fso");if(!g&&want.length){g=document.createElement("optgroup");g.className="fso";g.label="";s.appendChild(g)}
 want.forEach(function(x){var o=[].filter.call(s.options,function(o){return o.value==="f:"+x.name})[0];if(!o){o=document.createElement("option");o.value="f:"+x.name;g.appendChild(o)}
   
  if(o.textContent!==x.label)o.textContent=x.label;o.setAttribute("data-icon","spark");o.setAttribute("data-x","1");
  if(x.sn&&x.sn!==x.label)o.setAttribute("data-sub","Según "+x.sn);else o.removeAttribute("data-sub")});
 if(g&&!g.children.length)g.remove();
 if(/^f:/.test(F.sort)&&!has(F.sort))F.sort="new";if(s.value!==F.sort)s.value=F.sort};
function fltNP(){var n=Math.min(FX.np,matchMedia("(max-width:599px)").matches?2:3);return FX.fields.length-n===1?n+1:n}
fltPaint=$F.fltPaint=function(pool){var tl=document.querySelector("#vList>.tools");if(!FX||!FX.fields.length){if($("flt"))$("flt").hidden=$("fltT").hidden=true;if(tl)tl.classList.remove("hasf");return}
 if(!$("flt")){var a=document.createElement("div");a.id="flt";tl.insertBefore(a,$("sort"));var b=document.createElement("div");b.id="fltT";tl.parentNode.insertBefore(b,tl.nextSibling)}
 tl.classList.add("hasf");var np=fltNP(),main=FX.fields.slice(0,np),rest=FX.fields.slice(np);FX.pool=pool;
 $("flt").hidden=false;$("flt").innerHTML=main.map(function(f){if(f.tog)return'<button type="button" class="fltb'+(FS[f.name]?" on":"")+'" data-flt="'+esc(f.name)+'" aria-pressed="'+!!FS[f.name]+'"><span>'+esc(f.label)+"</span>"+(FS[f.name]?FCHK:"")+"</button>";
  return'<button type="button" class="fltb'+(FS[f.name]?" on":"")+'" data-flo="'+esc(f.name)+'"><span>'+fltTx(f)+"</span>"+FARR+"</button>"}).join("")+
  (rest.length?'<button type="button" class="fltb'+(rest.some(function(f){return FS[f.name]})?" on":"")+'" data-flo="*">'+FSLD+"<span>Más filtros</span></button>":"");
 var h="";FX.fields.forEach(function(f){var a=FS[f.name]||[],done={};a.forEach(function(k){var o=f.opts.filter(function(x){return x.key===k})[0];
   if(f.grouped&&o){if(done[o.grp])return;var av=fltAv(f,pool),ks=f.opts.filter(function(x){return x.grp===o.grp&&(av.has(x.key)||a.indexOf(x.key)>=0)});
    if(ks.length>1&&ks.every(function(x){return a.indexOf(x.key)>=0})){done[o.grp]=1;h+='<span class="fltg">'+esc(o.grp)+'<button type="button" aria-label="Quitar" data-flx="'+esc(f.name)+'" data-flg="'+esc(o.grp)+'">✕</button></span>';return}}
   h+='<span class="fltg">'+esc(fltLab(f,k))+'<button type="button" aria-label="Quitar" data-flx="'+esc(f.name)+'" data-flk="'+esc(k)+'">✕</button></span>'})});
 $("fltT").hidden=!h;$("fltT").innerHTML=h+(fltN()>1?'<button type="button" class="fltc" data-flc>Quitar todo</button>':"");if(FO)FO.paint()};
function fltOne(f){return!!f&&!f.tog}
fltSet=$F.fltSet=function(name,keys,on){var f0=FX&&FX.fields.filter(function(x){return x.name===name})[0],a=fltOne(f0)&&on?[]:(FS[name]||[]).filter(function(k){return keys.indexOf(k)<0});if(on)a=a.concat(fltOne(f0)?keys.slice(0,1):keys);if(a.length)FS[name]=a;else delete FS[name];go(qs(),true)};
function fltSb(o){return o.sub?'<small class="fsb">'+esc(o.sub)+"</small>":""}
fltOpen=$F.fltOpen=function(name,btn){if(FO)FO.close();var wide=matchMedia("(min-width: 600px) and (pointer: fine)").matches,ov=document.createElement("div");ov.className="nsov"+(wide?" w":"");
 var fs=name=="*"?FX.fields.slice(fltNP()):FX.fields.filter(function(f){return f.name===name}),t=name=="*"?"Más filtros":fs[0]&&fs[0].label;if(!fs.length)return;
 

 function rows(){return fs.filter(fltOne).map(function(f){var a=FS[f.name]||[],av=fltAv(f,FX.pool),br=f.bt||f.grouped,last=null,o="";
   f.opts.forEach(function(x){var on=a.indexOf(x.key)>=0;if(br&&x.grp!==last){if(last!==null)o+="</optgroup>";o+='<optgroup label="">';last=x.grp}
    o+='<option value="'+esc(x.key)+'"'+(on?" selected":"")+(!on&&!av.has(x.key)?" disabled":"")+(br&&x.grp?' data-n="'+esc(x.grp)+'"':"")+(x.sub?' data-sub="'+esc(x.sub)+'"':"")+">"+
     esc(f.grouped?x.label.slice(x.grp.length).trim()||x.label:x.label)+"</option>"});if(last!==null)o+="</optgroup>";
   return'<div class="fxr"><span>'+esc(f.label)+'</span><select data-fxs="'+esc(f.name)+'" aria-label="'+esc(f.label)+'"><option value="">Cualquiera</option>'+o+"</select></div>"}).join("")+
  fs.filter(function(f){return!fltOne(f)}).map(function(f){var on=!!FS[f.name];
   return'<button type="button" class="fxt" role="switch" aria-checked="'+on+'" data-fo="'+esc(f.name)+'" data-fk="t1"'+(!on&&!fltAv(f,FX.pool).has("t1")?" disabled":"")+"><span>"+esc(f.label)+'</span><i class="fxw"></i></button>'}).join("")}
 function body(){var h="";if(name=="*")h=rows();else fs.forEach(function(f,i){var a=FS[f.name]||[],av=fltAv(f,FX.pool),last=null;
   

   var bt=f.bt||f.grouped&&fltOne(f);
   f.opts.forEach(function(o){if(bt){if(last!==null&&o.grp!==last)h+='<div class="nssep"></div>';last=o.grp;var on=a.indexOf(o.key)>=0,off=!on&&!av.has(o.key),lb=f.bt?o.label:o.label.slice(o.grp.length).trim()||o.label;
     h+='<button type="button" class="'+(on?"on":"")+'" data-fo="'+esc(f.name)+'" data-fk="'+esc(o.key)+'"'+(off?" disabled":"")+' aria-pressed="'+on+'"><span>'+esc(lb)+fltSb(o)+"</span>"+(on?FCHK:'<i class="ftg">'+esc(o.grp)+"</i>")+"</button>";return}
    if(f.grouped&&o.grp!==last){last=o.grp;var ks=f.opts.filter(function(x){return x.grp===o.grp}),all=ks.every(function(x){return a.indexOf(x.key)>=0}),none=ks.every(function(x){return a.indexOf(x.key)<0&&!av.has(x.key)});
     h+='<button type="button" class="fgr'+(all?" on":"")+'" data-fo="'+esc(f.name)+'" data-fg="'+esc(o.grp)+'"'+(none?" disabled":"")+"><span>"+esc(o.grp)+"</span>"+(all?FCHK:"")+"</button>"}
    var on=a.indexOf(o.key)>=0,off=!on&&!av.has(o.key),lb=f.grouped?o.label.slice(o.grp.length).trim()||o.label:o.label;
    if(o.hd&&f.opts[0]!==o)h+='<div class="nssep"></div>';
    h+='<button type="button" class="'+(o.hd?"fgr":f.grouped||o.ind?"fsub":"")+(on?" on":"")+'" data-fo="'+esc(f.name)+'" data-fk="'+esc(o.key)+'"'+(off?" disabled":"")+' aria-pressed="'+on+'"><span>'+esc(lb).replace(/ o más$/,'<span style="color:var(--mut)">$&</span>')+fltSb(o)+"</span>"+(on?FCHK:o.hd?'<i class="ftg">Todos</i>':"")+"</button>"})});
  return'<div class="hd"></div>'+(t?'<div class="tt">'+esc(t)+"</div>":"")+h+(wide?"":'<div class="fok"><button type="button" class="btn" data-fd>Listo</button></div>')}
 ov.innerHTML='<div class="nsls'+(name=="*"?' fx" role="dialog" aria-label="Más filtros"':'" role="listbox"')+'></div>';var L=ov.firstChild;L.innerHTML=body();
 var close=function(){ov.remove();FO=null;document.removeEventListener("keydown",key,true);removeEventListener("resize",close)},key=function(e){if(e.key=="Escape"&&!(ov.nextElementSibling&&document.querySelectorAll(".nsov").length>1)){e.stopPropagation();close()}};
 ov.onchange=function(e){var s=e.target,n=s.getAttribute&&s.getAttribute("data-fxs");if(!n)return;var v=s.value;fltSet(n,v?[v]:FS[n]||[],!!v)};
 ov.onclick=function(e){e.stopPropagation();if(e.target.closest("[data-fd]")){close();return}var r=e.target.closest("button[data-fo]");if(!r){if(!e.target.closest(".nsls"))close();return}if(r.disabled)return;
  var f=FX.fields.filter(function(x){return x.name===r.getAttribute("data-fo")})[0];if(!f)return;
  if(r.hasAttribute("data-fg")){var g=r.getAttribute("data-fg"),av=fltAv(f,FX.pool),ks=f.opts.filter(function(x){return x.grp===g&&(av.has(x.key)||(FS[f.name]||[]).indexOf(x.key)>=0)}).map(function(x){return x.key});
   fltSet(f.name,ks,!ks.every(function(k){return(FS[f.name]||[]).indexOf(k)>=0}))}
  else{var k=r.getAttribute("data-fk"),nw=(FS[f.name]||[]).indexOf(k)<0;fltSet(f.name,[k],nw);if(nw&&fltOne(f))close()}};
 document.addEventListener("keydown",key,true);document.body.appendChild(ov);
 var place=function(){if(!wide)return;var b=document.querySelector('#flt [data-flo="'+name.replace(/"/g,'\\"')+'"]')||btn,r=b.getBoundingClientRect(),vw=innerWidth,bl=innerHeight-r.bottom-12;
  L.style.cssText="position:fixed;left:"+Math.max(8,Math.min(r.left,vw-(name=="*"?342:268)))+"px;top:"+(r.bottom+4)+"px;min-width:"+Math.max(r.width,name=="*"?330:220)+"px;max-width:"+Math.min(360,vw-16)+"px;max-height:"+Math.max(200,Math.min(420,bl))+"px"};
 place();if(wide)addEventListener("resize",close);
 FO={close:close,paint:function(){var y=L.scrollTop;L.innerHTML=body();L.scrollTop=y;place()}}};
lnSheet=$F.lnSheet=function(L,slug){var ov=document.createElement("div"),h="",V=(L.v||[]),S=[],R=[],G=[],me=bySlug[slug],sel=L.n,ax="",i,j,n;ov.className="adsh";
 L.g.forEach(function(g){g.l.forEach(function(x){(x.s?S:R).push({x:x,t:g.t,s:x.s||0})})});if(S.length<2){R=S.concat(R);S=[]}
 S=S.map(function(o,k){return[o,k]}).sort(function(a,b){return a[0].s-b[0].s||a[1]-b[1]}).map(function(o){return o[0]});n=S.length;
 function pic(x){var p=null,r,k,q,l;if(me&&x.n==L.n)p=me;else if(me&&x.m)try{r=new RegExp(x.m,"i");for(k=0;k<all.length&&!p;k++){q=all[k];l=String(q.Label||"");
   if(q.SubCategory==me.SubCategory&&l.toLowerCase().indexOf(L.b.toLowerCase()+" ")==0&&r.test(l.slice(L.b.length+1)))p=q}}catch(e){}
  if(p)return'<span class="lnim"><img src="'+esc(thumb(p))+'" alt=""></span>';
  if(!x.i)return"";var c='<span class="lnic"><svg viewBox="0 0 24 24" aria-hidden="true">'+x.i+"</svg></span>";return x.s&&n?'<span class="lnim">'+c+"</span>":c}
 if(n){for(i=0;i<n;i=j){for(j=i+1;j<n&&S[j].t==S[i].t;j++);ax+='<span class="lnax" style="grid-column:'+(i+1)+"/"+(j+1)+'">'+esc(S[i].t)+"</span>"}
  S.forEach(function(o,k){if(k&&S[k-1].s==o.s)G[G.length-1].l.push(o);else G.push({k:k,l:[o]})});
  h='<div class="lnsc'+(n>4?" nar":"")+'" style="grid-template-columns:repeat('+n+',minmax(0,'+(n>4?"1fr":"130px")+'))">'+G.map(function(g,q){return'<div class="lnlv" style="grid-column:'+(g.k+1)+"/span "+g.l.length+";--r:"+(G.length>1?(q/(G.length-1)).toFixed(3):.5)+'">'+g.l.map(function(o){return'<button type="button" class="lnst'+(o.x.n==L.n?" me":"")+'" data-l="'+esc(o.x.n)+'">'+pic(o.x)+'<span class="lnbk"><span>'+esc(o.x.n)+"</span></span></button>"}).join("")+"</div>"}).join("")+'<i class="lnft"></i>'+ax+"</div>"}
 h+='<div class="lnpn" aria-live="polite"></div>';
 if(R.length)h+=(n?"<h4>Otras líneas</h4>":'<h4></h4>')+'<div class="lnot">'+R.map(function(o){return'<button type="button" data-l="'+esc(o.x.n)+'">'+pic(o.x)+"<span>"+esc(o.x.n)+"</span></button>"}).join("")+"</div>";
 if(V.length)h+="<h4>Lo que añade cada versión</h4><dl>"+V.map(function(x){var c=x.on?' class="on"':"";return"<dt"+c+">"+esc(x.n)+"</dt><dd"+c+">"+esc(x.d)+"</dd>"}).join("")+"</dl>";
 ov.innerHTML='<div class="adbx lnsh" role="dialog" aria-modal="true" aria-label="Las líneas de '+esc(L.b)+'"><div class="adhd"><b>Las líneas de '+esc(L.b)+'</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+"</button></div>"+h+"</div>";
 function pick(k){sel=k;[].forEach.call(ov.querySelectorAll("[data-l]"),function(b){var y=b.getAttribute("data-l")==k;b.classList.toggle("on",y);b.setAttribute("aria-pressed",y)});
  S.concat(R).forEach(function(o){var x=o.x;if(x.n==k)ov.querySelector(".lnpn").innerHTML=(k==L.n?"<em>La de este artículo</em>":"")+"<b>"+esc(x.n)+"</b>"+(x.q?"<i>«"+esc(x.q)+"»</i>":"")+"<p>"+esc(x.d)+"</p>"})}
 pick(sel);
 function close(){ov.remove();window.removeEventListener("keydown",key,true);if(!document.querySelector(".adsh"))document.body.classList.remove("adon")}
 function key(ev){if(ev.key=="Escape"&&ov===etTop()){ev.stopPropagation();close()}}
 ov.onclick=function(ev){var t=ev.target.closest&&ev.target.closest("[data-l]");if(t)pick(t.getAttribute("data-l"));else if(ev.target===ov||ev.target.closest&&ev.target.closest(".adcl"))close()};
 window.addEventListener("keydown",key,true);document.body.appendChild(ov);document.body.classList.add("adon");
 ov.querySelector(".adcl").focus({preventScroll:true})};
zPaint=$F.zPaint=function(){if(!gal)return;var z=$("zoom"),n=gal.imgs.length,p=gal.ks?bySlug[gal.ks[gal.i]]:gal.x||bySlug[gal.slug];if(z._zr)z._zr();z.firstChild.src=gal.imgs[gal.i];$("zPr").hidden=$("zNx").hidden=n<2;
 $("zCap").innerHTML=p?esc(p.Label)+(n>1?"<b>"+(gal.i+1)+" / "+n+"</b>":""):""};
czZoom=$F.czZoom=function(slug){var p=bySlug[slug];if(!p)return;gal={slug:slug,imgs:["images/products/"+enc(slug)+"-1.webp?v="+p.v],i:0,cz:1};zOpen();
 getJSON("data/products/"+enc(slug)+".json").then(function(d){if(!gal||gal.slug!==slug||!gal.cz||!d.Images||!d.Images.length)return;
  gal.imgs=d.Images.map(function(x){return"."+x+"?v="+p.v});if(!$("zoom").hidden)zPaint()}).catch(function(){})};
function pyDig(){return M.Pay.on.filter(function(k){return PYD.indexOf(k)>=0})}
function pyKeys(){var D=pyDig(),K=[];M.Pay.on.forEach(function(k){if(D.length<2||PYD.indexOf(k)<0)K.push(k);else if(K.indexOf("dig")<0)K.push("dig")});
 if(D.length>1){D=D.map(function(k){return PYN[k]});PYN.dig=D.slice(0,-1).join(", ")+" o "+D[D.length-1]}return K.concat("otra")}
function pyF(k){var F=M.Pay.fee||{};return k=="dig"?Math.max.apply(null,pyDig().map(function(x){return F[x]||0})):F[k]||0}
function pySel(){var k="";try{k=OS.getItem("pay")||""}catch(e){}var K=pyKeys();if(PYD.indexOf(k)>=0&&K.indexOf("dig")>=0)k="dig";return k=="mix"||K.indexOf(k)>=0?k:K[0]}
function pyCur(k){return k=="cup"?"CUP":k=="eur"?"EUR":"USD"}
function pyRaw(){var o=null,v={},src;try{o=JSON.parse(OS.getItem("paymx")||"null")}catch(e){}
 if(o&&typeof o=="object"){src=o.v&&typeof o.v=="object"?o.v:o;pyKeys().forEach(function(k){var n=+src[k];if(k!="otra"&&n>0)v[k]=Math.round(n*100)/100})}
 return{v:v}}
function pyMxSet(R){try{OS.setItem("paymx",JSON.stringify({v:R.v}))}catch(e){}}
function pyVuN(u){var x=PYR&&PYR.u?pyEst(pyDd()):0,d=Math.floor(u+1e-6),c=u-d;return{d:d,c:x&&c>0.004?Math.floor(c*x/50+1e-6)*50:0}}
function pyVu(u){var x=PYR&&PYR.u?pyEst(pyDd()):0,d,c,L=[];if(u<0.005)return"";
 d=Math.floor(u+1e-6);if(d)L.push("$"+d+" USD");c=u-d;
 if(c>0.004)L.push(x?(Math.floor(c*x/50+1e-6)*50?pyN(Math.floor(c*x/50+1e-6)*50)+" CUP":""):"$"+pyN(Math.round(c*100)/100)+" en CUP");
 return L.filter(Boolean).join(" + ")}
function pyStep(k){if(k=="cup"&&PYR&&PYR.u)return pyBill(pyEst(pyDd()));return PYS[k]||0.01}
function pyR(k){return k=="cup"?!!PYR:k=="eur"?!!(PYR&&PYR.e):true}
function pyCupL(){var L=M.Pay.cupl;return L&&L.length==2?L:[50,200]}
function pyEst(n){var g=0;if(PYR.d)g=Math.max(0,Math.round((etDay(0)-new Date(PYR.d+"T12:00:00"))/864e5)||0);
 return Math.ceil(Math.max(PYR.u,PYR.u+(PYR.s||0)*(n+g))/5-1e-9)*5}
function pyBill(x){var g=x/10,b=PYB[0];PYB.forEach(function(v){if(Math.abs(Math.log(v/g))<Math.abs(Math.log(b/g)))b=v});return b}
function pyDd(){var d=0;try{d=etSel().d||0}catch(e){}return d}
function pyCupX(u){var L=pyCupL(),d=pyDd();return u<=L[0]?pyEst(d):u<=L[1]?pyEst(d+1):null}
function pyTm(){return!!(TX&&!COMO)}
function pyEx(){var f=pyF("eur");return"1 EUR = $"+(PYR.e/(PYR.u*(1+f/100))).toFixed(2)}
function pyU(k,a){var f=pyF(k),L,x,d;if(!pyR(k))return null;
 if(k=="cup"){L=pyCupL();d=pyDd();x=pyEst(d);if(a/x<=L[0])return a/x;x=pyEst(d+1);return a/x<=L[1]?a/x:null}
 if(k=="eur")return a*PYR.e/(PYR.u*(1+f/100));
 return a/(1+f/100)}
function pyA(k,u){var f=pyF(k),s=pyStep(k),x;if(u<=0)return 0;if(!pyR(k))return null;
 if(k=="cup"){x=pyCupX(u);if(!x)return null;x*=u}else if(k=="eur")x=u*PYR.u*(1+f/100)/PYR.e;else x=u*(1+f/100);
 return Math.round(Math.ceil(x/s-1e-6)*s*100)/100}
function pyMs(t,R){R=R||pyRaw();var o={},c=0,n=0;pyKeys().forEach(function(k){var a=R.v[k],u;if(!(a>0))return;o[k]=a;u=pyU(k,a);if(u==null)n++;else c+=u});
 var r=Math.round((t-c)*100)/100;if(Math.abs(r)<0.005)r=0;return{c:c,r:r,n:n,o:o}}
function pyTo(t,k,R0){var R=R0?{v:Object.assign({},R0.v)}:pyRaw(),m=pyMs(t,R),o={v:Object.assign({},R.v)},m0,a,m2,cap=0;if(!pyR(k))return null;
 delete o.v[k];m0=pyMs(t,o);if(m0.n||!m.n&&!m.r)return null;
 a=m0.r>0.004?pyA(k,m0.r):0;if(a==null&&k=="cup"){a=pyCupMax();cap=1}if(a==null||a==(m.o[k]||0))return null;
 R.v=Object.assign({},R.v);if(a>0)R.v[k]=a;else delete R.v[k];m2=pyMs(t,R);
 return m2.n||m2.r>0&&!cap||(!m.n&&m.r<0&&-m2.r>=-m.r-0.009)?null:R}
function pyBills(k){var B=M.Pay&&M.Pay.bills;return B&&B[k]||PYBS[k]||null}
function pyRep(a,D){var g,n,ds,ok,i,j;a=Math.round(a);if(a<=0)return true;if(!D.length)return false;
 g=D.reduce(function(x,y){while(y){var r=x%y;x=y;y=r}return x});if(a%g)return false;n=a/g;ds=D.map(function(d){return d/g});
 if(ds.indexOf(1)>=0||n>3e6)return true;ok=new Uint8Array(n+1);ok[0]=1;
 for(i=1;i<=n;i++)for(j=0;j<ds.length;j++)if(ds[j]<=i&&ok[i-ds[j]]){ok[i]=1;break}return!!ok[n]}
function pyFrac(m,s){return Object.keys(m.o).every(function(k){var a=m.o[k],u=pyU(k,a),B=pyBills(k),sk;if(u==null||!(u>0))return true;sk=s*a/u;
 if(!B)return sk<0.01;return pyRep(a,B.filter(function(d){return d>sk+1e-9}))})}
function pyX(m){return m.o.cup&&pyR("cup")?m.o.cup/pyU("cup",m.o.cup):PYR&&PYR.u?pyEst(pyDd()):0}
function pyFor(m){var x=pyX(m);return x?50/x:0.01}
function pyFt(t,m){var x=pyX(m),d=t-m.c,w=d>0?"Falta ":"Sobra ";d=Math.abs(d);return x&&d<1?w+pyN(Math.max(PYC,Math.round(d*x/PYC)*PYC))+" CUP":w+money(Math.abs(m.r))}
function pyBad(t){var m,k,a,st;PYBAD="";if(!pyOn()||pySel()!="mix")return"";m=pyMs(t);
 for(k in m.o){a=m.o[k];if(pyR(k)&&pyU(k,a)==null)return PYBAD="Máximo "+pyN(pyCupMax())+" en CUP";
  st=k=="cup"?PYC:pyStep(k);if(st>=1&&Math.abs(a/st-Math.round(a/st))>1e-9)return PYBAD="Revisa los billetes"}
 if(m.n)return"";
 if(t-m.c>=pyFor(m)-1e-9)return PYBAD=pyFt(t,m);if(m.r<0&&!pyFrac(m,-m.r))return PYBAD=pyFt(t,m);return""}
function pyAcu(t){var k,q,m;if(!pyOn())return"";k=pySel();if(k=="mix"){m=pyMs(t);return m.n?"Tasa por confirmar":""}q=pyQ(k,t);return q.q?q.a:""}
pyNo=$F.pyNo=function(){var b=document.querySelector(".czpy");if(b&&window.sheetNope){b.scrollIntoView({block:"nearest"});sheetNope(b)}};
function pyCupMax(){var x=pyEst(pyDd()+1),s=pyStep("cup");return Math.floor(pyCupL()[1]*x/s+1e-9)*s}
function pyBn(a){var st=pyStep("cup");return a>=st?", billetes de "+pyN(st)+" o más"+(Math.abs(a/st-Math.round(a/st))>1e-9?" salvo el pico":""):""}
function pyPt(k,a,full){var f=pyF(k),u;
  
 if(k=="cup"){u=pyU(k,a);return pyN(a)+" CUP"+(full?" en efectivo ("+(u?"tasa "+Math.round(a/u):"tasa por confirmar")+pyBn(a)+")":"")}
 if(k=="eur")return pyN(a)+" EUR"+(full?" en efectivo":"");
 if(k=="usd")return full?"$"+pyN(a)+" USD en efectivo":pyN(a)+" USD";    
 return"$"+pyN(a)+" "+PYN[k]+(full&&f?" (recargo "+f+" %)":"")}
function pyMt(m,full){return Object.keys(m.o).map(function(k){return pyPt(k,m.o[k],full)}).join(" + ")}
function pyAlt(){var L=pyKeys().slice(1).filter(function(k){return k!="otra"}).map(function(k){return k=="cup"||k=="eur"?pyCur(k):k=="dig"?pyDig().map(function(x){return PYN[x]}).join(", "):PYN[k]});
 return(L.length?L.join(", ")+", ":"")+"transferencia o combinadas"}
function pySet(k){try{OS.setItem("pay",k)}catch(e){}}
function pyRate(cb){if(PYR!==undefined)return;if(!M.Auth||!M.Auth.url){PYR=null;return}PYR=0;
 fT(M.Auth.url+"/tasa",{method:"POST",body:"{}"}).then(function(r){return r.ok?r.json():null}).then(function(d){PYR=d&&d.u?d:null;cb()}).catch(function(){PYR=null;cb()})}
function pyN(n){return n.toLocaleString("en-US",{maximumFractionDigits:2})}
function pyQ(k,t){var f=pyF(k),R=PYR,v,x,T,i,p=0;
  
 if(k=="otra")return{a:"Por acordar",q:1,w:"otra forma, acordada antes del pedido"};
 if(k=="usd")return{a:money(t),w:"$"+pyN(t)+" USD"};
 if(k=="cup"||k=="eur"){if(R===0||R===undefined)return{a:"…",q:1,w:""};if(!R||k=="eur"&&!R.e)return{a:"Se confirma",s:"La tasa se confirma con el pedido",q:1,w:"tasa por confirmar"}}
 if(k=="cup"){x=pyCupX(t);if(!x)return{a:"A consultar",s:(pyTm()?"Tasa del día "+pyN(pyEst(pyDd()))+" · en montos altos te la confirmamos":"En montos altos te confirmamos la tasa"),q:1,w:"tasa a consultar"}    ;p=pyBill(x);v=Math.max(p,Math.round(t*x/p)*p);
  return{a:pyN(v)+" CUP",s:(pyTm()?"Tasa "+pyN(x)+" · billetes":"Billetes")+" de "+pyN(p)+" o más",w:pyN(v)+" CUP (tasa "+x+", billetes de "+pyN(p)+" o más)"}}
 if(k=="eur"){v=Math.ceil(t*R.u*(1+f/100)/R.e/5-1e-6)*5;return    {a:pyN(v)+" EUR",s:pyTm()?pyEx()+(f?" (tasa + "+f+" %)":""):f?"Tasa del día + "+f+" %":"Tasa del día",w:pyN(v)+" EUR"}}
 v=f?Math.ceil(t*(1+f/100)):t;return{a:money(v),s:f?"Recargo "+f+" %":k=="dig"?PYD1:"",w:"$"+pyN(v)+" USD"+(f?" (recargo "+f+" %)":"")}}
function pyRad(k,t,on,at){var q=pyQ(k,t);
 return'<button type="button" role="radio" aria-checked="'+on+'" '+at+'="'+k+'"'+(on?' class="on"':"")+"><i></i><span>"+esc(PYN[k])+(q.s?"<small>"+esc(q.s)+"</small>":"")+"</span><b"+(q.q?' class="czq"':"")+">"+esc(q.a)+"</b></button>"}
function pyNet(t){var m=pyMs(t),o=[],j,x,v,c=[],d=PYR&&PYR.u?pyEst(pyDd()):0;
 for(j in m.o){x=j=="cup"?pyU(j,m.o[j]):null;o.push({k:j,a:m.o[j],x:x?Math.round(m.o[j]/x):null})}
 if(!m.n&&m.r<0&&!pyBad(t)){v=pyVuN(-m.r);o.forEach(function(r){if(r.k=="usd"&&v.d&&r.a>v.d){r.a-=v.d;v.d=0}if(r.k=="cup"&&v.c&&r.a>v.c){r.a-=v.c;v.c=0}});
  if(v.d)c.push({k:"usd",a:v.d,x:null});if(v.c)c.push({k:"cup",a:v.c,x:d||null})}
 return{rows:o,chg:c}}
function pyChg(t){return pyOn()&&pySel()=="mix"?pyNet(t).chg:[]}
function pyRows(t){if(!pyOn())return null;var k=pySel(),f=pyF(k),R=PYR,x,p,v,o=[],m,j;
 


 if(k=="mix")return pyNet(t).rows;
 if(k=="otra")return[{k:k,a:null}];if(k=="usd")return[{k:k,a:t}];
 if(k=="cup"){x=pyCupX(t);if(!x)return[{k:k,a:null}];p=pyBill(x);return[{k:k,a:Math.max(p,Math.round(t*x/p)*p),x:x}]}
 if(k=="eur")return[{k:k,a:R&&R.e?Math.ceil(t*R.u*(1+f/100)/R.e/5-1e-6)*5:null}];
 v=f?Math.ceil(t*(1+f/100)):t;return[{k:k,a:v}]}
function pyBox(t){if(!pyOn())return"";var K=pyKeys(),p0=K[0],k0=pySel(),alt=k0!=p0,q,m,lb,sm="",am="",cl="";
 if(k0=="mix"){m=pyMs(t);lb="Pago combinado";sm=pyMt(m)||"Sin montos todavía";
   
   
  if(pyBad(t)){am=PYBAD;cl="pyf"}else if(!m.n&&m.r<0&&pyVu(-m.r))am="Te devolvemos "+pyVu(-m.r)}
 else if(alt){q=pyQ(k0,t);lb=PYN[k0];sm=q.s||"";am=q.a;cl=q.q?"czq":""}
 

 if(!alt){lb=PYN[p0]}else if(k0!="mix"&&am==money(t))am="";
 var sb=(am.indexOf("Te devolvemos")==0?[sm,am]:[am,sm]).filter(Boolean).join(" · "),    
  

  CS=["usd","eur"],ch=k0!="mix"&&CS.indexOf(alt?k0:p0)>=0;
 return'<div class="czpy"><button type="button" class="czpf" data-pyo aria-label="Cambiar la forma de pago"><span class="czpl">Pago</span><span class="czpv"><b>'+esc(lb)+"</b>"+
  (sb?"<small"+(cl=="pyf"?' class="pyf"':"")+">"+esc(sb)+"</small>":"")+(k0=="mix"&&!cl&&m.o.cup>=pyStep("cup")?"<small>CUP en billetes de "+pyN(pyStep("cup"))+" o más</small>":"")+(ch?"<small>Cambio en USD y el pico en CUP</small>":"")+"</span>"+IC.r+"</button></div>"}
function pySheet(t){var ov=document.createElement("div"),K=pyKeys(),p0=K[0],md=pySel()=="mix"?1:0;ov.className="adsh";
 


 var D=md?pyRaw():{v:{}};
 function pyRx(a,u){var z,w;if(!a){z=pyTo(t,"cup",D);a=z&&z.v.cup||0;u=a?pyU("cup",a):0}return a&&u?Math.round(a/u):pyEst(pyDd())}
 function sum(){var m=pyMs(t,D),s=ov.querySelector(".pysum"),nb=0,vx=ov.querySelector(".pyvx"),no=0,ov_;if(!s)return;
  K.forEach(function(k){var e=ov.querySelector('[data-pe="'+k+'"]'),row=e&&e.closest(".pymr"),j=ov.querySelector('[data-pj="'+k+'"]'),f=pyF(k),a=m.o[k],st=pyStep(k),u,bad,eq,pk;if(!e)return;
    
   row.classList.toggle("off",!a);
   if(!pyR(k)){e.textContent=PYR===0?"Buscando la tasa…":"Hoy sin tasa";if(j)j.classList.add("pyh");return}
   u=a?pyU(k,a):0;eq=!a||pyCur(k)=="USD"&&!f?"":u==null?"A consultar":"Equivale a "+money(Math.round(u*100)/100);
   

   pk=k=="cup"&&a&&Math.abs(a/st-Math.round(a/st))>1e-9;if(k=="cup")st=PYC;
   bad=a&&st>=1&&Math.abs(a/st-Math.round(a/st))>1e-9;if(bad)nb++;
    
   ov_=k=="cup"&&a&&u==null;if(ov_)no++;e.classList.toggle("pyf",!!(bad||ov_));
   e.textContent=ov_?"Máximo "+pyN(pyCupMax())+" en CUP":k=="cup"&&!a?"Hasta "+pyN(pyCupMax())+" CUP":bad?(k=="usd"?"Sin monedas: dólares enteros":k=="cup"?"CUP de "+PYC+" en "+PYC:"Billetes de "+st+" "+pyCur(k)+" o más"):pk?"Billetes de "+pyN(pyStep(k))+" o más, salvo el pico":k=="cup"&&a>=pyStep(k)?"Billetes de "+pyN(pyStep(k))+" o más"+(eq?" · "+eq:""):eq||(f?"Recargo "+f+" %":k=="dig"?PYD1:"");
   

   if(pyTm()&&!ov_&&!bad&&(k=="cup"||k=="eur"))e.textContent+=(e.textContent?" · ":"")+(k=="cup"?"Tasa "+pyN(pyRx(a,u)):pyEx())});
   
  K.forEach(function(k){var j=ov.querySelector('[data-pj="'+k+'"]');if(j&&pyR(k))j.classList.toggle("pyh",!!(nb||no&&k!="cup"||!pyTo(t,k,D)))});
  

  vx.hidden=!(!nb&&!m.n&&m.r<0&&pyVu(-m.r));if(!vx.hidden){vx.querySelector("b").textContent=pyVu(-m.r)}
  s.innerHTML="<span>Total "+money(t)+'</span><span class="pyst">'+(no?'<b class="pyf">Revisa los montos</b>':nb?'<b class="pyf">Revisa los billetes</b>':m.n?"<b>Tasa por confirmar</b>":
   t-m.c>=pyFor(m)-1e-9?'<b class="pyf">'+pyFt(t,m)+"</b>":m.r<0&&!pyFrac(m,-m.r)?'<b class="pyf">'+pyFt(t,m)+"</b>":'<b class="pyok">Completo</b>')+"</span>"}
 function draw(){var k0=pySel(),R=D,h='<div class="adbx" role="dialog" aria-modal="true" aria-label="Forma de pago"><div class="adhd"><b>Forma de pago</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+"</button></div>"+
   '<div class="czdl" role="group" aria-label="Cómo"><button type="button" data-pm="0"'+(md?"":' class="on"')+' aria-pressed="'+!md+'">Una forma</button><button type="button" data-pm="1"'+(md?' class="on"':"")+' aria-pressed="'+!!md+'">Combinar</button></div>';
   
  if(!md)h+='<div class="czpy" role="radiogroup" aria-label="Forma de pago">'+K.map(function(k){return pyRad(k,t,k==k0,"data-ps")}).join("")+"</div>"+
   '<p class="czmxh pynt">Damos cambio en USD y el pico en CUP</p>';
  else h+='<div class="pymx">'+K.filter(function(k){return k!="otra"}).map(function(k){var ok=pyR(k);
    return'<div class="pymr"><span class="pynm">'+esc(PYN[k])+'<small data-pe="'+k+'"></small></span>'+
      
     '<span class="pyin"><button type="button" class="pyaj pyh" data-pj="'+k+'" aria-label="Ajustar '+esc(PYN[k])+'" title="Ajustar">'+IC.fit+"</button>"+
     '<label><input type="text" inputmode="decimal" autocomplete="off" placeholder="0" data-pa="'+k+'" value="'+(R.v[k]||"")+'"'+(ok?"":" disabled")+' aria-label="'+esc(PYN[k])+'"><i>'+pyCur(k)+"</i></label></span></div>"}).join("")+"</div>"+
    '<div class="pyvx" hidden><span>Te devolvemos</span><b></b></div>'+
   '<div class="pysum"></div><div class="adft"><button type="button" class="btn etok">Listo</button></div>';
  ov.innerHTML=h+"</div>";if(md)sum()}
  
 var dt=0;
 function put(R){D=R;dt=1}
  
 function close(ok){ov.remove();document.removeEventListener("keydown",key,true);document.body.classList.remove("adon");
  if(ok&&md){if(Object.keys(D.v).length){pyMxSet(D);pySet("mix")}else if(pySel()=="mix")pySet(p0)}cartView()}
 function key(ev){if(ev.key=="Escape"&&!document.querySelector(".nsov")&&ov===etTop()){ev.stopPropagation();close()}}
 ov.oninput=function(ev){var e=ev.target,k=e.getAttribute&&e.getAttribute("data-pa"),R,n;if(!k)return;R={v:Object.assign({},D.v)};
  n=parseFloat(String(e.value).replace(/[\s,]/g,""));if(n>0)R.v[k]=Math.round(n*100)/100;else delete R.v[k];put(R);sum()};
 ov.onclick=function(ev){var g=function(s){return ev.target.closest&&ev.target.closest(s)},b,R,k;
  if(b=g("[data-pm]")){if(+b.getAttribute("data-pm")!=md){md=+b.getAttribute("data-pm");draw()}return}
  if(b=g("[data-ps]")){pySet(b.getAttribute("data-ps"));close();return}
  if(b=g("[data-pj]")){k=b.getAttribute("data-pj");R=pyTo(t,k,D);if(R){put(R);ov.querySelector('[data-pa="'+k+'"]').value=R.v[k]||"";sum()}return}
   
  if(ev.target===ov&&dt){var L=ov.querySelector(".etok");if(L){L.classList.remove("nag");void L.offsetWidth;L.classList.add("nag")}return}
  if(g(".etok")){close(1);return}
  if(ev.target===ov||g(".adcl"))close()};
 document.addEventListener("keydown",key,true);draw();document.body.appendChild(ov);document.body.classList.add("adon");
 if(PYR===0)(function w(){setTimeout(function(){if(!ov.isConnected)return;if(PYR===0)w();else if(md)draw()},400)})()}
pyLine=$F.pyLine=function(t){if(!pyOn())return"";var k=pySel(),q,m;
 if(k=="mix"){m=pyMs(t);return"\nPago combinado: "+(pyMt(m,1)||"por acordar")+(m.n?"":m.r>0?" · falta $"+pyN(m.r)+" por acordar":m.r<0&&pyVu(-m.r)?" · te devolvemos $"+pyN(-m.r)+" ("+pyVu(-m.r)+")":"")}
 q=pyQ(k,t);return"\nPago: "+PYN[k]+(q.w?(k=="otra"?" (":" · ")+q.w+(k=="otra"?")":""):"")};
mtSt=$F.mtSt=function(){var c=getCart();if(c.mt&&typeof c.mt=="object")return c.mt;var o={};if(VAS||VC)return o;
 try{if(localStorage.getItem("mnt")=="1")o.on=1;var x=JSON.parse(localStorage.getItem("mntx")||"null");if(x&&typeof x=="object")o.x=x}catch(e){}return o};
function mtPut(f){var c=getCart(),m=mtSt();f(m);c.mt=m;setCart(c);if(!VAS&&!VC)try{localStorage.removeItem("mnt");localStorage.removeItem("mntx")}catch(e){}}
function mtSet(v){mtPut(function(m){if(v)m.on=1;else delete m.on})}
function mtParts(){return(M.Mount&&M.Mount.parts)||[]}
mtX=$F.mtX=function(){var o=mtSt().x,r={};
 if(o&&typeof o=="object")mtParts().forEach(function(p){var n=parseInt(o[p.k],10);if(n>0)r[p.k]=Math.min(n,99)});return r};
function mtXSet(o){mtPut(function(m){if(Object.keys(o).length)m.x=o;else delete m.x})}
function mtUnits(x,p){if(!x.u)return 1;try{var r=new RegExp(x.u,"i"),L=(p.Features||[]).concat([p.Label]);
 for(var i=0;i<L.length;i++){var m=r.exec(String(L[i])),n=m?parseInt(m.slice(1).filter(Boolean)[0],10):0;if(n>0)return n}}catch(e){}return 1}
function mtCount(items,ex){var P=mtParts(),c={};P.forEach(function(p){c[p.k]=0});
 items.forEach(function(i){var p=bySlug[i.productId],q=parseInt(i.qty,10)||0;if(!p||q<=0)return;
  var h=P.filter(function(x){if(!x.subs&&!x.cats&&!x.re)return false;if(x.subs&&x.subs.indexOf(p.SubCategory)<0||x.cats&&x.cats.indexOf(p.Category)<0)return false;    
   try{return!x.re||new RegExp(x.re,"i").test(p.Label)}catch(e){return false}})[0];
  if(h)c[h.k]+=q*mtUnits(h,p)});
 if(ex)Object.keys(ex).forEach(function(k){if(k in c)c[k]+=ex[k]});
 P.forEach(function(p){if(p.needs&&c[p.k]&&!p.needs.some(function(k){return c[k]}))c[p.needs[0]]=(c[p.needs[0]]||0)+c[p.k]});return c}
function mtCost(p,n){var per=parseInt(p.per,10)||0;return(+p.p||0)*(per>1?Math.ceil(n/per):n)}
function mtPcs(c){var P=mtParts(),pcs=1,has=P.some(function(p){return p.pc||+p.max>0});
 P.forEach(function(p){var m=+p.max>0?+p.max:p.pc?1:0,n=c[p.k]||0,t=has?(m?Math.ceil(n/m):0):(p.all||p.covers?n:0);if(t>pcs)pcs=t});return pcs}
function mtCalc(c){var P=mtParts(),cap=+(M.Mount&&M.Mount.cap)||0,cov={},t=0,pcs=mtPcs(c);
 P.forEach(function(p){if(c[p.k])(p.covers||[]).forEach(function(k){cov[k]=1})});
 P.forEach(function(p){if(!cov[p.k])t+=p.all&&cap?cap*(c[p.k]||0):mtCost(p,c[p.k]||0)});return cap?Math.min(t,cap*pcs):t}
mtOf=$F.mtOf=function(items,solo){var P=mtParts();if(!P.length)return null;var ex=solo?{}:mtX(),c0=mtCount(items),c=mtCount(items,ex);    
 function txt(f){return P.filter(function(x){return f(x)>0}).map(function(x){var n=f(x);return(n>1?n+" ":"")+x.n}).join(", ")}
 return{p:mtCalc(c),t:mtPcs(c),n:txt(function(x){return c0[x.k]}),x:txt(function(x){return c[x.k]-c0[x.k]})}};
mtTxt=$F.mtTxt=function(m,mi){return[m.n,m.x?(mi?"piezas mías: ":"piezas tuyas: ")+m.x:""].filter(Boolean).join(" · ")};
function mtXBox(){return'<div class="czmx"><button type="button" class="czch" data-mxo>'+(Object.keys(mtX()).length?"Cambiar piezas tuyas":"Añadir piezas tuyas")+"</button></div>"}
function mtGroups(){var g={},o=[];mtParts().forEach(function(p){if(!(+p.p>0)||p.hide)return;var sub=(p.subs&&p.subs[0])||"",cat=(p.cats&&p.cats[0])||"Componentes";
  if(!g[sub]){g[sub]={sub:sub,cat:cat,ps:[]};o.push(sub)}g[sub].ps.push(p)});
 return subOrd("Componentes",o).map(function(k){return g[k]})}
function mtSheet(on){var ov=document.createElement("div");ov.className="adsh";if(on!==1)on=0;var und=null;    
 function row(p,ex,g){var n=ex[p.k]||0,nm=p.n;if(g&&norm(nm).indexOf(norm(g)+"_")==0&&nm.length>g.length+1)nm=nm.slice(g.length+1);    
  return'<div class="czmxr'+(n?"":" z")+'"><span>'+esc(nm)+(p.unit?"<small>"+esc(p.unit)+"</small>":"")+'</span><em><button type="button" data-mx="'+esc(p.k)+':-1" aria-label="Menos"'+(n?"":" disabled")+'>−</button><b>'+n+
   '</b><button type="button" data-mx="'+esc(p.k)+':1" aria-label="Más">+</button></em></div>'}
 function draw(){var ex=mtX(),m=mtOf(getCart().items),any=Object.keys(ex).length,sl=ov.querySelector(".czmxl"),st=sl?sl.scrollTop:0;    
  ov.innerHTML='<div class="adbx mtsh" role="dialog" aria-modal="true" aria-label="Piezas tuyas"><div class="adhd"><b>Piezas tuyas</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+"</button></div>"+
   '<div class="czmxq"><p class="czmxh">Lo que traes tú y también quieres que montemos</p>'+(any?'<button type="button" class="czmxc" data-mxc>Quitar todas</button>':und?'<button type="button" class="czmxc" data-mxu>Deshacer</button>':"")+'</div><div class="czmxl">'+
   mtGroups().map(function(G){return G.ps.length>1?'<div class="czmxgr"><div class="czmxg">'+esc(G.sub)+"</div>"+G.ps.map(function(p){return row(p,ex,G.sub)}).join("")+"</div>":row(G.ps[0],ex)}).join("")+"</div>"+
   '<div class="adft"><div class="czmxt"><span>Montaje</span><b>'+(m&&m.p>0?money(m.p):"—")+"</b></div>"+
   (m&&m.t>1?'<p class="czmxn">Cuenta como '+m.t+" torres por la cantidad de componentes"+(+(M.Mount&&M.Mount.cap)?" · tope "+money(+M.Mount.cap)+" por torre":"")+"</p>":"")+
   '<button type="button" class="btn etok">Listo</button></div></div>';sl=ov.querySelector(".czmxl");if(sl)sl.scrollTop=st}
 function close(){var m;ov.remove();document.removeEventListener("keydown",key,true);document.body.classList.remove("adon");if(on&&(m=mtOf(getCart().items))&&m.p>0)mtSet(1);cartView()}
 function key(ev){if(ev.key=="Escape"&&!document.querySelector(".nsov")&&ov===etTop()){ev.stopPropagation();close()}}
 ov.onclick=function(ev){var b=ev.target.closest&&ev.target.closest("[data-mx]");
  if(b){var a=b.getAttribute("data-mx").split(":"),ex=mtX();ex[a[0]]=Math.max(0,Math.min(99,(ex[a[0]]||0)+(+a[1])));if(!ex[a[0]])delete ex[a[0]];mtXSet(ex);und=null;draw();return}
  if(ev.target.closest&&ev.target.closest("[data-mxc]")){und=mtX();mtXSet({});draw();return}    
  if(ev.target.closest&&ev.target.closest("[data-mxu]")){if(und)mtXSet(und);und=null;draw();return}
  if(ev.target===ov||ev.target.closest&&ev.target.closest(".etok,.adcl"))close()};
 document.addEventListener("keydown",key,true);draw();document.body.appendChild(ov);document.body.classList.add("adon")}
function czSt(p,q){var st=note(M.Not1,p),w=wTerm(p),u=TX&&TX.ob&&STK&&STK.u&&STK.u[p.slug],ob=null,o;
 if(u&&u[1]>0){o=TX.ob(p.slug);ob=o!=null?o:u[1]<q&&u[0]>0?"mix":true}
 if(!st&&!w&&ob==null)return"";
 var tg=ob==="mix"?'<span class="b1 czob">'+u[1]+" OpenBox + "+(q-u[1])+" normal</span>":ob?'<span class="b1 czob">OpenBox</span>':ob===false?esOn(p)?esTag(p,0):'<span class="b1">'+esc(p.St||M.ProductStatus||"Normal")+"</span>":st?esOn(p)?esTag(p,0):'<span class="b1">'+esc(st)+"</span>":ob===false?'<span class="b1">Normal</span>':"";
 if(u&&u[0]>0&&u[1]>0)tg='<button type="button" class="czsb" data-vob="'+esc(p.slug)+'" data-on="'+(ob?1:0)+'" aria-label="'+(ob===true?"Se vende OpenBox: cambiar a normal":ob?"Se vende OpenBox y normal: cambiar a todo normal":"Se vende normal: cambiar a OpenBox")+'">'+tg+'<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></button>';
 return'<div class="czsw">'+tg+(w?'<span class="czgw">'+IC.shield+"Garantía: "+esc(w)+"</span>":"")+"</div>"}
function czGone(){return cgGet().map(function(x){return'<div class="czr czg"><div class="czm"><span class="czgl">'+esc(x.l)+'</span><span class="bw am">Se agotó</span></div>'+
 '<button class="czx" data-gx="'+esc(x.s)+'" aria-label="Quitar el aviso" title="Quitar">'+IC.x+"</button></div>"}).join("")}
cartView=$F.cartView=function(){
 cartChk();var c=getCart(),v=$("vCart"),keep=ctOrd(c.items),cg=czGone();
  
 if(keep.some(function(i){return i.pa})){keep.forEach(function(i){if(i.pa){CZA[i.productId]=i.pr;i.pr=bySlug[i.productId].Price;delete i.pa}});setCart(c)}
 $("cartBtn").classList.toggle("chg",false);
 document.title="Cesta · "+(M.Title||"");
 if(!keep.length){var ch="",sg,cgw=cg?'<div class="cartbox cz">'+cg+"</div>":"";cats.forEach(function(c){if(all.some(function(p){return p.Category===c.name}))ch+=chip(c.name,false,"cat",norm(c.name))});
  if(czU&&!BL&&bList().length)bLoad();sg=csSug();
  if(!sg)v.innerHTML=cgw+(czU?'<div class="cartbox cz">'+czUndo()+"</div>":"")+'<div class="cewrap"><div id="cX"></div><div class="box cempty"><div class="ico">'+IC.cart+'</div><h2>Tu cesta está vacía</h2><p>Añade artículos desde el catálogo y aquí verás el total.</p>'+
   '<a class="btn" data-nav href="./">Ver el catálogo</a>'+(ch?'<div class="chips">'+ch+"</div>":"")+"</div></div>";
  else v.innerHTML='<div class="cartbox cz cem"><div class="czh"><h2>Tu cesta</h2><a class="czk" data-nav href="./">'+IC.l+"Seguir comprando</a></div>"+cg+czUndo()+
   '<div class="lay2"><div class="cesug">'+sg+'</div><div class="side"><div id="cX"></div><div class="box czs cempty"><div class="ico">'+IC.cart+'</div><h3>Tu cesta está vacía</h3><p>Añade artículos desde el catálogo y aquí verás el total.</p>'+
   '<a class="btn" data-nav href="./">Ver el catálogo</a>'+(ch?'<div class="chips">'+ch+"</div>":"")+"</div></div></div></div>";
  cxHook([]);return}
 var co="";try{co=localStorage.getItem("co")||""}catch(e){}if(cSig()!=co){tCk("con");tCk("ver")}
 if(!BL&&bList().length)bLoad();
 var R=cRules(keep),tot=0,n=0,rows="";
 


 var PR=TX&&TX.pr?TX.pr:null,prN=0;function pP(p){var o=PR?PR(p.slug):cqP(p.slug,p.Price);if(o!=null){if(PR)prN++;return o}return p.Price}
 keep.forEach(function(i){var p=bySlug[i.productId],q=parseInt(i.qty,10)||0,s=esc(p.slug),u=pP(p),uc=u!=p.Price;tot+=u*q;n+=q;
  rows+='<div class="czr"><button type="button" class="czp" data-cz="'+s+'" aria-label="Ver las fotos"><img loading="lazy" alt="" src="'+thumb(p)+'"><i>'+IC.full+"</i></button>"+
   '<div class="czm">'+(p.SubCategory||p.Category?"<small>"+esc(kickTx(p))+"</small>":"")+'<a data-nav href="'+pUrl(p.slug)+'">'+nmH(p)+"</a>"+czSt(p,q)+"</div>"+
   '<button class="czx" data-rm="'+s+'" aria-label="Quitar" title="Quitar">'+IC.trash+"</button>"+
   (q>1?'<div class="czu">'+money(u)+" c/u</div>":"")+
   '<div class="czc"><span class="qty"><button data-cq="-1" data-s="'+s+'" aria-label="Menos">−</button><input type="number" min="0" max="'+qMax(p.slug)+'" value="'+q+'" data-ci="'+s+'" aria-label="Cantidad"><button data-cq="1" data-s="'+s+'" aria-label="Más">+</button></span>'+stkBtn(p.slug,q,1)+"</div>"+
   (PR?'<button type="button" class="czt czpe'+(uc?" on":"")+'" data-vpr="'+s+'" aria-label="Cambiar el precio">'+(uc?"<s>"+money(p.Price*q)+"</s>":"")+money(u*q)+"</button>":'<div class="czt">'+(uc?"<s>"+money(p.Price*q)+"</s>":"")+money(u*q)+"</div>")+
   (!uc&&CZA[p.slug]!=null&&CZA[p.slug]!=p.Price?'<span class="bw am">'+(p.Price<CZA[p.slug]?"Bajó":"Subió")+" de "+money(CZA[p.slug])+"</span>":"")+
   (R[p.slug]||[]).map(function(x){return'<span class="bw">'+esc(x)+"</span>"}).join("")+"</div>"});
 rows+=cg;
  
 function tx(s){return esc(String(s).replace(/\n\s*\n+/g,"\n").trim())}
  
 var tr=M.CartPayMethod&&!pyOn()?"<div>"+IC.cash+"<span><b>Forma de pago</b><span>"+tx(M.CartPayMethod)+"</span></span></div>":"";
 var mO=mtOn(),mA=mtOf(keep,!mO);mO=!!mA&&mO&&(mA.p>0||!!PR&&PR("@m")!=null);if(!mO&&mtOn()&&mA)mA=mtOf(keep,1);var mS=mO&&mA.p>0?mA:null;        
 var mP0=mA?mA.p:0,mOv=mO&&mA?PR?PR("@m"):cqP("@m",mP0):null;if(mOv!=null){mA=Object.assign({},mA,{p:mOv});mS=mA;prN++}
 var pk=dlOff()&&dlPk(),D=pk||COMO?null:etDest(),ad=D?D.a:adGet(),sh=pk?null:shOf(tot,ad),gq=gOk(ad.g)?ptHave(ad.g):undefined;
  
 var tvC=tvCur(tot,pk),tvT=tvC.T,tvA=tvC.A,tvK=tvC.K;
 if(tvA)sh={n:tvT.n,p:tvPr(tvT),v:1,tv:1};
 var sV=pk||sh||COMO||!(M.Ship&&M.Ship.geo)?null:shVar(tot,ad);    
 var sP0=sh?sh.p:null,sOv=PR&&!pk&&(sh||!COMO&&M.Ship&&M.Ship.geo)?PR("@s"):null;if(sOv!=null){prN++;if(sh)sh=Object.assign({},sh,{p:sOv})}
 function pE(x){return PR?'<span class="czpe" data-vpr="@s" role="button" aria-label="Cambiar el precio">'+x+"</span>":x}
 var kP=tvK?(sOv!=null?sOv:+tvK.pk||0):0,shP=tvK?null:sh?sh.p:sOv!=null?sOv:null,gt=tot+(shP||0)+kP+(mS?mS.p:0);
  
 var dc=TX&&TX.dc?Math.max(0,+TX.dc()||0):cqD();if(dc)gt=Math.max(0,gt-dc);
 


  
 function czT(t,o){return"<b>"+t+(o.r&&o.a!=null?'<span class="czir czr1">'+IC.r+"</span>":"")+"</b>"+(o.s||[]).filter(Boolean).map(function(x){return"<small>"+x+"</small>"}).join("")}
 function czI(o){var tg=o.b?"button":"div";return"<"+tg+' class="czi'+(o.c?" "+o.c:"")+'"'+(o.b?' type="button" '+o.b:"")+'><span class="czic">'+(o.i||"")+'</span><span class="czit">'+czT(o.t,o)+"</span>"+
  (o.a!=null?'<span class="czia'+(o.ac?" "+o.ac:"")+'">'+o.a+"</span>":o.r?'<span class="czir">'+IC.r+"</span>":"")+"</"+tg+">"}
  
  
 

 var mX=mA&&(mO?mA:mtOf(keep)),mtP=mX&&mX.x?'<span class="czpt">'+(!mO&&mX.p>0?"Con piezas tuyas ("+esc(mX.x)+"): "+money(mX.p):"Piezas tuyas: "+esc(mX.x))+"</span>":"";
 var mtS=mO?(esc(mA.n)||(mtP?"":"Elige qué montar")):esc(mA&&(mA.p>0?"Te lo montamos por "+money(mA.p):mtP?"":"De piezas tuyas")),mtA=mO&&mA&&(mA.p>0||mOv!=null)?'<span class="czia'+(PR?' czpe" data-vpr="@m" role="button" aria-label="Cambiar el precio':"")+'">'+(mOv!=null&&mOv!=mP0?"<s>"+money(mP0)+"</s> ":"")+money(mA.p)+"</span>":"";
 var mtB=!mA?"":!mO?'<button type="button" class="czi czmc" role="checkbox" aria-checked="false" id="mtB"><span class="czic"><i></i></span><span class="czit">'+czT("Montaje",{s:[mtS,mtP]})+"</span>"+mtA+"</button>":
  '<div class="czi czim"><button type="button" class="czmc on" role="checkbox" aria-checked="true" id="mtB" aria-label="Montaje"><span class="czic"><i></i></span></button>'+
  '<button type="button" class="czmo" data-mxo aria-label="'+(Object.keys(mtX()).length?"Cambiar piezas tuyas":"Añadir piezas tuyas")+'"><span class="czit">'+czT("Montaje",{s:[mtS,mtP],r:1,a:mtA||null})+"</span>"+(mtA||'<span class="czir">'+IC.r+"</span>")+"</button></div>";
 

 

 function adPt(a,m){var t=m?[a.m,a.d].filter(Boolean).join(" · "):a.d;if(!gOk(a.g))return esc(t||"");
  return'<span class="czok" title="Ubicada en el mapa">'+IC.pin+"<span>"+esc(t||"Punto marcado en el mapa")+"</span></span>"}
 var adC=!COMO&&!!(M.Ship&&M.Ship.geo),has=!!(ad.p||ad.m||ad.d||gOk(ad.g)),chB=adC?'id="adCh" aria-label="'+(has?"Cambiar la dirección":"Añadir dirección")+'"':"";
 var dn=pk?"":gq&&gq.price==null?"Ese punto queda fuera de la zona de entrega: te confirmamos el precio del envío":has?shNote(ad.p):"";
  
 function dlO(k,on,t){return'<button type="button" role="radio" data-dl="'+k+'" class="'+(on?"on":"")+'" aria-checked="'+on+'">'+(k?IC.shop:IC.truck)+t+"</button>"}
 var dlB=dlOff()?'<div class="czbt"><div class="czdl'+(pk?" pk":"")+'" role="radiogroup" aria-label="Entrega">'+dlO(0,!pk,"Envío")+dlO(1,!!pk,"Recoger")+"</div></div>":"";
 if(!pk&&gOk(ad.g)&&gq===undefined)ptGet(ad.g).then(function(){if(!$("vCart").hidden)cartView()});
  
 var eA=!pk&&!COMO&&!(gq&&gq.price==null)&&!!etKey(ad),E=eA?D.E:undefined,eS=D?D.s:etSel(),eQ=eS.d||eS.k,e0=etSel(),eO=eA&&etOn(e0);
 if(!pk&&!COMO)etLoad(function(){if(!$("vCart").hidden)cartView()});
 if(!pk){var tF=tvFor(adGet());if(tF&&tvHave(adGet(),tvSel(tF))===undefined)tvGet(adGet(),tvSel(tF)).then(function(d){if(d!==null&&!$("vCart").hidden)cartView()})}
  
 var eX=!eO?"":D.i?"<small>"+esc(etWin(e0.a,e0.b).replace(/^./,function(c){return c.toUpperCase()})+" en "+adNm(adGet()))+" no da tiempo</small>":
  "<small>Si no, "+esc(etWin(e0.x.a,e0.x.b)+" en "+adNm(adAlt()))+"</small>";
 if(M.CartShipping&&!(pk||sh||adC||eA))tr+="<div>"+IC.truck+"<span><b>Envío</b><span>"+tx(M.CartShipping)+"</span></span></div>";
  
 var etT,etS=[],etDf=eA&&E!==undefined&&etDif(E,eS);
  
 function etK(x){x=String(x).replace(/\b(las|la) /g,"").replace(/entre (\d\d?(?::\d\d)?) ([AP]M) y (\d\d?(?::\d\d)?) ([AP]M)/,function(m,a,p,b,q){return a+(p==q?"":" "+p)+" – "+b+" "+q});return esc(x)}
 function etC(x){return x.charAt(0).toUpperCase()+x.slice(1)}
 if(etDf){etT=eS.k?etC(etK(etAsk(eS))):"Llega "+etK(etTxt(E.r));etS.push((eS.k?"Lo necesitas · ":"")+(etNar(eS)?"franja corta, ":"")+"lo coordinamos por WhatsApp")}
 else if(E&&E.r){etT="Llega "+etK(etTxt(E.r));if(eQ)etS.push("Lo necesitas "+etK(etAsk(eS)))}
 else if(eQ){etT=etC(etK(etAsk(eS)));etS.push("Lo necesitas · se acuerda con el pedido")}
 else{etT="Fecha y hora de entrega";etS.push("Se acuerdan con el pedido")}
 if(eX)etS.push(eX.replace(/^<small>|<\/small>$/g,""));
 var etB=eA&&E!==undefined&&(E||eQ)?czI({i:IC.clock,t:etT,s:etS,r:1,c:"czin",b:'id="etCh" aria-label="'+(eQ?"Cambiar horario":"Elegir horario")+'"'}):"";
  
 

 function tvRow(k,on,t,s,a,ac){return'<div class="czi tvo'+(on?" on":"")+'" role="radio" tabindex="0" aria-checked="'+on+'" data-tv="'+k+'"><span class="czic"><span class="tvr"></span></span><span class="czit"><b>'+t+"</b>"+
  s.filter(Boolean).map(function(y){return y.charAt(0)=="<"?y:"<small>"+y+"</small>"}).join("")+'</span><span class="czia'+(ac?" "+ac:"")+'">'+a+"</span></div>"}
 var tvB="",tvP=null,tvQ=tvC.Q;function rw0(){try{return!!OS.getItem("tvh")}catch(e){return false}}
 if(tvT||tvQ){var sd=!tvA&&!tvK,rOk=eA&&E!==undefined&&(E||eQ),rS=rOk?[etT].concat(sd?etS:[]):[eA&&E===undefined?"…":"Fecha y hora se acuerdan con el pedido"];
  if(sd&&eA&&E!==undefined)rS.push('<button type="button" class="tvh" id="etCh">'+(eQ?"Cambiar horario":"Elegir horario")+"</button>");
  tvB='<div role="radiogroup" aria-label="Envío">'+tvRow(0,sd,"Estándar",rS,sd?pE(sOv!=null?money(sOv):tvC.rg):tvC.rg,sd&&sOv==null&&tvC.rg=="Gratis"?"czg":"")+
   (tvT?tvRow(1,tvA,"Económico",[(function(){var x=esc(tvTxt(tvT)),E=tvHave(adGet(),tvSel(tvT));return E&&!E.r?'<small class="tvno">'+x+"</small>":x})(),tvA?'<button type="button" class="tvh" id="tvCh">'+(rw0()?"Cambiar horario":"Elegir horario")+"</button>":""],tvA?pE(money(sh.p)):money(tvPr(tvT))):"")+
   (tvQ?tvRow(2,!!tvK,"Recoger en "+esc(tvQ.n),[esc(etC(tvWhen(tvQ,tvQ.pat)))].concat(tvK?["Te indicamos dónde por WhatsApp"]:[]),tvK?pE(money(kP)):money(+tvQ.pk||0)):"")+"</div>";etB=""}
 if(tvP)tvB='<div role="radiogroup" aria-label="Dónde recoger">'+tvRow(0,!tvK,"Recoger en el local",["Te indicamos dónde por WhatsApp"],"Gratis","czg")+
  tvRow(1,!!tvK,"Recoger en "+esc(tvP.n),[esc(etC(tvWhen(tvP,tvP.pat)))].concat(tvK?["Te indicamos dónde por WhatsApp"]:[]),money(+tvP.pk||0))+"</div>";
 var cQ=cqOn(),h='<div class="cartbox cz"><div class="czh"><h2>Tu cesta</h2><span class="czn">'+n+(n==1?" artículo":" artículos")+'</span><a class="czk" data-nav href="./">'+IC.l+"Seguir comprando</a></div>"+czUndo()+
  '<div class="lay2"><div class="box czl">'+rows+'<div class="czf"><button id="empty">'+IC.trash+"Vaciar la cesta</button>"+(cQ&&cQ.r?'<span class="czrf">Ref. '+esc(cQ.r)+"</span>":"")+"</div></div>"+
  '<div class="side"><div class="box czs"><h3>Resumen del pedido</h3>'+
  czI({i:IC.cart,t:"Artículos ("+n+")",a:money(tot),c:"czi0"})+mtB+(dlB?'<div class="czbx">'+dlB+'<div class="czbb">':"")+
  (tvP?tvB:
   tvT||tvQ?czI({i:IC.truck,t:(dlB?"":"Envío · ")+(ad.m?esc(ad.m):"Dirección de envío"),s:[gOk(ad.g)?adPt(ad):esc(ad.d||""),!tvA&&!tvK&&sV&&sOv==null?'<span class="czvr">'+IC.pin+"Marca el lugar en el mapa</span>":"",esc(dn)],r:adC,b:chB,c:dlB?"czin":""})+tvB:
   pk?czI({i:IC.shop,t:"Recoger en el local",s:["Te indicamos dónde por WhatsApp"],a:"Gratis",ac:"czg",c:dlB?"czin":""}):
   sh?czI({i:IC.truck,t:(dlB?"":"Envío · ")+esc(sh.n)+(sh.v>1?" · "+sh.v+" viajes":""),s:[adPt(ad),esc(dn)],a:pE(sh.p||sOv!=null?(sOv!=null&&sOv!=sP0?"<s>"+money(sP0||0)+"</s> ":"")+money(sh.p):"Gratis"),ac:sh.p||sOv!=null?"":"czg",r:adC,b:chB,c:dlB?"czin":""}):
   sV?czI({i:IC.truck,t:(dlB?"":"Envío · ")+esc(ad.m),s:[esc(ad.d||""),sOv!=null?"":'<span class="czvr">'+IC.pin+"Marca el lugar en el mapa</span>",esc(dn)],a:pE(sOv!=null?"<s>"+shRgT(sV)+"</s> "+money(sOv):shRgT(sV)),ac:sOv!=null?"":"czq",r:1,b:chB,c:dlB?"czin":""}):
   adC?czI({i:IC.truck,t:dlB?"Dirección de envío":"Envío",s:[gOk(ad.g)?adPt(ad,1):esc([ad.m,ad.d].filter(Boolean).join(" · ")),esc(dn)],a:sOv!=null?pE(money(sOv)):gOk(ad.g)&&ptHave(ad.g)===undefined?"…":pE("Por definir"),ac:sOv!=null?"":"czq",r:1,b:chB,c:dlB?"czin":""}):
   dn?'<p class="sv czd">'+IC.truck+esc(dn)+"</p>":"")+etB+(dlB?"</div></div>":"")+
  (dc!=null?czI({i:IC.tag,t:"Descuento",a:dc?"−"+money(dc):null,r:TX&&TX.dc?1:0,b:TX&&TX.dc?'data-vdc aria-label="Descuento"':""}):"")+
  '<div class="czo"><span>Total</span><span>'+usd(gt)+"</span></div>"+pyBox(gt)+
  '<button class="btn wa" id="order"'+(pyBad(gt)?' aria-disabled="true"':"")+">"+IC.wa+'Enviar el pedido</button>'+(AC?"":accNote("tu cesta"))+"</div>"+    
  '<div id="cX"></div>'+(tr?'<div class="box trust">'+tr+"</div>":"")+"</div></div>"+
  '<div class="czbar"><div><small>Total</small><b>'+money(gt)+'</b></div><button class="btn wa" id="orderB"'+(PYBAD?' aria-disabled="true"':"")+">"+IC.wa+"Enviar el pedido</button></div></div>";
 v.innerHTML=h;cxHook(keep,{sub:tot,total:gt,disc:dc||0,pick:!!pk&&!tvK,mount:mS?{p:mS.p,p0:mP0,ovr:mOv!=null,n:mA.n||""}:null,
  ship:tvK?{p:kP,p0:+tvK.pk||0,ovr:sOv!=null,n:"Recoger en "+tvK.n,v:1,prov:tvK.p||"",mun:tvK.m||"",dir:"",pk:1}:pk||!(sh||adC)?null:{p:shP,p0:sP0,ovr:sOv!=null,n:sh?sh.n:"",v:sh?sh.v:1,prov:ad.p||"",mun:ad.m||"",dir:ad.d||""},pay:TX&&TX.c?pyRows(gt):null,chg:TX&&TX.c?pyChg(gt):[],bad:PYBAD,acu:pyAcu(gt)});if(pyOn()){pyRate(function(){if(!$("vCart").hidden)cartView()});[].forEach.call(v.querySelectorAll("[data-py]"),function(b){b.onclick=function(){pySet(b.getAttribute("data-py"));cartView()}});[].forEach.call(v.querySelectorAll("[data-pyo]"),function(b){b.onclick=function(){pySheet(gt)}})}if($("adCh"))$("adCh").onclick=function(){adSheet(D&&D.i?1:0)};
 if($("etCh"))$("etCh").onclick=function(){etSheet(adGet())};
 if($("tvCh"))$("tvCh").onclick=function(){tvSheet(tvT)};
 if($("mtB"))$("mtB").onclick=function(){var m=mtOf(getCart().items);if(!mtOn()&&!(m&&m.p>0)){mtSheet(1);return}mtSet(!mtOn());cartView()};    
 [].forEach.call(v.querySelectorAll("[data-mxo]"),function(b){b.onclick=mtSheet});
 [].forEach.call(v.querySelectorAll("[data-tv]"),function(b){b.onclick=function(e){if(e&&e.target&&e.target.closest&&e.target.closest("#etCh,#tvCh"))return;var k=b.getAttribute("data-tv");if(k!=(tvMd()||"0")){tvSet(k);cartView()}};
  b.onkeydown=function(e){if(e.key==" "||e.key=="Enter"){e.preventDefault();b.onclick(e)}}});
 [].forEach.call(v.querySelectorAll("[data-dl]"),function(b){b.onclick=function(){if((b.getAttribute("data-dl")=="1")!=dlPk()){var p=b.getAttribute("data-dl")=="1",w;dlSet(p);cartView();if(w=v.querySelector(".czbt .czdl")){w.classList.toggle("pk",!p);w.offsetWidth;w.classList.toggle("pk",p);if(w=w.querySelector(".on"))w.focus({preventScroll:true})}}}});
  
 if(window.IntersectionObserver){if(czIO)czIO.disconnect();czIO=new IntersectionObserver(function(e){var b=v.querySelector(".czbar");if(b)b.classList.toggle("off",e[e.length-1].isIntersecting)});czIO.observe($("order"))}};
wSum=$F.wSum=function(items){var g=M.WarrantyTerm?String(M.WarrantyTerm).trim():"",gen=0,ex={},o=[];if(!g)return"";
 items.forEach(function(i){var p=bySlug[i.productId];if(!p)return;var t=wTerm(p);if(t==g){gen=1;return}var n=p.SubCategory||p.Category||"";(ex[t]=ex[t]||[]).indexOf(n)<0&&ex[t].push(n)});
 if(gen)o.push(g);for(var t in ex)o.push(ex[t].join(", ")+": "+t);return o.join(" · ")};
mtNotes=$F.mtNotes=function(items){if(!mtSel())return[];var P=mtParts(),c=mtCount(items,mtX()),al=P.some(function(p){return p.all&&c[p.k]}),o=[];
 if(M.Mount.note)o.push(String(M.Mount.note));P.forEach(function(p){if(p.note&&(al||c[p.k]))o.push(String(p.note))});return o};
function wWords(s){return norm(String(s||"")).split(/[_-]+/).filter(function(w){return w.length>2})}
function wBody(){if(!M.Warranty)return"";var g=String(M.WarrantyTerm||"").trim(),off=[];
 if(g)String(M.WarrantyBy||"").split(/\r?\n/).forEach(function(l){var i=l.indexOf(":");if(i<1||l.slice(i+1).trim()==g)return;var w=wWords(l.slice(0,i));if(w.length)off.push(w)});
 function has(L,seg){var sw=wWords(seg);return L.some(function(w){return w.every(function(x){return sw.some(function(y){return y.indexOf(x)==0})})})}
 var gR=g?new RegExp(g.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(\\s+de\\s+)?","i"):null;
 function cut(x){if(has(off,x))return"";if(!gR||!gR.test(x))return x;x=x.replace(gR,"").replace(/^\s+/,"");return x.charAt(0).toUpperCase()+x.slice(1)}
 return String(M.Warranty).replace(/\r/g,"").replace(/\n\s*\n+/g,"\n").trim().split("\n").map(function(l){
  return(l.match(/[^.]+\.?\s*/g)||[l]).map(function(x){return esc(cut(x))}).join("").trim()}).filter(Boolean).join("<br>")}
wDialog=$F.wDialog=function(items,go){var s=wSum(items),mn=mtNotes(items),wk=wKey(items);if(!s&&!mn.length)return go();var g=String(M.WarrantyTerm||"").trim(),ex={},gen=0,red=[];
 items.forEach(function(i){var p=bySlug[i.productId];if(!p)return;var t=wTerm(p),n=p.SubCategory||p.Category||"";if(t==g){gen=1;return}
  (ex[t]=ex[t]||[]).indexOf(n)<0&&ex[t].push(n)});
 var rows=(gen?'<div class="wdr"><span>Garantía</span><b>'+esc(g)+"</b></div>":"");for(var t in ex)rows+='<div class="wdr wdh"><span>'+esc(ex[t].join(", "))+"</span><b>"+esc(t)+"</b></div>";
 var body=s?wBody():"";
 var ov=document.createElement("div");ov.className="adsh";
 ov.innerHTML='<div class="adbx" role="dialog" aria-modal="true" aria-label="Condiciones"><div class="adhd"><b>'+(s?"Condiciones de garantía":"Condiciones del montaje")+'</b><button type="button" class="adcl" aria-label="Cerrar">'+IC.x+"</button></div>"+
  (rows?'<div class="wdl">'+rows+"</div>":"")+(body?'<div class="wdx">'+body+"</div>":"")+
  (mn.length?'<div class="wdm">'+(s?"<b>Montaje</b>":"")+mn.map(function(x){return"<p>"+esc(x)+"</p>"}).join("")+"</div>":"")+'<div class="adft"><button type="button" class="btn etok wdok">Acepto las condiciones</button></div></div>';
 function close(){ov.remove();document.removeEventListener("keydown",key,true);if(!document.querySelector(".adsh"))document.body.classList.remove("adon")}
 function key(ev){if(ev.key=="Escape"&&ov===etTop()){ev.stopPropagation();close()}}
 ov.onclick=function(ev){if(ev.target.closest&&ev.target.closest(".wdok")){wOk=wk;close();go()}else if(ev.target===ov||ev.target.closest&&ev.target.closest(".adcl"))close()};
 document.addEventListener("keydown",key,true);document.body.appendChild(ov);document.body.classList.add("adon")};
function csCompl(gone){if(!BL)return[];var I={},L=[],seen={},k;
 BL.forEach(function(b){for(k in b.items)if(!I[k])I[k]=b.items[k];b.links.forEach(function(l){var s=JSON.stringify(l);if(!seen[s]){seen[s]=1;L.push(l)}})});
 var G=gone.filter(function(s){return I[s]&&bySlug[s]}),TR={};if(!G.length)return[];G.forEach(function(s){TR[I[s].t]=1});
 function one(x,y){for(var i=0;i<L.length;i++){var l=L[i];if(l[0]==x.t&&l[2]==y.t&&!l[4].soft&&!bLink(bAx(x,l[1]),bAx(y,l[3]),l[4],l[5]))return false}return true}
 function tie(a,b){return L.some(function(l){return l[0]==a&&l[2]==b||l[0]==b&&l[2]==a})}
  
 var byT={};all.forEach(function(p){var x=I[p.slug];if(x&&p.Price>0)(byT[x.t]=byT[x.t]||[]).push(p.Price)});
 for(k in byT)byT[k].sort(function(a,b){return a-b});
 function lvl(p){var l=byT[I[p.slug].t]||[],i=l.indexOf(p.Price);return l.length>1?i/(l.length-1):.5}
 var aim=G.reduce(function(a,s){return a+lvl(bySlug[s])},0)/G.length,by={},ts=[];
 all.forEach(function(p){var x=I[p.slug];if(!x||TR[x.t]||!(p.Price>0)||gone.indexOf(p.slug)>=0)return;
  if(!G.some(function(s){return tie(x.t,I[s].t)}))return;
  if(!G.every(function(s){var y=I[s];return one(x,y)&&one(y,x)}))return;
  if(!by[x.t]){by[x.t]=[];ts.push(x.t)}by[x.t].push(p)});
  
 var d1=ts.slice();
 all.forEach(function(p){var x=I[p.slug];if(!x||TR[x.t]||d1.indexOf(x.t)>=0||!(p.Price>0)||gone.indexOf(p.slug)>=0)return;
  if(!d1.some(function(t){return tie(x.t,t)}))return;
  if(!G.every(function(s){var y=I[s];return one(x,y)&&one(y,x)}))return;
  if(!d1.some(function(t){return tie(x.t,t)&&by[t].some(function(q){var y=I[q.slug];return one(x,y)&&one(y,x)})}))return;
  if(!by[x.t]){by[x.t]=[];ts.push(x.t)}by[x.t].push(p)});
 ts.forEach(function(t){by[t].sort(function(a,b){return Math.abs(lvl(a)-aim)-Math.abs(lvl(b)-aim)||a.Price-b.Price})});
 ts.sort(function(a,b){return(d1.indexOf(a)<0)-(d1.indexOf(b)<0)||by[b].length-by[a].length});
 var r=[],i;for(i=0;r.length<10;i++){var n=0;ts.forEach(function(t){if(by[t][i]&&r.length<10){r.push(by[t][i]);n++}});if(!n)break}return r}
function csSug(){var gone=czU?czU.it.map(function(i){return i.productId}):[],h="",used={};
 function sec(k,t,l){l=l.filter(function(p){return!used[p.slug]});if(!l.length)return;l.forEach(function(p){used[p.slug]=1});
  h+='<section data-cs="'+k+'"><h2>'+esc(t)+'</h2><div class="hrow">'+l.map(card).join("")+"</div></section>"}
 gone.forEach(function(s){used[s]=1});
 sec("compl","Compatible con lo que elegiste",csCompl(gone));
 sec("visto","Viste hace poco",(stGet("rv")||[]).map(function(s){return bySlug[s]}).filter(Boolean).slice(0,10));
 if(BT!=1){var o=all.filter(pxOff).sort(function(a,b){return b.d-a.d}).slice(0,10);
  if(o.length)sec("offers","Ofertas",o);else sec("new","Novedades",all.slice().sort(function(a,b){return b.d-a.d}).slice(0,10))}
 return h}
function cxHook(keep,info){var el=$("cX");if(!el)return;if(!(TX&&TX.c)){el.hidden=true;return}
 TX.c(keep.map(function(i){var p=bySlug[i.productId];var o=TX.pr&&TX.pr(p.slug);return{slug:p.slug,label:p.Label,qty:parseInt(i.qty,10)||0,price:o!=null?o:p.Price,price0:p.Price}}),el,
  {clear:function(){cartEmpty();cartView()},money:money,view:cartView,info:info||{}})}
czSave=$F.czSave=function(s){var p=s&&bySlug[s];czU={it:getCart().items.map(function(i){return{productId:i.productId,qty:i.qty}}),cz:getCart().cz,t:p?"Quitaste «"+p.Label+"»":"Vaciaste la cesta"}};
function czUndo(){return czU?'<div class="czun"><span>'+esc(czU.t)+"</span>"+(czU.it||czU.c?'<button id="czBack">Deshacer</button>':"")+"</div>":""}
czRestore=$F.czRestore=function(){if(!czU)return;if(czU.c){var o=czU.c;czU=null;czL=0;setCart(o);cartView();return}var it=czU.it,c=getCart(),now={};if(czU.cz)c.cz=czU.cz;czU=null;c.items.forEach(function(i){now[i.productId]=i});
 c.items=it.map(function(i){return now[i.productId]||i}).concat(c.items.filter(function(i){return!it.some(function(x){return x.productId===i.productId})}));setCart(c);cartView()};
function cRules(items){var out={},I={},L=[],D=[],seen={};if(!BL)return out;
 BL.forEach(function(b){var k;for(k in b.items)if(!I[k])I[k]=b.items[k];for(k in b.cx||{})if(!I[k])I[k]=b.cx[k];    
  b.links.forEach(function(l){var s=JSON.stringify(l);if(!seen[s]){seen[s]=1;L.push(l)}});
  b.deps.forEach(function(d){var s=JSON.stringify(d),g=[];if(!d.sale||seen[s])return;seen[s]=1;
   b.slots.forEach(function(sl){var ts=sl.types.filter(function(t){return(d.targets||[]).indexOf(t)>=0});if(ts.length)g.push({n:sl.n,t:ts})});
   D.push({d:d,g:g})})});
 function one(x,y){for(var i=0;i<L.length;i++){var l=L[i];if(l[0]==x.t&&l[2]==y.t&&!l[4].soft&&!bLink(bAx(x,l[1]),bAx(y,l[3]),l[4],l[5]))return false}return true}
 function fits(x,y){return one(x,y)&&one(y,x)}
 function add(k,t){(out[k]=out[k]||[]).push(t)}
 var cart=items.map(function(i){return{k:i.productId,q:parseInt(i.qty,10)||0,it:I[i.productId]}}).filter(function(c){return c.it&&c.q>0});
 D.forEach(function(r){var w=r.d.when,ok=(w["in"]||[]).map(String),mq=+r.d.max_qty||0,units=0,cap=r.g.length?1e9:1;
  var mine=cart.filter(function(c){var v=(c.it.dv||{})[w.field],vs=Array.isArray(v)?v:[v];
   return c.it.t==w.type&&vs.some(function(y){return y!=null&&ok.indexOf(String(y))>=0})});
  if(!mine.length)return;
  var names=r.g.map(function(g){return g.n}).join(" y ");
   
  function sets(m){var raw=r.g.map(function(g){return cart.filter(function(c){return g.t.indexOf(c.it.t)>=0&&fits(m.it,c.it)})});
   return{raw:raw,ok:raw.map(function(l,i){return l.filter(function(c){return raw.every(function(o,j){return j==i||o.some(function(x){return fits(c.it,x.it)})})})})}}
  var used=r.g.map(function(){return{}});
  mine.forEach(function(m){units+=m.q;var s=sets(m),miss=r.g.filter(function(g,i){return!s.raw[i].length}).map(function(g){return g.n});
   s.ok.forEach(function(l,i){l.forEach(function(c){used[i][c.k]=c.q})});
   if(miss.length){m.bad=1;add(m.k,"Solo se vende junto con "+names+" compatibles. Falta en la cesta: "+miss.join(" y ")+".")}
   else if(s.ok.some(function(l){return!l.length})){m.bad=1;add(m.k,"Solo se vende junto con "+names+" compatibles. Los de la cesta no son compatibles entre sí.")}});
  used.forEach(function(u){var n=0,k;for(k in u)n+=u[k];cap=Math.min(cap,n)});
  if(mq&&cap>0&&units>cap*mq)mine.forEach(function(m){if(!m.bad)add(m.k,"Máximo "+mq+(names?" por cada "+names:" por pedido")+": en esta cesta, hasta "+cap*mq+".")})});
 return out}
function bSel(k){var b=BL.filter(function(x){return x.k==k&&bSee(x)})[0]||(BL.length==1?BL[0]:null);if(b!==BD){BD=b;PCold=null;bFx={};
 if(b){var o=PCS[b.k];PC=o&&o.p?o:{u:"",n:0,p:{},q:{}};if(!PC.q)PC.q={};bClean()}}return b}
function bLoad(){if(BT==1)return;BT=1;
 getJSON("data/builder.json").then(function(d){var k=BD&&BD.k;BL=(d&&d.list)||[];BD=null;BT=2;if(k)bSel(k);route(true)})
  .catch(function(){BT=0;if(!BL&&!$("vBuild").hidden)$("vBuild").innerHTML='<div class="msg">No se pudo cargar.<br>Revisa la conexión.<br><br><button class="btn" id="bRetry">Reintentar</button></div>'})}
function bClean(){var k;for(k in PC.p)if(!bOk(PC.p[k])||BD.items[PC.p[k]].s!=k)delete PC.p[k];for(k in PC.q)if(!PC.p[k]||PC.q[k]>bMax(+k,PC.p[k]))delete PC.q[k];if(PC.u&&PC.u!=FREE&&!bUse())PC.u="";if(PC.h)for(k in PC.h){if(!BD.slots[k])delete PC.h[k];else if(PC.h[k]&&PC.p[k]!=PC.h[k])PC.h[k]=""}}
bMax=$F.bMax=function(si,k){var x=BD.slots[si].x,m=x==null?1:x||8,it=BD.items[k];if(!it)return 1;
 BD.deps.forEach(function(d){var w=d.when,ok=(w["in"]||[]).map(String);if(!d.max_qty||w.type!=it.t)return;
  var v=(it.dv||{})[w.field],vs=Array.isArray(v)?v:[v];if(vs.some(function(y){return y!=null&&ok.indexOf(String(y))>=0}))m=Math.min(m,+d.max_qty)});return m};
bBuilds=$F.bBuilds=function(u){return u.b.filter(function(b){return b.i.every(function(x){return bOk(x[0])})})
 .map(function(b){return{i:b.i,o:b.o,fs:b.fs,e:b.e,p:b.i.reduce(function(a,x){return a+bySlug[x[0]].Price*(x[1]||1)},0)}}).sort(function(a,b){return a.p-b.p})};
bAx=$F.bAx=function(it,k,q){q=q||1;if(k=="__qty")return q;var v=it.ax[k];if(v==null)return null;return typeof v=="number"&&/\*__qty$/.test(k)?v*q:v};
function bLink(va,vb,ma,mb){
 if(va==null&&ma["default"]!=null)va=ma["default"];if(vb==null&&mb["default"]!=null)vb=mb["default"];
 if(va==null||vb==null)return true;
 if(ma.op)return ma.op=="le"?va<=vb:ma.op=="ge"?va>=vb:va==vb;
 var aa=Array.isArray(va),ab=Array.isArray(vb);
 if(aa||ab){aa=aa?va:[va];ab=ab?vb:[vb];return aa.some(function(x){return ab.indexOf(x)>=0})}
 var t=[[ma,va,vb],[mb,vb,va]],i,ic,ik;
 for(i=0;i<2;i++)if(t[i][0].dir=="ge"&&t[i][0].order){ic=t[i][0].order.indexOf(t[i][1]);ik=t[i][0].order.indexOf(t[i][2]);return ic<0||ik<0?t[i][1]==t[i][2]:ik>=ic}
 return va==vb}
bPair=$F.bPair=function(a,b,qa,qb,soft){var x=BD.items[a],y=BD.items[b],i,l;
 for(i=0;i<BD.links.length;i++){l=BD.links[i];if(l[0]==x.t&&l[2]==y.t&&!(soft?!l[4].soft||l[4].op!="ge":l[4].soft)&&!bLink(bAx(x,l[1],qa),bAx(y,l[3],qb),l[4],l[5]))return false}return true};
bBad=$F.bBad=function(k,si,q){var out=[],j;if(q==null)q=bQ(si);for(j in PC.p)if(j!=si&&!bPair(k,PC.p[j],q,bQ(j)))out.push(+j);return out};
function bVia(k,si){var out=[],ps=Object.keys(PC.p).filter(function(j){return j!=si});if(!ps.length)return out;
 BD.slots.forEach(function(s,e){if(e==si||PC.p[e]||!s.req)return;
  var all=Object.keys(BD.items).filter(function(x){return BD.items[x].s==e&&bySlug[x]}),
   mine=all.filter(function(x){return bPair(k,x,bQ(si),1)});
  function ok(x,j){return bPair(x,PC.p[j],1,bQ(j))}
  function every(x){return ps.every(function(j){return ok(x,j)})}
  if(!all.some(every)||mine.some(every))return;
  var js=ps.filter(function(j){return!mine.some(function(x){return ok(x,j)})});
  out.push({e:e,j:(js.length?js:ps).map(Number)})});return out}
function bBadAll(k,si){var out=bBad(k,si);bVia(k,si).forEach(function(v){v.j.forEach(function(j){if(out.indexOf(j)<0)out.push(j)})});return out}
function bSoft(k,si){var out=[],j;for(j in PC.p)if(j!=si&&!bPair(k,PC.p[j],bQ(si),bQ(j),1))out.push(+j);return out}
function bNeed(){var need={},k;for(k in PC.p)(function(k){var it=BD.items[PC.p[k]];
 BD.deps.forEach(function(d){var w=d.when,ok=(w["in"]||[]).map(String);if(w.type!=it.t||!d.targets)return;
  var v=(it.dv||{})[w.field],vs=Array.isArray(v)?v:[v];
  if(!vs.some(function(x){return x!=null&&ok.indexOf(String(x))>=0}))return;
  BD.slots.forEach(function(s,j){if(j!=k&&s.types.some(function(t){return d.targets.indexOf(t)>=0}))need[j]=PC.p[k]})})})(k);return need}
function bFix(si){var q=bBadAll(PC.p[si],si),lock={},done=[],g=0;lock[si]=1;
 while(q.length&&g++<20){var j=q.shift();if(lock[j])continue;
  var old=bySlug[PC.p[j]].Price,best=null,bd=1e9,loose=null,ld=1e9;
  Object.keys(BD.items).forEach(function(k){if(BD.items[k].s!=j||!bySlug[k])return;var o,all=true,lk=true;
   for(o in PC.p){if(o==j)continue;if(!bPair(k,PC.p[o],bQ(j),bQ(o))){all=false;if(lock[o])lk=false}}
   if(all||lk)bVia(k,j).forEach(function(v){all=false;if(v.j.some(function(o){return lock[o]}))lk=false});
   var dd=Math.abs(bySlug[k].Price-old);if(all&&dd<bd){bd=dd;best=k}if(lk&&dd<ld){ld=dd;loose=k}});
  var k=best||loose;if(!k)continue;PC.p[j]=k;lock[j]=1;done.push(j);
  if(!best)bBadAll(k,j).forEach(function(o){if(!lock[o]&&q.indexOf(o)<0)q.push(o)})}
 return done}
function bRows(){var need=bNeed(),tot=0,nbad=0,miss=[],n=0,h='<div class="box">';
 BD.slots.forEach(function(s,i){var k=PC.p[i],p=k&&bySlug[k],req=s.req||need[i]!=null;if(PC.h&&PC.h[i]!=null){h+=qOwnRow(s,i,k,p);return}
  if(p){var bad=bBad(k,i),q=bQ(i),mx=bMax(i,k);tot+=p.Price*q;n++;if(bad.length)nbad++;
   h+='<div class="br"><img loading="lazy" alt="" src="'+thumb(p)+'"><div><span class="bl">'+esc(s.n)+'</span><a class="name" data-nav href="'+pUrl(k)+'">'+nmH(p)+"</a>"+(bFx[i]?'<span class="bd on">'+IC.chk+"Cambiado para que sea compatible</span>":"")+
    bad.map(function(j){return'<span class="bw">No es compatible con '+esc(bySlug[PC.p[j]].Label)+"</span>"}).join("")+
    (bad.length?[]:bVia(k,i)).map(function(v){return'<span class="bw">No queda '+esc(BD.slots[v.e].n)+" que sirva también para "+esc(v.j.map(function(j){return BD.slots[j].n}).join(" y "))+"</span>"}).join("")+
    (bad.length||PC.ya?[]:kFa(BD,[k],BL).filter(function(n){return!BD.slots.some(function(s){return s.n==n})})).map(function(n){return'<span class="bw am">Necesita '+esc(n.toLowerCase())+", no incluida</span>"}).join("")+
    (bad.length?[]:bSoft(k,i)).map(function(j){return'<span class="bw am">Funciona con '+esc(bySlug[PC.p[j]].Label)+", pero se frena con cargas pesadas largas</span>"}).join("")+
    (mx>1||q>1?'<span class="bq"><span class="qty"><button data-bq="'+i+'" data-d="-1" aria-label="Menos"'+(q<=1?" disabled":"")+'>−</button><b>'+q+'</b><button data-bq="'+i+'" data-d="1" aria-label="Más"'+
     (q>=mx||bBad(k,i,q+1).length>bad.length?" disabled":"")+">+</button></span><small>× "+money(p.Price)+"</small></span>":"")+
    '</div><div class="bside"><span class="lt">'+money(p.Price*q)+'</span><span class="bact"><button class="bchg" data-bs="'+i+'">Cambiar</button><button class="bx" data-bx="'+i+'" aria-label="Quitar">'+IC.x+"</button></span></div></div>"}
  else{if(req)miss.push(s.n);
   h+='<div class="br"><span class="ph">'+IC.add+'</span><div><span class="bl">'+esc(s.n)+"<i"+(req?"":' class="op"')+">"+(req?"Necesario":"Opcional")+'</i></span><span class="feat">'+
    esc(need[i]!=null?"Lo necesita "+bySlug[need[i]].Label:s.h)+'</span></div><div class="bside"><button class="bchg'+(req?" go":"")+'" data-bs="'+i+'">'+(req?"Elegir":"Añadir")+"</button></div></div>"}});
 h+="</div>";
 if(n)h+='<div class="bst'+(nbad||miss.length?" bad":"")+'">'+(nbad?IC.x+"<span>Hay componentes que no son compatibles entre sí. Cámbialos antes de pedir.</span>":
   miss.length?IC.x+"<span>Falta elegir: "+esc(miss.join(", "))+"</span>":IC.chk+"<span>Todos los componentes son compatibles entre sí.</span>")+"</div>"+
  '<div class="box btot"><span>Total</span><span>'+usd(tot)+"</span></div>"+
  '<div class="acts col"><button class="btn" id="bCart"'+(nbad?" disabled":"")+">"+IC.cart+"Añadir todo a la cesta</button>"+
  (M.Cell>0?'<button class="btn wao" id="bWa">'+IC.wa+"Consultar</button>":"")+
  '<div class="two"><button class="btn alt" id="bShare">'+IC.share+'Compartir</button><button class="btn alt" id="bReset">Empezar de cero</button></div>'+accNote("esta configuración")+"</div>";
 else if(PCold)h+='<div class="acts col"><button class="btn alt" id="bReset">Deshacer</button></div>';
 return h}
bView=$F.bView=function(){
 var v=$("vBuild"),u=new URLSearchParams(location.search),c=u.get("c"),imp=u.get("pc");
 if(!BL){document.title=M.Title||"";v.innerHTML='<div class="msg">Cargando…</div>';bLoad();return}
 var want=u.get("armar");
 if(!bSel(want)){if(kOn()){history.replaceState(history.state,"",new URL("./?kits",ROOT).href);kView("*");return}document.title=M.Title||"";
  v.innerHTML=BL.length?'<div class="cartbox"><h2>'+esc(bSec().t)+"</h2>"+(bSec().i?'<p class="bint">'+esc(bSec().i)+"</p>":"")+'<div class="sec">¿Qué quieres armar?</div><div class="uses">'+BL.map(function(b){return'<a class="use" data-nav href="./?armar='+enc(b.k)+'"><b>'+esc(b.title)+"</b><span>"+esc(b.intro)+"</span></a>"}).join("")+"</div></div>":
   '<div class="msg">No disponible por ahora.<br><br><a class="btn" data-nav href="./">Ver el catálogo</a></div>';return}
 if(want!=BD.k&&imp==null&&c==null)history.replaceState(history.state,"",new URL(bHome(),ROOT).href);
 document.title=BD.title+" · "+(M.Title||"");T("b",BD.k+":open",true);if(BD.q&&!FD)fltLoad();
 if(imp!=null){PC={u:"",n:0,p:{},q:{}};imp.split(",").forEach(function(x){var k=x.split("*")[0],q=parseInt(x.split("*")[1],10)||1;
  if(bOk(k)){var si=BD.items[k].s;PC.p[si]=k;q=Math.min(q,bMax(si,k));if(q>1)PC.q[si]=q}});
  (u.get("ya")||"").split(",").filter(Boolean).forEach(function(t){var j=BD.slots.findIndex(function(s){return s.types.indexOf(t)>=0});if(j<0)PC.ya=1;else if(!PC.p[j]){PC.h=PC.h||{};PC.h[j]=""}});pcSave();
  history.replaceState(history.state,"",new URL(bHome(),ROOT).href);setTimeout(function(){var r=$("bRows");if(r&&window.innerWidth<900)window.scrollTo(0,r.getBoundingClientRect().top+window.scrollY-150)},60)}
 if(c!=null&&BD.slots[c]){bPick(+c);return}
 var use=bUse(),bs=use?bBuildsQ(use):[],n=Math.min(PC.n||0,bs.length-1);
 bSt=1;var h='<div class="cartbox">'+(kOn()?kHead(BD.k)+'<div class="crumb">'+kCr()+"</div>":(BL.length>1?'<div class="crumb"><a data-nav href="./?armar=">'+esc(bSec().t)+"</a>›<span>"+esc(BD.title)+"</span></div>":"")+"<h2"+(BL.length>1?' style="margin-top:0"':"")+">"+esc(BD.title)+"</h2>")+(BD.intro?'<p class="bint">'+esc(BD.intro)+"</p>":"")+
  '<div class="lay2 bl2"><div class="side"><div class="box"><div class="sec">1 · ¿Para qué es?</div><div class="uses"'+(bs.length?"":' style="margin:0"')+">"+
  BD.uses.map(function(x){return'<button class="use'+(x.k==PC.u?" on":"")+'" data-bu="'+esc(x.k)+'"><b>'+esc(x.n)+"</b><span>"+esc(x.d)+"</span></button>"}).join("")+
  '<button class="use'+(PC.u==FREE?" on":"")+'" data-bu="'+FREE+'"><b>Libre</b><span>Elige tú cada componente; te avisamos si algo no es compatible.</span></button></div>';
 h+=qPrefs(use,bs);if(bs.length)h+='<div class="sec">'+(++bSt)+' · ¿Cuánto quieres gastar?</div><div class="bud"><button id="bLess" data-bn="-1" aria-label="Menos">−</button><span class="price" id="bPrice"></span><button id="bMore" data-bn="1" aria-label="Más">+</button></div>'+
  '<input id="bRange" type="range" min="0" max="'+(bs.length-1)+'" step="1" value="'+n+'" aria-label="Presupuesto"><div class="bends"><span>'+money(bs[0].p)+"</span><span>"+money(bs[bs.length-1].p)+"</span></div>";
 h+=qOwn()+'</div></div><div class="bmain"><div class="sec bsec">'+(bs.length?(++bSt)+" · Revisa y cambia lo que quieras":PC.u==FREE?(++bSt)+" · Elige cada componente":"O elige tú cada componente")+'</div><div id="bRows"></div></div></div></div>';
 v.innerHTML=h;bPaint()};
bPaint=$F.bPaint=function(){var use=bUse(),bs=use?bBuildsQ(use):[],n=Math.min(PC.n||0,bs.length-1);
 if(bs.length&&$("bPrice")){$("bPrice").innerHTML=usd(bs[n].p);$("bLess").disabled=n<=0;$("bMore").disabled=n>=bs.length-1;$("bRange").value=n}
 if($("bRows"))$("bRows").innerHTML=bRows()};
function bPick(si){var s=BD.slots[si],cur=PC.p[si],need=bNeed()[si]!=null,cp=cur&&bySlug[cur]?bySlug[cur].Price:0;
 var its=Object.keys(BD.items).filter(function(k){return BD.items[k].s==si&&bySlug[k]}).map(function(k){return{k:k,p:bySlug[k],bad:bBadAll(k,si)}})
  .sort(function(a,b){return a.p.Price-b.p.Price});
 function row(x){var d=x.p.Price-cp;
  return'<button class="br bo" data-bp="'+esc(x.k)+'"><img loading="lazy" alt="" src="'+thumb(x.p)+'"><span><span class="name">'+nmH(x.p)+'</span>'+ 
   (x.bad.length?'<span class="bw">Cambia también: '+esc(x.bad.map(function(j){return BD.slots[j].n}).join(", "))+"</span>":"")+"</span>"+
   '<span class="bside"><span class="lt">'+money(x.p.Price)+"</span>"+(x.k==cur?'<span class="bd on">'+IC.chk+"Elegido</span>":cur?'<span class="bd">'+(d>0?"+ "+money(d):d<0?"− "+money(-d):"mismo precio")+"</span>":"")+"</span></button>"}
 var ok=its.filter(function(x){return!x.bad.length}),no=its.filter(function(x){return x.bad.length});
 $("vBuild").innerHTML='<div class="cartbox bpk"><div class="crumb">'+(kOn()?kCr(s.n):(BL.length>1?'<a data-nav href="./?armar=">'+esc(bSec().t)+"</a>›":"")+'<a data-nav href="'+bHome()+'">'+esc(BD.title)+"</a>›<span>"+esc(s.n)+"</span>")+'</div><h2 style="margin-top:0">'+esc(s.n)+"</h2>"+(PC.h&&PC.h[si]!=null?'<p class="bint">Elige el que ya tienes, para comprobar que lo demás le sirva. Si no está aquí, vuelve atrás.</p>':s.h?'<p class="bint">'+esc(s.h)+"</p>":"")+
  (ok.length?'<div class="box">'+ok.map(row).join("")+"</div>":'<div class="box feat">Nada de lo disponible es compatible con lo que ya elegiste.</div>')+
  (no.length?'<details class="binc"><summary>'+no.length+" más, que obligan a cambiar otros componentes</summary><div class=\"box\">"+no.map(row).join("")+"</div></details>":"")+
  (cur?'<div class="acts col"><button class="btn alt" data-bp="">Quitar</button></div>':"")+"</div>"}
bApply=$F.bApply=function(u,n){var bs=bBuildsQ(u);if(!bs.length)return;n=Math.max(0,Math.min(bs.length-1,n));var a=PC.a||{},hh=PC.h||{},k;
 PC={u:u.k,n:n,p:{},q:{},a:a,h:hh};bs[n].i.forEach(function(x){var si=BD.items[x[0]].s;PC.p[si]=x[0];if(x[1]>1)PC.q[si]=x[1]});
 for(k in hh)if(hh[k]&&bOk(hh[k]))PC.p[k]=hh[k];
 for(k in hh)if(PC.p[k])bFix(k).forEach(function(j){if(hh[j]==null)bFx[j]=1});
 for(k in hh)if(hh[k]&&bOk(hh[k]))PC.p[k]=hh[k];pcSave()};
function bBack(){if(history.state&&history.state.b)history.back();else go(bHome(),true)}
function bText(){var t="Hola, armé esta selección en tu sitio web:\n------------------------------\n",tot=0;
 BD.slots.forEach(function(s,i){var p=PC.p[i]&&bySlug[PC.p[i]];if(PC.h&&PC.h[i]!=null){t+="- "+s.n+": ya lo tengo"+(p?" ("+p.Label+")":"")+"\n";return}if(p){var q=bQ(i);t+="- "+s.n+": "+(q>1?q+" × ":"")+p.Label+" ($"+p.Price*q+")\n";tot+=p.Price*q}});
 return t+"\nTotal: $"+tot+" USD\n¿Me la pueden revisar?"}
kFa=$F.kFa=function(D,ks,ls){var r=[];ks.forEach(function(k){var it=D.items[k];if(it)(D.deps||[]).forEach(function(d){var w=d.when,v=(it.dv||{})[w.field],n="";
  if(w.type!=it.t||!d.targets||![].concat(v).some(function(x){return x!=null&&(w["in"]||[]).map(String).indexOf(String(x))>=0})||ks.some(function(y){return D.items[y]&&d.targets.indexOf(D.items[y].t)>=0}))return;
  (ls||[]).forEach(function(o){o.slots.forEach(function(s){if(!n&&s.types.some(function(t){return d.targets.indexOf(t)>=0}))n=s.n})});if(n&&r.indexOf(n)<0)r.push(n)})});return r};
kFaH=$F.kFaH=function(ps){return kFa(KD,ps.map(function(x){return x[0]}),KL).map(function(n){return'<span class="bw'+(keOwn()?" ow":" am")+'">'+esc((keOwn()?"Con tu ":"Necesita ")+n.toLowerCase())+"</span>"}).join("")};
keL=$F.keL=function(){var l=keL0(),y=((keCf()||{}).by||{})[KU&&KU.k];if(!y)return l;var o=y.top.concat(y.more||[]);l.forEach(function(x){var i=o.indexOf(x.k);x.v=i<0?-1:i<y.top.length?1:0;x.i=i<0?99:x.pf==1?-1:i;if(x.pf==1)x.v=1});l.sort(function(a,b){return a.i-b.i});
  
 var n=l.filter(function(x){return x.v==1}).length;l.forEach(function(x){if(x.v==0&&n<3){x.v=1;n++}});return l};
keFa=$F.keFa=function(x){return!!x.own&&(KU.fa||((KD.uses||[]).filter(function(u){return u.k==KU.k})[0]||{}).fa||[]).indexOf(x.own.t)>=0};
keOwn=$F.keOwn=function(){var c=keCf();return!!c&&c.f.some(function(x){return x.own&&KE.f[x.k]&&KE.f[x.k][0]=="!"})};
keRead=$F.keRead=function(){var q=new URLSearchParams(location.search),o={b:Math.min(99999,Math.max(0,parseInt(q.get("kb"),10)||0)),f:{},q:(q.get("kq")||"").trim().slice(0,60)};
 (q.get("kf")||"").split("|").forEach(function(x){var i=x.indexOf(":"),k=x.slice(0,i),v=x.slice(i+1).split("~").filter(Boolean),c=i>0&&v.length&&keF(k);
  if(c&&(!c.o||c.o.some(function(p){return p.k==v[0]})))o.f[k]=c.m?v:v[0]});o.pf=KU.pf&&q.get("pf")=="e"?1:0;KE=o};
function keN(){return Object.keys(KE.f).length}
function keOn(){return KE.b>0||keN()>0||keH().h.length>0}
function keH(){if(KE.q)keKw();var k=KD.k+"|"+KE.q+"|"+(KW?1:0)+(FD?1:0);if(KEI&&KEI.k==k&&KEI.s===bySlug)return KEI;var r={k:k,s:bySlug,h:[],bad:[]},it=Object.keys(KD.items).filter(function(s){return bySlug[s]&&bySlug[s].Price>0}),fv=qFv()||{};
 qRaw(KE.q).forEach(function(w){var ws=qWords(w),l=[],n=norm(w);if(!ws.length)return;
  keCf().f.forEach(function(x){var i=KD.slots.findIndex(function(s){return s.k==x.s});if(x.g&&i>=0)it.forEach(function(s){if(KD.items[s].s==i&&norm(keG(x,s,fv))==n)l.push(s)})});
  if(!l.length)l=it.filter(function(s){return qHit(bySlug[s].t,ws)});if(l.length)r.h.push(l);else r.bad.push(w)});return KEI=r}
function keG(x,s,fv){var o=fv[s]||{};return String((x.g==1?String(o[x.f]||"").split(" ")[0]:o[x.g])||"")}
function keFq(f){var o={},j,h=keH().h;for(j in f)o[j]=f[j];if(h.length)o.$q=h;return o}
keQs=$F.keQs=function(){var f=Object.keys(KE.f).map(function(k){return k+":"+[].concat(KE.f[k]).join("~")}).join("|");return(KE.b?"&kb="+KE.b:"")+(f?"&kf="+enc(f):"")+(KE.q?"&kq="+enc(KE.q):"")+(KE.pf?"&pf=e":"")};
keGo=$F.keGo=function(){history.replaceState(history.state,"",new URL(kUrl(),ROOT).href);route(true);if(KEH)KEH();if(KEO)KEO()};
keDrop=$F.keDrop=function(k){if(k=="*"||k=="$q"){KE.q="";$("q").value="";qMark()}if(k=="*"){KE={b:0,f:{},q:"",pf:KE.pf};KEM=0}else if(k=="b")KE.b=0;else delete KE.f[k]};
function keOp(x){if(x.o)return x.o;var c=x.c,fv=qFv()||{},seen={},g=keU(),s=g&&g.slots.filter(function(s){return s.k==c.s})[0],r=[];if(!s)return r;
 function n(v){var y=parseFloat(String(v).replace(/,/g,""));return/TB/.test(v)?y*1000:y}
 s.c.forEach(function(y){var p=bySlug[y[0]],v=(fv[y[0]]||{})[c.f];if(!p||!(p.Price>0)||v==null||c.ge&&y[2]||seen[v])return;seen[v]=1;
  r.push({k:String(v),n:c.sh?kSh([y[0],1]):(c.l&&c.l[v]||String(v)).replace(/(\d)([GT]B)/,"$1 $2"),g:c.g?keG(c,y[0],fv):""})});
 r.sort(function(a,b){return c.ge?n(a.k)-n(b.k):a.g.localeCompare(b.g)||a.n.localeCompare(b.n,"es",{numeric:true})});
 if(c.ge)r.forEach(function(o,i){if(i<r.length-1)o.n+=" o más"});
  
 var ds=(c.d||{})[KU.k],e=ds?r.filter(function(o){o.d=ds[o.k];return o.d||KE.f[x.k]==o.k}):[];return e.length?e:r}
function keU(){var o=KEV&&KEV.list.filter(function(o){return o.k==KD.k})[0];return o&&o.uses.filter(function(u){return u.k==KU.k})[0]}
function keTx(x){var v=KE.f[x.k];if(v==null)return"";var l=[].concat(v);if(l[0]=="!")return x.c.own.n;var op=keOp(x),o=op.filter(function(p){return p.k==l[0]})[0];return(o?o.n:l[0].replace(/^\*/,""))+(l.length>1?" +"+(l.length-1):"")}
function keLoad(){if(KES==1||KES==2&&KEZ===bySlug)return;KES=1;
 Promise.all([getJSON("data/builder-f.json"),FD||getJSON("data/filters.json",2)]).then(function(d){if(!FD){FD=d[1]||{};LK=""}KEV=d[0];KEZ=bySlug;KER={};KED={};KEA=null;
  var pr={},sp={},fv=qFv()||{},ls=kAll().map(function(b){var e=KEV.list.filter(function(o){return o.k==b.k})[0],B=KL.filter(function(o){return o.k==b.k})[0];
   return e&&B?{k:b.k,gain:e.gain,kit:+b.kit||0,name:(b.card&&b.card.name||[]).slice(0,2),q:B.q||[],items:B.items,uses:e.uses.filter(function(u){return B.uses.some(function(x){return x.k==u.k})})}:0}).filter(Boolean);
  ls.forEach(function(o){Object.keys(o.items).forEach(function(k){if(bySlug[k]){pr[k]=bySlug[k].Price;sp[k]=fv[k]||{}}})});
  if(KEW)KEW.terminate();KEW=new Worker(new URL("ens.js",ROOT).href);KEW.onmessage=keMsg;KEW.onerror=keBad;
  KEW.postMessage({t:"init",list:ls,deps:(KL[0]||{}).deps||[],price:pr,spec:sp,flt:keCf().f});KES=2;route(true);if(KEH)KEH();if(KEO)KEO()}).catch(keBad)}
function keBad(){KES=-1;KEA=null;if(document.querySelector(".kqb"))route(true);if(KEO)KEO()}
function keKey(){return KD.k+"-"+KU.k+keQs()+(KE.q&&KW?"*":"")}
function keMsg(e){var d=e.data;if(d.err){keBad();return}
 if(d.t=="opts"){if(KEO&&KEO.id==d.id){(KED[KEO.c]=KED[KEO.c]||{})[d.k]=d.p;KEO()}return}
 var here=document.querySelector("#vBuild:not([hidden]) .ktv")&&KD,k,l;
 if(d.t=="alt"){for(k in KER)if(KER[k].id==d.id){KER[k].a=d.a;if(here&&d.a.length&&keKey()==k)route(true)}return}
 if(!KEA||KEA.id!=d.id)return;k=KEA.k;KEA=null;
 l=d.l.filter(function(b){return b.c.every(function(s){return bySlug[s]})}).map(function(b){var x={i:b.c.map(function(s){return[s,1]})};if(b.fs)x.fs=b.fs;if(b.e)x.e=b.e;x.p=x.i.reduce(function(a,y){return a+bySlug[y[0]].Price},0);return kWith(KD,function(){return kWarn(x)})});
  
 function sf(b){for(var j in b.w)return true;return false}
 var N=l.length;l=l.filter(function(b){if(!sf(b)||N<=8||l.every(function(y){return sf(y)||Math.abs(y.p-b.p)>b.p*.05}))return true;N--;return false});
 KER[k]={id:d.id,no:d.no,low:d.low,a:d.a,l:l};
 if(here&&keKey()==k)route(true)}
function keRes(){var k=keKey();if(KES!=2||KEZ!==bySlug){if(KES>=0)keLoad();return null}if(KER[k])return KER[k];
 if(!KEA||KEA.k!=k){KEA={id:++KEN,k:k};KEW.postMessage({t:"calc",id:KEN,g:KD.k,u:KU.k,b:KE.b,f:keFq(KE.f),pf:KE.pf,a:keOn()?null:KEB.map(function(b){return b.i.map(function(x){return x[0]})})})}return null}
keAll=$F.keAll=function(pub){KEB=pub;if(keOn()||pub.length<8&&!KU.pt&&pub.every(function(b){return b.i.every(function(x){return(x[1]||1)==1})}))return keRes()||(keOn()?null:KES<0?1:0);return 1};
keEnd=$F.keEnd=function(n){var fx=KU.fx?'<p class="kfn">'+esc(KU.fx.note)+"</p>":"",g=n<8&&!KE.b&&!KE.pf&&keL().some(function(x){return x.pf==1&&KE.f[x.k]!=null});return(g?'<p class="kqc">Desde aquí manda la gráfica: gastar más en el kit casi no sube los FPS</p>':"")+fx+'<div class="kqz"><b>¿Ninguno es el que buscas?</b><span>Cambia los filtros y verás otros equipos.</span><div><button type="button" class="btn" data-kqt>'+FSLD+"Cambiar filtros</button>"+kePer().replace('class="klk"','class="btn alt"')+"</div></div>"};
keFnd=$F.keFnd=function(){if(!KE.q)return"";var h=keH();return'<div class="kqf">'+(h.bad.length?"<span>Ningún equipo lleva "+h.bad.map(function(w){return"<b>«"+esc(w)+"»</b>"}).join(" ni ")+"</span>":"")+'<a data-nav href="./?search='+enc(KE.q)+'">'+IC.search+"Buscar «"+esc(KE.q)+"» en todo el catálogo</a></div>"};
keYaH=$F.keYaH=function(){var t=keYa()&&KD.slots.some(function(s){return s.types.some(function(t){return decodeURIComponent(keYa().slice(4)).split(",").indexOf(t)>=0})});return t?'<p class="kqf">Toca «Personalizar» en el que te guste y dinos cuál tienes: comprobamos que lo demás le sirva.</p>':""};
keYa=$F.keYa=function(){var c=keCf(),r=c?c.f.filter(function(x){return x.own&&KE.f[x.k]&&KE.f[x.k][0]=="!"}).map(function(x){return x.own.t}):[];return r.length?"&ya="+enc(r.join(",")):""};
keCz=$F.keCz=function(ids){return keCf()&&bList().some(function(x){return x.k==KD.k})?'<a class="kpz" data-nav href="./?armar='+enc(KD.k)+"&pc="+esc(ids)+keYa()+'">'+pIcon()+"Personalizar</a>":""};
keIs=$F.keIs=function(s){if(keH().h.some(function(l){return l.indexOf(s)>=0&&!keTodo(l,KD.items[s].s)}))return true;if(!keN())return false;return keL().some(function(x){var v=KE.f[x.k];if(v==null||x.pf)return false;if(x.c)return KD.slots[kSl(s)].k==x.c.s;
 return kWith(KD,function(){return x.o.some(function(p){return p.k==v&&p.c.some(function(c){return qIs(c,s)&&qOk1(c,s)})})})})};
function keTodo(l,i){return Object.keys(KD.items).every(function(s){return KD.items[s].s!=i||!bySlug[s]||l.indexOf(s)>=0})}
function keBt(x,cl){var t=keTx(x),y=keUno(x);if(y)return cl?'<button type="button" class="fxt" role="switch" aria-checked="'+!!t+'" data-kqo="'+esc(x.k)+'"><span>'+esc(y.n)+'</span><i class="fxw"></i></button>':'<button type="button" class="fltb'+(t?" on":"")+'" data-kqo="'+esc(x.k)+'" aria-pressed="'+!!t+'"><span>'+esc(y.n)+"</span>"+(t?'<i data-kqx="'+esc(x.k)+'" role="button" aria-label="Quitar '+esc(y.n)+'">'+IC.x+"</i>":"")+"</button>";return'<button type="button" class="'+(cl||"fltb")+(t?" on":"")+'" data-kqo="'+esc(x.k)+'" aria-haspopup="listbox" aria-label="'+esc(x.n+(t?": "+t:""))+'"><span>'+esc(t||(cl?"Cualquiera":x.n))+"</span>"+(t?'<i data-kqx="'+esc(x.k)+'" role="button" aria-label="Quitar '+esc(x.n)+'">'+IC.x+"</i>":FARR)+"</button>"}
function keSel(us){return'<select data-kus aria-label="¿Para qué es?">'+us.map(function(x){return'<option value="'+esc(x.u.k)+'" data-sub="'+esc(x.u.d)+'"'+(x.u===KU?" selected":"")+">"+esc(x.u.n)+"</option>"}).join("")+"</select>"}
kePer=$F.kePer=function(){return bList().some(function(x){return x.k==KD.k})?'<a class="klk" data-nav href="./?armar='+enc(KD.k)+'">'+pIcon()+"Personalizar"+IC.r+"</a>":""};
keBar=$F.keBar=function(us){var l=keL().filter(function(x){return x.v!=-1||KE.f[x.k]!=null}),n=keN(),sh=l.filter(function(x){return x.v==1||KEM||KE.f[x.k]!=null});
 return'<div class="kqb"><label class="kfor"><span>Para</span>'+keSel(us)+'</label>'+kPfS()+'<label class="fltb kqp'+(KE.b?" on":"")+'"><span>Hasta $</span><input inputmode="numeric" maxlength="6" autocomplete="off" aria-label="Presupuesto máximo" value="'+(KE.b||"")+'">'+(KE.b?'<i data-kqx="b" role="button" aria-label="Quitar presupuesto">'+IC.x+"</i>":"")+'</label><div class="kqr">'+
  sh.map(function(x){return keBt(x)}).join("")+(sh.length<l.length?'<button type="button" class="fltb kqm" data-kqm><span>Más</span></button>':"")+(n||KE.b||KE.q?'<button type="button" class="fltc" data-kqx="*">Limpiar</button>':"")+
  '<button type="button" class="fltb kqs'+(n?" on":"")+'" data-kqs aria-label="Todos los filtros">'+FSLD+(n?"<b>"+n+"</b>":"")+"</button></div></div>"};
keOut=$F.keOut=function(R,us){if(!R||!(R.no||R.low))return"";var l=keL(),t=l.map(function(x){var t=keTx(x);return t&&keUno(x)?t.replace(/^Con /,""):t}).concat(keH().h.length?"«"+KE.q+"»":"").filter(Boolean).join(" + "),h="";function de(p){return"<small>desde "+money(Math.ceil(p))+"</small>"}
 if(R.low)h+='<button class="btn" data-kqb="'+Math.ceil(R.low)+'">Subir a '+money(Math.ceil(R.low))+"</button>";
 R.a.forEach(function(a){if(a[1]=="$q"){h+='<button class="btn alt" data-kqx="$q">Sin «'+esc(KE.q)+"»"+de(a[2])+"</button>";return}var x=a[0]=="x"?keF(a[1]):a[0]=="u"?us.filter(function(y){return y.u.k==a[1]})[0]:kAll().filter(function(o){return o.k==a[1]})[0];if(!x)return;
  if(a[0]=="x")h+='<button class="btn alt" data-kqx="'+esc(a[1])+'">Sin '+esc((KE.f[a[1]]||"")[0]=="!"?"«"+keTx(x)+"»":keUno(x)?"«"+keTx(x)+"»":x.n.toLowerCase()+" "+keTx(x))+de(a[2])+"</button>";
  else if(a[0]=="u")h+='<button class="btn alt" data-kqu="'+esc(a[1])+'">Para '+esc(x.u.n.toLowerCase())+de(a[2])+"</button>";
  else h+='<a class="btn alt" data-nav href="./?kits='+enc(a[1]+"-"+KU.k)+keQs()+'">'+esc(kNm(x))+de(a[2])+"</a>"});
 return'<div class="box kqv"><h2>'+(R.no?"Esas piezas no combinan entre sí":(t?"Con "+esc(t):"Para "+esc(KU.n.toLowerCase()))+", desde "+money(Math.ceil(R.low)))+"</h2><div>"+h+"</div></div>"+(R.l.length?'<p class="kqc">Lo más cerca de '+money(KE.b)+"</p>":"")};
function keMk(x){var op=keMk1(x);return x.c&&x.c.own?[{k:"!",n:x.c.own.n,g:""}].concat(op):op}
function keMk1(x){var op=keOp(x),g=[];if(!x.m)return op;op.forEach(function(p){if(p.g&&g.indexOf(p.g)<0)g.push(p.g)});return g.length<2?op:g.map(function(n){return{k:"*"+n,n:"Cualquier "+n,g:""}}).concat(op)}
keOpen=$F.keOpen=function(k,btn){if(KEO)KEO.close();var wide=matchMedia("(min-width: 600px) and (pointer: fine)").matches,x=keF(k),ov=document.createElement("div"),L,ask="",sg,qi,qt="";if(!x)return;ov.className="nsov"+(wide?" w":"");
 ov.innerHTML='<div class="nsls kql" role="listbox" aria-label="'+esc(x.n)+'"></div>';L=ov.firstChild;keLoad();
 function close(){if(ov._off)ov._off();ov.remove();KEO=null;document.removeEventListener("keydown",key,true);removeEventListener("resize",close)}
 function key(e){if(e.key=="Escape"){e.stopPropagation();close()}}
 function place(w,m,fix){var b=[].filter.call(document.querySelectorAll('[data-kqo="'+k+'"]'),function(z){return z.offsetParent}).pop()||btn,r=b.getBoundingClientRect(),bl=innerHeight-r.bottom-12,up=bl<240&&r.top>bl,a=Math.min(m,up?r.top-12:bl);
  L.style.cssText="position:fixed;left:"+Math.max(8,Math.min(r.left,innerWidth-w-18))+"px;"+(up?"bottom:"+(innerHeight-r.top+4):"top:"+(r.bottom+4))+"px;"+(fix?"width:"+w+"px;height:"+a:"min-width:"+Math.max(r.width,w)+"px;max-width:360px;max-height:"+a)+"px"}
  
 function two(){var v=KE.f[k],B,R;if(!qi){sg=((x.o.filter(function(p){return p.k==v})[0])||x.o[0]).g;L.className="nsls kql ks2";L.setAttribute("role","dialog");
   L.innerHTML='<div class="hd"></div><div class="tt">'+esc(x.n)+'</div><div class="nsq"><input type="search" autocomplete="off" enterkeyhint="go" placeholder="'+esc(x.two)+'" aria-label="Buscar"></div><div class="ksb"></div>';qi=L.querySelector("input");
   qi.oninput=function(){qt=qi.value.trim();two();B=L.querySelector(".ksr button");if(qt&&B)B.classList.add("hi")};
   qi.onkeydown=function(e){var l=[].slice.call(L.querySelectorAll(".ksr button")),i=l.findIndex(function(z){return z.classList.contains("hi")}),d=e.key=="ArrowDown"?1:e.key=="ArrowUp"?-1:0;
    if(d&&l.length){e.preventDefault();if(i>=0)l[i].classList.remove("hi");i=Math.max(0,Math.min(l.length-1,i+d));l[i].classList.add("hi");l[i].scrollIntoView({block:"nearest"})}else if(e.key=="Enter"){e.preventDefault();if(l[i])l[i].click()}};
   if(wide){place(430,480,1);setTimeout(function(){try{qi.focus({preventScroll:true})}catch(z){}},0)}
   else{var V=window.visualViewport,fit=function(){ov.style.bottom="auto";ov.style.top=V.offsetTop+"px";ov.style.height=V.height+"px"};if(V){V.addEventListener("resize",fit);V.addEventListener("scroll",fit);ov._off=function(){V.removeEventListener("resize",fit);V.removeEventListener("scroll",fit)}}}}
  B=L.querySelector(".ksb");R=B.querySelector(".ksl");R=R?R.scrollTop:0;B.innerHTML=keTwo(x,v,sg,qt);if(B=L.querySelector(".ksl"))B.scrollTop=R}
 function paint(){if(x.two)return two();var a=[].concat(KE.f[k]==null?[]:KE.f[k]),op=KES==2?keMk(x):[],y=L.scrollTop,g=null,h='<div class="hd"></div><div class="tt">'+esc(x.n)+"</div>",o={},j,c,D;
  for(j in KE.f)if(j!=k)o[j]=KE.f[j];c=KD.k+KU.k+k+KE.q+JSON.stringify(o);paint.c=c;D=KED[c]||{};
  if(KES==2&&!x.pf&&ask!=c&&op.some(function(p){return D[p.k]==null})){ask=c;paint.id=++KEN;KEW.postMessage({t:"opts",id:KEN,g:KD.k,u:KU.k,f:keFq(o),k:k,m:x.m?1:0,o:op.map(function(p){return p.k}).filter(function(p){return D[p]==null})})}
  if(KES!=2)h+='<div class="nsno">'+(KES<0?"No se pudo cargar. Revisa la conexión y ábrelo otra vez.":"Cargando…")+"</div>";
  else{h+='<button type="button" role="option" data-kqk="" class="'+(a.length?"":"on")+'"><span>Cualquiera</span>'+(a.length?"":FCHK)+"</button>";
   op.forEach(function(p){var on=a.indexOf(p.k)>=0,d=D[p.k];if(p.g&&p.g!=g){g=p.g;h+='<div class="gh">'+esc(g)+"</div>"}
    h+='<button type="button" role="option" aria-selected="'+on+'" data-kqk="'+esc(p.k)+'" class="'+(on?"on":"")+(d===0||d&&KE.b&&d>KE.b+.5?" kqn":"")+'"><span>'+esc(p.n)+(p.d?'<small class="fsb">'+esc(p.d)+"</small>":"")+'</span><i class="ftg">'+(x.pf||d==null?"":d?"desde "+money(Math.ceil(d)):"no combina")+"</i>"+(on?FCHK:"")+"</button>"});
   if(x.m&&!wide)h+='<div class="fok"><button type="button" class="btn" data-kqd>Listo</button></div>'}
  L.innerHTML=h;L.scrollTop=y;
  if(wide)place(290,420)}
 paint.close=close;KEO=paint;
 ov.onclick=function(e){e.stopPropagation();var b=e.target.closest("[data-ksg]");if(b){sg=b.getAttribute("data-ksg");two();return}b=e.target.closest("[data-kqk]");if(!b){if(e.target.closest("[data-kqd]")||!e.target.closest(".nsls"))close();return}
  var v=b.getAttribute("data-kqk"),a=[].concat(KE.f[k]==null?[]:KE.f[k]),i=a.indexOf(v);
  if(v=="!"){if(i>=0)delete KE.f[k];else KE.f[k]=["!"];close()}
  else if(!v||!x.m){if(v)KE.f[k]=v;else delete KE.f[k];close()}else{if(i>=0)a.splice(i,1);else{ 
    var gp={};keOp(x).forEach(function(p){gp[p.k]=p.g});a=a.filter(function(z){return v.charAt(0)=="*"?gp[z]!=v.slice(1):z!="*"+gp[v]}).filter(function(z){return z!="!"});a.push(v)}if(a.length)KE.f[k]=a;else delete KE.f[k]}
  if(v&&i<0)T("b",KD.k+":f:"+k+"="+v);keGo()};
 document.addEventListener("keydown",key,true);document.body.appendChild(ov);if(wide)addEventListener("resize",close);paint();
 var s=L.querySelector(".ksr .on")||L.querySelector("button.on"),R=x.two?L.querySelector(".ksr"):L;if(s)R.scrollTop=s.offsetTop-R.clientHeight/2};
keSheet=$F.keSheet=function(){var ov=document.createElement("div");ov.className="nsov kqh";ov.innerHTML='<div class="nsls fx" role="dialog" aria-label="Filtros"></div>';
 function close(){ov.remove();KEH=null;document.removeEventListener("keydown",key,true);removeEventListener("popstate",close)}
 function key(e){if(e.key=="Escape"&&!ov.nextElementSibling){e.stopPropagation();close()}}
 KEH=function(){var L=ov.firstChild,y=L.scrollTop;L.innerHTML='<div class="hd"></div><div class="tt">Filtros'+(keN()||KE.b?'<button type="button" class="fltc" data-kqx="*">Limpiar</button>':"")+'</div><div class="fxr"><span>Para</span>'+keSel(KEUS)+"</div>"+
   [1,0].map(function(v){var l=keL().filter(function(x){return(x.v==1)==!!v&&(x.v!=-1||KE.f[x.k]!=null)});return(l.length&&!v?'<div class="gh">Más</div>':"")+l.map(function(x){return keUno(x)?keBt(x,"nsel"):'<div class="fxr"><span>'+esc(x.n)+"</span>"+keBt(x,"nsel")+"</div>"}).join("")}).join("")+'<div class="kqe">'+kePer()+'</div><div class="fok"><button type="button" class="btn" data-kqd>Ver equipos</button></div>';L.scrollTop=y};
 ov.addEventListener("click",function(e){if(e.target===ov||e.target.closest("[data-kqd],a"))close()});
 document.addEventListener("keydown",key,true);addEventListener("popstate",close);document.body.appendChild(ov);KEH();keLoad()};
bClick=$F.bClick=function(t,d){if(!BD)return;var bu=bUse();
  if(d.bu!=null&&d.bu!=PC.u)T("b",BD.k+":use:"+d.bu);
  if(d.bu==FREE){if(PC.u!=FREE){PC.u=FREE;PC.n=0;bFx={};pcSave();bView()}return}
  if(d.bu!=null){var nu=BD.uses.filter(function(x){return x.k==d.bu})[0];if(nu&&nu!==bu){PCold=null;bFx={};bApply(nu,Math.floor((bBuildsQ(nu).length-1)/3));bView()}return}
  if(d.bn!=null){if(bu){bFx={};bApply(bu,(PC.n||0)+ +d.bn);bPaint()}return}
  if(d.bx!=null){var wo=PC.h&&PC.h[d.bx]!=null;delete PC.p[d.bx];delete PC.q[d.bx];delete bFx[d.bx];if(wo){delete PC.h[d.bx];bRe();bView()}else{pcSave();bPaint()}return}
  if(d.bq!=null){var qi=+d.bq,qk=PC.p[qi],qn=bQ(qi)+ +d.d;if(!qk||qn<1||qn>bMax(qi,qk))return;bFx={};
   if(qn>1)PC.q[qi]=qn;else delete PC.q[qi];pcSave();bPaint();return}
  if(d.bs!=null){bY=window.scrollY;history.pushState({b:1,n:hN()+1},"",new URL(bHome()+"&c="+d.bs,ROOT).href);route();return}
  if(d.bp!=null){var si=new URLSearchParams(location.search).get("c");if(si==null)return;
   bFx={};if(PC.h&&PC.h[si]!=null)PC.h[si]=d.bp||"";if(d.bp){PC.p[si]=d.bp;var q0=Math.min(bQ(si),bMax(si,d.bp));if(q0>1&&bBad(d.bp,si,q0).length>bBad(d.bp,si,1).length)q0=1;
    if(q0>1)PC.q[si]=q0;else delete PC.q[si];bFix(si).forEach(function(j){bFx[j]=1})}else{delete PC.p[si];delete PC.q[si]}pcSave();bBack();return}
  if(t.id=="bCart"){T("b",BD.k+":cart");var ids=Object.keys(PC.p).filter(function(k){return!(PC.h&&PC.h[k]!=null)}).map(function(k){return PC.p[k]+"*"+bQ(k)}).join(",");if(!ids)return;
   if(!kIn(ids)){if(!kAdd(ids))return;toast("Añadido a la cesta")}go("./?cart=1");return}
  if(t.id=="bWa"){T("wa","armador");T("b",BD.k+":wa");window.open(waUrl(bText()),"_blank");return}
  if(t.id=="bShare"){T("b",BD.k+":share");var bl=new URL(bHome()+"&pc="+BD.slots.map(function(s,i){return PC.p[i]&&!(PC.h&&PC.h[i]!=null)?PC.p[i]+(bQ(i)>1?"*"+bQ(i):""):""}).filter(Boolean).join(","),ROOT).href;
   if(navigator.share)navigator.share({title:BD.title,url:bl}).catch(function(){});
   else if(navigator.clipboard)navigator.clipboard.writeText(bl).then(function(){toast("Enlace copiado")},function(){});return}
  if(t.id=="bReset"){if(PCold){PC=PCold;PCold=null}else{PCold=PC;PC={u:"",n:0,p:{},q:{}}}bFx={};pcSave();bView();window.scrollTo(0,0);return}};
swInit=$F.swInit=function(){if(!("serviceWorker" in navigator)||location.protocol=="file:")return;
 navigator.serviceWorker.register("sw.js").then(function(){return navigator.serviceWorker.ready}).then(function(reg){
  calm(function(){if(reg.active)reg.active.postMessage({t:"prime",page:NAV0,urls:["./","data/manifest.json","data/products-index.json"].map(function(u){return new URL(u,ROOT).href})})})}).catch(function(){});
 



 var upd={},lastT=0;["pointerdown","keydown","wheel","touchstart"].forEach(function(n){window.addEventListener(n,function(){lastT=Date.now()},{passive:true,capture:true})});
 


 function updSafe(nav){if(!nav&&!document.hidden)return false;var a=document.activeElement;
  if(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))return false;
  if([].some.call(document.querySelectorAll("textarea"),function(t){return(t.value||"").trim()}))return false;
  try{if(window.sheetOpen&&window.sheetOpen())return false}catch(x){}return true}
 function updApply(nav){if(!(upd.page||upd.data)||!updSafe(nav))return false;
  if(upd.page){var k=0;try{k=+sessionStorage.getItem("rl")||0}catch(x){}
   if(Date.now()-k<60000)return false;try{sessionStorage.setItem("rl",Date.now())}catch(x){}location.reload();return true}
  if(upd.data){upd.data=0;load(true,nav);return!!nav}return false}
 






 var CK={t:Date.now(),h:0,stale:0,rel:null};
 function ckSlow(){var c=navigator.connection||{};return!!c.saveData||/2g/.test(c.effectiveType||"")}
 function ckWatch(){var w={},vh=innerHeight;
  [].forEach.call(document.querySelectorAll(".card [data-add]"),function(b){var r=b.closest(".card").getBoundingClientRect();if(r.height&&r.bottom>-vh&&r.top<2*vh)w[b.getAttribute("data-add")]=1});
  if(gal&&!gal.cz&&$("pSpecBox"))w[gal.slug]=1;
  getCart().items.forEach(function(i){w[i.productId]=1});return w}
 function ckRev(){["data/manifest.json","data/products-index.json"].forEach(function(u){fT(new URL(u,ROOT).href).catch(function(){})})}
 function ckRun(){if(document.hidden||!navigator.onLine||!ready||!navigator.serviceWorker.controller)return;CK.t=Date.now();
   
  var ac=window.AbortController?new AbortController():null,at=setTimeout(function(){if(ac)ac.abort()},15000);
  fetch(new URL("data/cambios.json",ROOT).href,{cache:"no-cache",signal:ac?ac.signal:void 0}).then(function(r){return r.ok?r.json():null}).then(function(d){
   clearTimeout(at);var my=+M.Ver||0,g=d&&+d.g||0;if(g>(+document.documentElement.getAttribute("data-g")||0)&&g!=UG.g){UG={g:g,ok:"",n:0,b:0};ugRun()}
   if(!d||!(d.v>my))return;
   if(!my||my<(d.min||0)){CK.stale=1;return}
   var w=ckWatch(),rel=[];
   Object.keys(d.c||{}).forEach(function(s){var e=d.c[s],p=bySlug[s];if(!(e.v>my)||!w[s])return;
    if(e.x?p:(!p||p.Price!=e.p||(p.Discount||0)!=(e.d||0)||p.Update!=e.u))rel.push(s)});
   if(rel.length){CK.rel=rel;CK.want=d.v;CK.exp=d.c;CK.n=0;ckRev();setTimeout(ckLate,20000)}else CK.stale=1}).catch(function(){clearTimeout(at)})}
 function ckLate(){if(CK.rel)ckPatch()}
 



 var UG={g:0,ok:"",n:0,b:0};
 function ugIn(t){var m=/<html[^>]* data-g="(\d+)"/.exec(t);return m?+m[1]:0}
 function ugSafe(){if(!updSafe(1)||Date.now()-lastT<5000||!$("zoom").hidden)return false;
  return![].some.call(document.querySelectorAll("input,textarea"),function(i){return i.id!="q"&&i.offsetParent&&!/^(checkbox|radio|hidden|button|range)$/.test(i.type)&&i.value!=i.defaultValue})}
 function ugRun(){if(!UG.g||UG.b||!navigator.onLine)return;var k=location.href.split(/[?#]/)[0];
  if(UG.ok==k){if(!ugSafe())return;try{if(+sessionStorage.getItem("ug")>=UG.g){UG.g=0;return}sessionStorage.setItem("ug",UG.g)}catch(x){UG.g=0;return}location.reload();return}
  if(UG.n>=9){UG.g=0;return}UG.n++;UG.b=1;
  Promise.all([ROOT,k,"data/app.json","data/manifest.json"].map(function(u){return fT(new URL(u,ROOT).href).then(function(r){return r.text()})})).then(function(v){UG.b=0;
   function j(t){t=(JSON.parse(t).App||[])[0];return!!t&&v[0].indexOf(t)>0}if(Math.min(ugIn(v[0]),ugIn(v[1]))>=UG.g&&j(v[2])&&j(v[3])){UG.ok=k;ugRun()}},function(){UG.b=0})}
 setInterval(function(){if(UG.ok||Date.now()-(UG.t||0)>20000){UG.t=Date.now();ugRun()}},2000);
 

 function ckFresh(d,rel){var m={};Object.keys(d||{}).forEach(function(c){Object.keys(d[c]||{}).forEach(function(s){(d[c][s]||[]).forEach(function(p){m[p.Slug||toSlug(p.Label)]=p})})});
  return rel.every(function(s){var e=(CK.exp||{})[s],p=m[s];if(!e)return true;
   return e.x?!p:!!p&&p.Price==e.p&&(p.Discount||0)==(e.d||0)&&p.Update==e.u})}
 function ckCards(s){var q=window.CSS&&CSS.escape?CSS.escape(s):s;return[].map.call(document.querySelectorAll('.card [data-add="'+q+'"]'),function(b){return b.closest(".card")})}
 function ckPatch(){var rel=CK.rel;if(!rel)return;
  Promise.all([getJSON("data/manifest.json"),getJSON("data/products-index.json")]).then(function(r){var y=window.scrollY;
    
   if((+(r[0]||{}).Ver||0)<CK.want||!ckFresh(r[1],rel)){if(++CK.n<3){ckRev();setTimeout(ckLate,20000)}else CK.rel=null;return}
   CK.rel=null;ingest(r);upd.data=0;CK.stale=0;cartChk();
   rel.forEach(function(s){var p=bySlug[s];
    ckCards(s).forEach(function(c){if(!c)return;
     if(p){var t=document.createElement("div");t.innerHTML=card(p);c.replaceWith(t.firstChild)}
     else{c.classList.add("xgone");var e=c.querySelector(".price");if(e)e.textContent="Agotado"}});
    if(gal&&!gal.cz&&gal.slug===s&&$("pSpecBox")&&$("pAdd")){var a=$("pAdd"),b=a.parentNode;while(b&&!b.querySelector(".price"))b=b.parentNode;var e=b&&b.querySelector(".price");
     if(!p){if(e)e.textContent="Agotado";a.disabled=true}else{if(e){e.className="price"+pxRb(p);e.innerHTML=usd(p.Price)}pDetail(s,1)}}});
   if(!$("vCart").hidden)cartView();
   if(document.querySelector("#vBuild:not([hidden]) .ktv"))route(true);
   if(Math.abs(window.scrollY-y)>2)window.scrollTo(0,y)}).catch(function(){})}
 window.updNav=function(){if(CK.stale){CK.stale=0;ckRev()}return updApply(1)};
 setInterval(updApply,10000);
 setInterval(function(){if(Date.now()-CK.t>=(ckSlow()?1200000:600000))ckRun()},60000);
 document.addEventListener("visibilitychange",function(){if(document.hidden){CK.h=Date.now();updApply();return}
  var away=CK.h?Date.now()-CK.h:0;
  if(away>1800000&&navigator.onLine&&navigator.serviceWorker.controller)fetch(new URL("./",ROOT).href).catch(function(){});
  if(away>300000)ckRun()});
 navigator.serviceWorker.addEventListener("message",function(e){var d=e.data||{};if(d.t!="upd")return;
  

  if(/\/data\/products-index\.json$/.test(d.url)&&CK.rel){ckPatch();return}
  if(/\/data\/manifest\.json$/.test(d.url)&&CK.rel)return;
  if(/\/data\/(manifest|products-index)\.json$/.test(d.url))upd.data=1;
  else if(/\/data\/builder\.json$/.test(d.url)){if(BL){BT=0;bLoad()}if(KL)kLoad()}
   
  else if(/\/data\/filters\.json$/.test(d.url)){if(FD||FDb){FD=null;FDb=0;fltLoad()}}
  else if(/\/data\/products\/[^\/]+\.json$/.test(d.url)){if(gal&&!gal.cz&&$("pSpecBox")&&d.url==new URL("data/products/"+enc(gal.slug)+".json",ROOT).href)pDetail(gal.slug,1);
    
   if(window.__xcmpUpd)try{__xcmpUpd(decodeURIComponent(d.url.replace(/^.*\/data\/products\/|\.json$/g,"")))}catch(x){}}
  else if(d.url==ROOT){upd.page=1;ckRun()}    
  updApply()})};
/*~~*/





(function(){if(!window.HTMLSelectElement||!window.MutationObserver)return;
var VAL=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),IDX=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex"),
 ARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',OK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 E=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})},
  
 ICO = { spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    account: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    cash: '<svg class="fl" viewBox="0 -960 960 960" aria-hidden="true"><path d="M260-630q-25 0-42.5-17.5T200-690v-130q0-25 17.5-42.5T260-880h440q25 0 42.5 17.5T760-820v130q0 25-17.5 42.5T700-630H260Zm30-60h380q13 0 21.5-8.5T700-720v-70q0-13-8.5-21.5T670-820H290q-13 0-21.5 8.5T260-790v70q0 13 8.5 21.5T290-690ZM140-80q-25 0-42.5-17.5T80-140v-70h800v70q0 25-17.5 42.5T820-80H140ZM80-240l145-324q8-16 22.5-26t31.5-10h402q17 0 31.5 10t22.5 26l145 324H80Zm260-80h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm0-80h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm0-80h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm120 160h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm0-80h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm0-80h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm120 160h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm0-80h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Zm0-80h40q8 0 14-6t6-14q0-8-6-14t-14-6h-40q-8 0-14 6t-6 14q0 8 6 14t14 6Z"/></svg>' },
 IC=function(o){var k=o&&o.getAttribute&&o.getAttribute("data-icon");return k&&ICO[k]?'<i class="nsic">'+ICO[k]+"</i>":""},
 isPh=function(o){return o&&o.disabled&&o.value===""};
function lab(s){if(s.id){var f=document.querySelector('label[for="'+s.id+'"]');if(f)return f}return s.closest("label")}
function title(s){if(s.getAttribute("aria-label"))return s.getAttribute("aria-label");var l=lab(s),sp=l&&(l.querySelector(":scope>span")||l);return sp?sp.textContent:(s.title||"")}
function paint(s){var b=s._nsel;if(!b||!b.firstChild)return;var o=s.options[IDX.get.call(s)];var x=!!(o&&o.getAttribute("data-x")),dot=!x&&!!s.querySelector("option[data-x]");
 b.firstChild.innerHTML=(dot?'<i class="nsdot"></i>':"")+(o&&!isPh(o)?IC(o):"")+E(o?o.text:"—");b.firstChild.className=!o||isPh(o)||o.value===""?"ph":x?"x":"";b.disabled=s.disabled}



function srch(s,ov,opts,wide){if(!s.hasAttribute("data-find")&&opts.length<12)return;var P=ov.firstChild,
 FN=function(x){return String(x).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()},
 d=document.createElement("div");d.className="nsq";d.innerHTML='<input type="search" autocomplete="off" enterkeyhint="go" placeholder="Escribe para buscar" aria-label="Buscar">';
 var tt=P.querySelector(".tt");P.insertBefore(d,tt?tt.nextSibling:P.children[1]);var q=d.firstChild,no=document.createElement("div");no.className="nsno";no.textContent="Sin resultados";no.hidden=true;P.appendChild(no);
 var R=[].slice.call(P.querySelectorAll("button[data-i]")),act=null,
  vis=function(){return R.filter(function(r){return!r.hidden&&!r.disabled})},
  hi=function(r){if(act)act.classList.remove("hi");act=r||null;if(act){act.classList.add("hi");act.scrollIntoView({block:"nearest"})}};
 q.oninput=function(){var f=FN(q.value.trim());R.forEach(function(r){r.hidden=!!f&&FN(opts[+r.getAttribute("data-i")].text).indexOf(f)<0});
  [].forEach.call(P.querySelectorAll(".gh,.nssep"),function(g){var x=g.nextElementSibling,y=false;while(x&&x.tagName=="BUTTON"){if(!x.hidden)y=true;x=x.nextElementSibling}g.hidden=!y});
  var v=vis();no.hidden=R.some(function(r){return!r.hidden});hi(f?v[0]:null);if(!f)P.scrollTop=0};
 q.onkeydown=function(e){var v=vis(),i=v.indexOf(act);if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();if(v.length)hi(v[e.key=="ArrowDown"?Math.min(v.length-1,i+1):Math.max(0,i-1)])}
  else if(e.key=="Enter"){e.preventDefault();var r=act||(v.length==1?v[0]:null);if(r)r.click()}};
 if(wide)setTimeout(function(){try{q.focus({preventScroll:true})}catch(x){}},0);
 else{var V=window.visualViewport;if(V){var fit=function(){ov.style.bottom="auto";ov.style.top=V.offsetTop+"px";ov.style.height=V.height+"px"};V.addEventListener("resize",fit);V.addEventListener("scroll",fit);ov._off=function(){V.removeEventListener("resize",fit);V.removeEventListener("scroll",fit)}}}}
function open(s){var b=s._nsel,cur=VAL.get.call(s),wide=matchMedia("(min-width: 600px) and (pointer: fine)").matches,h="",t=title(s),opts=[];
 [].forEach.call(s.children,function(c){var add=function(o){if(isPh(o))return;opts.push(o);var on=o.value===cur&&o.selected;
   var x=o.getAttribute("data-x")?" x":"",sb=o.getAttribute("data-sub");
   h+='<button type="button" role="option" data-i="'+(opts.length-1)+'"'+(on?' class="on'+x+'" aria-selected="true"':x?' class="x"':"")+(o.disabled&&!on?" disabled":"")+"><span>"+IC(o)+E(o.text)+(o.getAttribute("data-n")?"<small>"+E(o.getAttribute("data-n"))+"</small>":"")+(sb?'<small class="fsb">'+E(sb)+"</small>":"")+"</span>"+(on?OK:"")+"</button>"};
  if(c.tagName=="OPTGROUP"){var ch=[].filter.call(c.children,function(o){return!isPh(o)});if(ch.length){h+=c.label===""?'<div class="nssep" role="separator"></div>':'<div class="gh">'+E(c.label)+"</div>";ch.forEach(add)}}else if(c.tagName=="OPTION")add(c)});
 var ov=document.createElement("div");ov.className="nsov"+(wide?" w":"");
 ov.innerHTML='<div class="nsls" role="listbox"'+(t?' aria-label="'+E(t)+'"':"")+'><div class="hd"></div>'+(t?'<div class="tt">'+E(t)+"</div>":"")+h+"</div>";
 var close=function(){if(ov._off)ov._off();ov.remove();document.removeEventListener("keydown",key,true);removeEventListener("scroll",away,true);removeEventListener("resize",close);try{b.focus({preventScroll:true})}catch(x){}},
  key=function(e){if(e.key=="Escape"){e.stopPropagation();close()}},away=function(e){if(!ov.firstChild.contains(e.target))close()};
 ov.onclick=function(e){e.stopPropagation();var r=e.target.closest&&e.target.closest("button[data-i]");if(!r){if(!e.target.closest(".nsls"))close();return}if(r.disabled)return;
  var o=opts[+r.getAttribute("data-i")];close();if(o.selected)return;o.selected=true;paint(s);
  s.dispatchEvent(new Event("input",{bubbles:true}));s.dispatchEvent(new Event("change",{bubbles:true}))};
 document.addEventListener("keydown",key,true);document.body.appendChild(ov);srch(s,ov,opts,wide);
 if(wide){var L=ov.firstChild,r=b.getBoundingClientRect(),vh=innerHeight,vw=innerWidth,hh=Math.min(L.scrollHeight,360),bl=vh-r.bottom-12,ab=r.top-12,uw=bl<hh&&ab>bl,w=Math.max(r.width,200);L.style.cssText="position:fixed;left:"+Math.max(8,r.left)+"px;min-width:"+Math.min(w,vw-16)+"px;max-width:"+Math.max(Math.min(400,vw-16),Math.min(r.width,vw-16))+"px;max-height:"+Math.max(160,Math.min(360,uw?ab:bl))+"px;"+(uw?"bottom:"+(vh-r.top+4):"top:"+(r.bottom+4))+"px";var lw=L.offsetWidth;if(r.left+lw>vw-8)L.style.left=Math.max(8,r.right-lw)+"px";addEventListener("scroll",away,true);addEventListener("resize",close);ov.addEventListener("wheel",away,{passive:true})}
 var on=ov.querySelector("button.on"),P=ov.firstChild;if(on)P.scrollTop=on.offsetTop-P.clientHeight/2+on.offsetHeight/2}
function up(){[].forEach.call(document.querySelectorAll("select:not([multiple]):not([data-nsel])"),function(s){s.setAttribute("data-nsel","");if(s._nsel)return;
 var b=document.createElement("button");b.type="button";b.className="nsel";b.setAttribute("aria-haspopup","listbox");if(s.getAttribute("aria-label"))b.setAttribute("aria-label",s.getAttribute("aria-label"));
 b.innerHTML="<span></span>"+ARR;b.onclick=function(e){e.preventDefault();e.stopPropagation();if(!s.disabled)open(s)};
 s._nsel=b;s.style.display="none";s.parentNode.insertBefore(b,s.nextSibling);
 var l=s.id&&document.querySelector('label[for="'+s.id+'"]');if(l)l.addEventListener("click",function(e){e.preventDefault();if(!s.disabled)b.click()});
 Object.defineProperty(s,"value",{configurable:true,get:function(){return VAL.get.call(s)},set:function(v){VAL.set.call(s,v);paint(s)}});
 Object.defineProperty(s,"selectedIndex",{configurable:true,get:function(){return IDX.get.call(s)},set:function(v){IDX.set.call(s,v);paint(s)}});
 new MutationObserver(function(){paint(s)}).observe(s,{childList:true,subtree:true,attributes:true,attributeFilter:["disabled","selected"]});paint(s)})}
up();new MutationObserver(up).observe(document.body,{childList:true,subtree:true})})();










(function(){if(window.__numSel)return;window.__numSel=1;
 function num(t){if(!t||t.tagName!="INPUT"||t.readOnly||t.disabled)return false;var m=t.getAttribute("inputmode");return m=="decimal"||m=="numeric"}
 document.addEventListener("focusin",function(e){var t=e.target;if(!num(t)||!t.value)return;
  function up(ev){ev.preventDefault();t.removeEventListener("mouseup",up)}t.addEventListener("mouseup",up);setTimeout(function(){t.removeEventListener("mouseup",up)},600);
  setTimeout(function(){if(document.activeElement===t)try{t.select()}catch(x){}},0)})})();



(function(){if(window.imgZoom)return;
 window.imgZoom=function(z){if(z._zr)return;
  var im=z.querySelector("img"),s=1,x=0,y=0,P={},mv=0,gx=0,gy=0,gd=0,ty="",lt=0,lx=0,ly=0;
  function max(){return Math.min(8,Math.max(4,3*im.naturalWidth/(im.offsetWidth||1)))}
  function put(a){var mx=Math.max(0,(im.offsetWidth*s-z.clientWidth)/2),my=Math.max(0,(im.offsetHeight*s-z.clientHeight)/2);
   x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));im.classList.toggle("zt",!!a);
   im.style.transform=s>1?"translate("+x+"px,"+y+"px) scale("+s+")":"";z.classList.toggle("zon",s>1)}
   
  function at(k,cx,cy,a){var r=z.getBoundingClientRect(),px=cx-r.left-r.width/2,py=cy-r.top-r.height/2;k=Math.max(1,Math.min(max(),k));
   x=px-(px-x)*k/s;y=py-(py-y)*k/s;s=k;put(a)}
  function base(){var k=Object.keys(P),a=P[k[0]],b=P[k[1]];if(!a)return;gx=b?(a[0]+b[0])/2:a[0];gy=b?(a[1]+b[1])/2:a[1];gd=b?Math.hypot(a[0]-b[0],a[1]-b[1]):0}
  z._zr=function(){s=1;x=y=0;P={};z.classList.remove("zdr");put(0)};
  z.classList.add("zmz");
  z.addEventListener("wheel",function(e){e.preventDefault();var d=e.deltaY*(e.deltaMode==1?33:1);
   at(s*Math.exp(-d*(e.ctrlKey?.01:.002)),e.clientX,e.clientY,Math.abs(d)>40)},{passive:false});
  z.addEventListener("dragstart",function(e){e.preventDefault()});
  z.addEventListener("pointerdown",function(e){if(e.target.closest("button")||e.button)return;ty=e.pointerType;
   if(e.isPrimary){P={};mv=0}P[e.pointerId]=[e.clientX,e.clientY];base()});
  z.addEventListener("pointermove",function(e){if(!P[e.pointerId])return;var ox=gx,oy=gy,od=gd,n=Object.keys(P).length;P[e.pointerId]=[e.clientX,e.clientY];
   if(n==1&&!mv&&Math.hypot(e.clientX-gx,e.clientY-gy)<6)return;
   if(!mv){mv=1;try{z.setPointerCapture(e.pointerId)}catch(v){}}
   base();if(n>1){if(od&&gd){x+=gx-ox;y+=gy-oy;at(s*gd/od,gx,gy)}}
   else if(s>1){x+=gx-ox;y+=gy-oy;z.classList.add("zdr");put(0)}});
  function up(e){if(!P[e.pointerId])return;delete P[e.pointerId];base();if(!Object.keys(P).length){z.classList.remove("zdr");if(s>1&&s<1.08){s=1;put(1)}}}
  z.addEventListener("pointerup",up);z.addEventListener("pointercancel",up);
   
  z.addEventListener("click",function(e){if(e.target.closest("button"))return;if(!mv&&e.target!=im)return;e.stopImmediatePropagation();if(mv){mv=0;return}
   if(ty=="touch"){var t=Date.now(),two=t-lt<350&&Math.hypot(e.clientX-lx,e.clientY-ly)<40;lt=two?0:t;lx=e.clientX;ly=e.clientY;if(!two)return}
   else if(e.detail>1)return;
   at(s>1?1:2.5,e.clientX,e.clientY,1)},true);
  addEventListener("resize",function f(){if(z.isConnected)put(0);else removeEventListener("resize",f)})}})();
(function(){if(window.__sheetGuard)return;window.__sheetGuard=1;
 var D=typeof WeakSet=="function"?new WeakSet():null,FIELD='input:not([type=hidden]),textarea,select,[contenteditable=true],[data-ok],.adok,.etok',
  CLOSE='.adcl,.nscx,#accX,[aria-label="Cerrar"],[data-close],[aria-haspopup]';
 function isOv(e){if(!e||e.nodeType!=1||e===document.body||e===document.documentElement||!e.firstElementChild)return false;var s=getComputedStyle(e);
  if(s.position!="fixed"||s.pointerEvents=="none"||e.hidden)return false;var r=e.getBoundingClientRect();var de=document.documentElement;return r.width>=de.clientWidth*.85&&r.height>=de.clientHeight*.6}
 function ovOf(t){for(var e=t;e&&e!==document.body;e=e.parentElement)if(isOv(e))return e;return null}
 function stack(){var L=[];(document.elementsFromPoint?document.elementsFromPoint(1,1):[]).forEach(function(x){var o=ovOf(x);if(o&&L.indexOf(o)<0)L.push(o)});return L}
 function guarded(o){return!!D&&D.has(o)&&!o.classList.contains("nsov")&&!o.querySelector("[role=listbox],[role=menu]")&&!!o.querySelector(FIELD)}
 function nope(el){if(!el)return;el.classList.remove("xnope");void el.offsetWidth;el.classList.add("xnope");setTimeout(function(){el.classList.remove("xnope")},450)}
 function tgt(o){var b=o.querySelector("[data-ok],.adok,.etok");if(b)return b;var L=o.querySelectorAll(".btn");for(var i=L.length-1;i>=0;i--)if(!L[i].closest(CLOSE))return L[i];return o.firstElementChild}
 window.sheetNope=nope;window.sheetOpen=function(){return stack().length>0};
 function touch(e){var o=ovOf(e.target);if(o&&D)D.add(o)}
 addEventListener("input",touch,true);addEventListener("change",touch,true);
 addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest('button:disabled,[aria-disabled="true"]');
  if(b&&!b.closest(".nsov,[role=listbox],[role=menu]"))nope(b)},true);
 addEventListener("click",function(e){var t=e.target;
  if(isOv(t)){if(guarded(t)){e.preventDefault();e.stopImmediatePropagation();nope(tgt(t))}return}
  var b=t.closest&&t.closest("button,[role=button],[role=option],[role=menuitem],label,a[data-i]"),o=b&&ovOf(b);
  if(!o||!D||b.closest(CLOSE)||b.disabled||b.getAttribute("aria-disabled")=="true")return;
  var L=stack(),i=L.indexOf(o);(i<0?[o]:L.slice(i)).forEach(function(x){D.add(x)})},true);
 

 function canSc(t,o,dx,dy){var h=Math.abs(dx)>Math.abs(dy);for(var el=t;el&&el.nodeType==1;el=el.parentElement){var s=getComputedStyle(el);
   if(h){if(/auto|scroll/.test(s.overflowX)&&el.scrollWidth>el.clientWidth+1&&(dx<0?el.scrollLeft>0:el.scrollLeft+el.clientWidth<el.scrollWidth-1))return true}
   else if(/auto|scroll/.test(s.overflowY)&&el.scrollHeight>el.clientHeight+1&&(dy<0?el.scrollTop>0:el.scrollTop+el.clientHeight<el.scrollHeight-1))return true;
   if(el===o)break}return false}
 function skip(t){return t.closest&&t.closest("input[type=range],canvas,.leaflet-container")}
 addEventListener("wheel",function(e){if(e.ctrlKey||e.defaultPrevented||skip(e.target))return;var o=ovOf(e.target);
  

  if(o&&o.classList.contains("nsov")&&o.classList.contains("w")&&!e.target.closest(".nsls")){o.click();return}
  if(o&&!canSc(e.target,o,e.deltaX,e.deltaY))e.preventDefault()},{capture:true,passive:false});
 var tx=0,ty=0;
 addEventListener("touchstart",function(e){var p=e.touches[0];if(p){tx=p.clientX;ty=p.clientY}},{capture:true,passive:true});
 addEventListener("touchmove",function(e){var p=e.touches[0];if(!p||e.touches.length>1||!e.cancelable||skip(e.target))return;var o=ovOf(e.target);
  if(o&&!canSc(e.target,o,tx-p.clientX,ty-p.clientY))e.preventDefault();tx=p.clientX;ty=p.clientY},{capture:true,passive:false});
 addEventListener("keydown",function(e){if(e.key!="Escape")return;var o=stack()[0];
  if(o&&guarded(o)){e.preventDefault();e.stopImmediatePropagation();nope(tgt(o))}},true)})();

/*fin*/