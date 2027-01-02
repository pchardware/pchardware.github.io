




"use strict";
var MOTOR=(function(){
 var LIM=3000000,GRID=5,SU="~suple";    
 function link(va,vb,ma,mb){
  if(va==null&&ma["default"]!=null)va=+ma["default"];if(vb==null&&mb["default"]!=null)vb=+mb["default"];
  if(va==null||vb==null)return true;
  if(ma.op)return ma.op=="le"?va<=vb:ma.op=="ge"?va>=vb:va==vb;
  var aa=Array.isArray(va),ab=Array.isArray(vb);
  if(aa||ab){aa=aa?va:[va];ab=ab?vb:[vb];return aa.some(function(x){return ab.indexOf(x)>=0})}
  var t=[[ma,va,vb],[mb,vb,va]];
  for(var i=0;i<2;i++)if(t[i][0].dir=="ge"&&t[i][0].order){var ic=t[i][0].order.indexOf(t[i][1]),ik=t[i][0].order.indexOf(t[i][2]);return ic<0||ik<0?t[i][1]==t[i][2]:ik>=ic}
  return va==vb}
 function factor(cap,need,mg,fl,full){if(cap==null||need==null||need<=0)return 1;var m=cap/need-1;
  if(full!=null&&full>need)return cap>=full-1e-9?1:cap<=need?fl:fl+(1-fl)*(cap-need)/(full-need);
  return m>=mg-1e-9?1:m<=0?fl:fl+(1-fl)*m/mg}
 

 function prep(u,deps,items,price,plus){var id=0,by={};
  u.links.forEach(function(l){(by[l[0]]=by[l[0]]||[]).push(l)});
  var S=u.slots.map(function(s,i){return{k:s.k,t:s.t,req:s.req,apart:s.apart,lo:s.lo||0,hi:s.hi||0,i:i,c:s.c.filter(function(c){return items[c[0]]&&price[c[0]]>0}).map(function(c){
   var x=items[c[0]],w=(s.w||{})[x.t]||0,v=c[1]*(plus&&plus[c[0]]||1);return{id:id++,s:c[0],t:x.t,p:price[c[0]],o:v*w,v:v,ax:u.xa&&u.xa[c[0]]?Object.assign({},x.ax,u.xa[c[0]]):x.ax,dv:x.dv||{},x:c[2],w:w,val:c[3],i:i}})
    .concat((s.sup||[]).map(function(y){var w=(s.w||{})[y[0]]||0,a={};a[SU]=y[1];return{id:id++,s:"~"+y[1],t:y[0],p:0,o:y[2]*w,v:y[2],ax:a,dv:{},x:0,w:w,val:1,i:i,virt:1}}))}});
  var U={k:u.k,S:S,by:by,N:id,ok:new Int8Array(id*id),pen:new Float32Array(id*id)};
  function ax(c,k){return k=="__qty"?1:c.ax[k]}
  U.pair=function(a,b){if(a.virt||b.virt)return a.ax[SU]==null||b.ax[SU]==null||a.ax[SU]===b.ax[SU];var z=a.id*id+b.id,r=U.ok[z];if(r)return r>0;var ok=true,pen=0,l=by[a.t]||[],i;
   for(i=0;i<l.length;i++){var L=l[i];if(L[2]!=b.t)continue;var m=L[4],va=ax(a,L[1]),vb=ax(b,L[3]);if(m.soft&&!u.pt)continue;
    if(!link(va,vb,m,L[5])){ok=false;break}
    if(m.pref){var f=1,c;if(m.op=="ge"){c=a;f=factor(va,vb,m.pref[0],m.pref[1],L[5].full?b.ax[L[5].full]:null)}else if(m.op=="le"){c=b;f=factor(vb,va,m.pref[0],m.pref[1],m.full?a.ax[m.full]:null)}
     if(f<1)pen+=(1-f)*(c.w||1)*c.v}}
   U.ok[z]=ok?1:-1;U.pen[z]=pen;return ok};
  U.eff=S.map(function(){return null});
  S.forEach(function(s){s.c.forEach(function(c){var e=[];deps.forEach(function(d){if(d.when.type!=c.t)return;var v=c.dv[d.when.field],vs=Array.isArray(v)?v:[v];
    if(!vs.some(function(x){return x!=null&&d.when["in"].map(String).indexOf(String(x))>=0}))return;
    S.forEach(function(o,j){if(j!=c.i&&o.t.some(function(t){return d.targets.indexOf(t)>=0}))e.push(j)})});
    
   c.e=e})});
  return U}
 function sig(c){return c.g||(c.g=c.t+JSON.stringify([c.ax,c.dv]))}
 function prune(cl){var g={},out=[];cl.forEach(function(c){(g[sig(c)]=g[sig(c)]||[]).push(c)});
  for(var k in g){var l=g[k].sort(function(a,b){return a.p-b.p||b.v-a.v});if(!l[0].w){out.push(l[0]);continue}var best=-1;l.forEach(function(c){if(c.v>best+1e-9){out.push(c);best=c.v}})}return out}
  
 function orden(S,C){return S.map(function(_,i){return i}).sort(function(a,b){var x=C[a].every(function(c){return!c.w}),y=C[b].every(function(c){return!c.w});return x-y||C[a].length-C[b].length})}
 function pack(S,C,hi){var n=S.length,ord=orden(S,C),
   B=Math.floor(hi/GRID)+2,dp=[],k,b,j;for(k=0;k<=n;k++)dp.push(new Float64Array(B));
  for(k=n-1;k>=0;k--){var i=ord[k],nx=dp[k+1],rw=dp[k],c=C[i];for(b=0;b<B;b++){var v=S[i].req?-Infinity:nx[b];for(j=0;j<c.length;j++){var q=Math.floor(c[j].p/GRID);if(q<=b){var w=c[j].o+nx[b-q];if(w>v)v=w}}rw[b]=v}}
  return{ord:ord,dp:dp,B:B}}
  
 function search(U,S,C,P,lo,hi,floor,min,sh){var xs=[],xm=[];S.forEach(function(s,i){if(s.base!=null){xs.push(i);xm.push(C[i].reduce(function(m,c){return Math.max(m,c.p-s.base)},0))}});
   
  function lim(th){if(th==Infinity)return th;for(var j=0;j<xs.length;j++)th+=pk[xs[j]]?Math.max(0,pk[xs[j]].p-S[xs[j]].base):xm[j];return th}
  var n=S.length,ord=P.ord,sm=new Float64Array(n+1),sx=new Float64Array(n+1),k,i,best=null,bo=floor,H=hi,nodes=0,cut=false,pk=new Array(n),dec=new Array(n),rq=new Int8Array(n);
  var L=C.map(function(c){return c.slice().sort(function(a,b){return b.o-a.o||(min?a.p-b.p:0)})});
  for(k=n-1;k>=0;k--){i=ord[k];var a=Infinity,z=0;C[i].forEach(function(c){a=Math.min(a,c.p);z=Math.max(z,c.p)});if(a==Infinity&&S[i].req)return{b:null,cut:false};sm[k]=sm[k+1]+(S[i].req?a:0);sx[k]=sx[k+1]+z}
  function rec(k,p,o,tl,th){if(cut)return;if(++nodes>MOTOR.lim){cut=true;return}
   if(k==n){if(p<lo-1e-9||p>H+1e-9||p<tl-1e-6||p>lim(th)+1e-6)return;
    if(min){if(o>=floor-1e-9){best={o:o,p:p,c:pk.slice()};H=p-.01}return}
    if(!best||o>best.o+1e-6||Math.abs(o-best.o)<=1e-6&&p<best.p){if(o>=floor-1e-9){best={o:o,p:p,c:pk.slice()};bo=o}}return}
   var top=Math.min(H,lim(th));if(p+sm[k]>top+1e-6||p+sx[k]<Math.max(lo,tl)-1e-6||tl>top+1e-6)return;
   if(P.dp&&o+P.dp[k][Math.min(Math.floor(Math.max(top-p,0)/GRID)+1+n,P.B-1)]<bo-1e-6)return;
   var i=ord[k],l=L[i],j,q,s=S[i];
   for(j=0;j<l.length;j++){var c=l[j],p2=p+c.p,pen=0,ok=true;if(p2+sm[k+1]>H+1e-9)continue;
    for(q=0;q<k&&ok;q++){var d=pk[ord[q]];if(!d)continue;if(!U.pair(c,d)||!U.pair(d,c))ok=false;else pen+=U.pen[c.id*U.N+d.id]}
    if(!ok||c.virt&&rq[i]||c.e.some(function(e){return S[e]&&!S[e].own&&dec[e]&&(!pk[e]||pk[e].virt)}))continue;
    pk[i]=c;dec[i]=1;c.e.forEach(function(e){rq[e]++});
    rec(k+1,p2,o+c.o-pen,sh&&s.hi?Math.max(tl,c.p/s.hi):tl,sh&&s.lo?Math.min(th,c.p/s.lo):th);
    c.e.forEach(function(e){rq[e]--});dec[i]=0;pk[i]=null}
   if(!s.req&&(!rq[i]||s.own)){dec[i]=1;rec(k+1,p,o,tl,th);dec[i]=0}}
  rec(0,0,0,0,Infinity);return{b:best,cut:cut,n:nodes}}
 function cheapest(U,S,C,P,lo,end,need,sh){var a=lo,w=100,cut=false;while(a<end-1e-9){var b=Math.min(a+w,end),r=search(U,S,C,P,a+1e-6,b,need,1,sh);cut=cut||r.cut;if(r.b)return{b:r.b,cut:cut}; a=b;w*=1.5}return{b:null,cut:cut}}
 

 function barato(Q,S,C,end,sh){var P={ord:orden(S,C)},lo=0;C=limpia(Q.U,S,C);if(!C)return null;C.forEach(function(c,i){if(S[i].req)lo+=c.reduce(function(m,x){return Math.min(m,x.p)},Infinity)});return lo>end?null:cheapest(Q.U,S,C,P,Math.max(0,lo-.02),end,-Infinity,sh).b}
  
 function limpia(U,S,C){var n,k=S.map(function(s,j){return j}).filter(function(j){return S[j].req});C=C.slice();
  function va(c,l,real){return l.some(function(d){return!(real&&d.virt)&&U.pair(c,d)&&U.pair(d,c)})}
  do{n=0;for(var i=0;i<S.length;i++){var l=C[i].filter(function(c){return k.every(function(j){return j==i||va(c,C[j])})&&c.e.every(function(e){return!S[e]||S[e].own||va(c,C[e],1)})});if(l.length<C[i].length){n=1;C[i]=l;if(!l.length&&S[i].req)return null}}}while(n);return C}
  
 function apart(A,C,price){var need=A.map(function(s){return s.req}),out=[],low=C.map(function(c){return c.reduce(function(a,x){return Math.min(a,x.p)},Infinity)});
  function pick(i){var top=A[i].hi*price,f=C[i].filter(function(c){return c.val&&c.p<=top+1e-9});if(f.length)return f.sort(function(a,b){return b.v-a.v||a.p-b.p})[0];
   function full(c){return c.p+c.e.reduce(function(a,e){var j=A.findIndex(function(s){return s.i==e});return a+(j>=0&&!A[j].req?low[j]:0)},0)}
   return C[i].slice().sort(function(a,b){return full(a)-full(b)||b.v-a.v})[0]}
  for(var i=0;i<A.length;i++)if(A[i].req){if(!C[i].length)return null;out[i]=pick(i);out[i].e.forEach(function(e){var j=A.findIndex(function(s){return s.i==e});if(j>=0&&!A[j].req)need[j]=2})}
  for(i=0;i<A.length;i++)if(need[i]===2&&!out[i]){if(!C[i].length)return null;out[i]=pick(i)}
  return out.filter(Boolean)}
  
  
 function ses(U,fit,on,lvl,own){own=own||{};var tiene=Object.keys(own).length,core=U.S.filter(function(s){return!s.apart}),A=U.S.filter(function(s){return s.apart&&!own[s.k]}).map(function(s){return on[s.k]&&!s.req?Object.assign({},s,{req:1}):s}),mp={};core.forEach(function(s,j){mp[s.i]=j});
  function cl(s){return own[s.k]?[]:s.c.filter(function(c){return(!c.x||c.x==2&&tiene||lvl>=3&&on[s.k])&&fit(c,s)})}
   
  var S=core.map(function(s){return{k:s.k,own:own[s.k],req:!own[s.k]&&(s.req||!!on[s.k]),base:lvl==1&&on[s.k]?s.c.reduce(function(m,c){return c.x?m:Math.min(m,c.p)},Infinity):null,lo:lvl>=2||lvl>=1&&on[s.k]?0:s.lo,hi:lvl>=2||lvl>=1&&on[s.k]?0:s.hi}});
  if(!mp._ok){core.forEach(function(s){s.c.forEach(function(c){c.e0=c.e0||c.e;c.e=c.e0.map(function(e){return mp[e]}).filter(function(e){return e!=null})})})}
  var full=core.map(cl),AC=A.map(cl);
  if(full.some(function(c,i){return S[i].req&&!c.length})||A.some(function(s,i){return s.req&&!AC[i].length}))return null;
  var C=full.map(prune),end=full.reduce(function(a,c){return a+c.reduce(function(m,x){return Math.max(m,x.p)},0)},0);
  return{U:U,S:S,A:A,AC:AC,F:full,C:C,end:end,P:pack(S,C,end)}}
  
 function slice(Q,lo,hi){var l=Q.S.reduce(function(a,s,i){return s.base==null?a:a-Q.C[i].reduce(function(m,c){return Math.max(m,c.p-s.base)},0)},lo);return Q.S.map(function(s,i){return s.lo||s.hi?prune(Q.F[i].filter(function(c){return(!s.hi||c.p<=s.hi*hi+1e-9)&&(!s.lo||c.p>=s.lo*l-1e-9)})):Q.C[i]})}
 function done(Q,b,AC){if(!b)return null;var a=Q.A.length?apart(Q.A,AC||Q.AC,b.p):[];if(!a)return null;return{o:b.o,q:b.p,p:b.p+a.reduce(function(x,c){return x+c.p},0),c:b.c.filter(function(c){return c&&!c.virt}).concat(a)}}
  
 function partes(Q,names,key){return function(){if(Q.G)return Q.G;var i=-1,m=-1;names.forEach(function(k){var j=Q.S.findIndex(function(s){return s.k==k});if(j<0||Q.C[j].length<2)return;var v=Q.C[j].reduce(function(a,c){return Math.max(a,c.p)},0);if(v>m){m=v;i=j}});if(i<0)return Q.G=[];
  var g={};Q.F[i].forEach(function(c){var k=key(c);(g[k]=g[k]||[]).push(c)});return Q.G=Object.keys(g).map(function(k){var C=Q.C.slice();C[i]=prune(g[k]);return{C:C,P:pack(Q.S,C,Q.end)}})}}
  
 function modelos(Q,names,key){return partes(Q,names,key)().map(function(g){return done(Q,cheapest(Q.U,Q.S,g.C,g.P,0,Q.end,-Infinity,1).b)}).filter(Boolean)}
 function ladder(Q,gain){var out=[],last=null,lo=0,cut=false,mx=search(Q.U,Q.S,Q.C,Q.P,0,Q.end,-Infinity,0,1),top=mx.b&&!mx.cut?mx.b.o:null;
  while(lo<Q.end-1e-9&&out.length<40){var need=last==null?-Infinity:last*(1+gain/100)-1e-6;if(top!=null&&need>top+1e-9)break;
   var r=cheapest(Q.U,Q.S,Q.C,Q.P,lo,Q.end,need,1);cut=cut||r.cut;if(!r.b)break;
   var g=Math.max(25,Q.end/120),t=lo+g*Math.max(1,Math.ceil((r.b.p-lo-1e-9)/g));lo=t-g;t=Math.min(t,Q.end);var f=search(Q.U,Q.S,slice(Q,lo,t),Q.P,lo+1e-6,t,-Infinity,0,1);lo=t;
   if(!f.b||last!=null&&f.b.o<last*(1+gain/100)-1e-9)continue;last=f.b.o;var d=done(Q,f.b);if(d)out.push(d)}
  return{l:out,cut:cut}}
 

  
 function pierde(q,a,b,n){if(q.z&&q.z!="s")a=String(n||0);var s=a&&b&&q.s.filter(function(y){return y[2]==b&&+a<=y[0]})[0];return s?1-s[1]/100:1}
  
 function aporta(q,s){return[q.a,q.b,q.c,q.l].map(function(o){return o&&s in o?o[s]:""}).join(":")}
  
 function junta(L,j){var r=["","","",""],m;L.forEach(function(g){var y=g.e&&g.e[j];if(y)y.forEach(function(v,i){if(v)r[i]=v})});if(r[2]&&r[3])m=r[2].split("/").filter(function(y){return y.split("=")[0]==r[3]})[0];if(m)r[0]=m.split("=")[1];return r}
 

 function ensena(R,c,o,w){var X=R.mix,p=X.p,k=Math.max(Math.pow(c/X.s,-p)-Math.pow(X.ref[0],-p),1e-12);
  return function(h,r){var g=X.g.filter(function(y){return y[0]==h})[0];return Math.floor(Math.pow(k+Math.pow(g[3][r],-p),-1/p)*o*(R.g&&w&&w.length?1-vista({mix:X,g:g,r:r}).l(w)/100:1)+.5)}}
 








 function sube(L,R){var N=R.lin,r0=R.rp?R.r||0:0,up=R.g?[R.g[0]]:N.up,K=up.length-1,nr=R.mix.res.length,best=0,pb=N.rate,q,n;if(!L[0])return[];
  function top(k,r){return R.mix.g.filter(function(y){return y[0]==up[k]})[0][3][r]}
  function corre(p,cola){var k=0,r=r0,c=L[0],a=null,o=[],m,z,n;
   while(k<K&&Math.floor(top(k,r)+.5)<N.fps)k++;
   function gana(a,b,kk,rr){return b.en(up[kk],rr)/a.en(up[kk],rr)-1>=Math.max(.01,p/100*(b.q/a.q-1))-1e-12}
   function usa(){return k<K&&c.en(up[k],r)/top(k,r)>=N.use}
   function mejoran(){var n=c.en(up[k],r);return L.filter(function(x){return x.q>=c.q*1.04&&x.o>c.o&&gana(c,x,k,r)}).map(function(x){return{x:x,g:x.en(up[k],r)/n-1}})}
   function alza(){return!R.rp&&r<nr-1&&c.en(up[k],r)>=N.hi&&c.en(up[k],r+1)>=N.fps&&c.en(up[K],r+1)/top(K,r+1)<N.use&&(!a||gana(a,c,k,r+1))}    
   function pon(fijo){while(!fijo&&alza())r++;var g=up[k],l=o[o.length-1];o.push({d:c,fs:[r,g,c.en(g,r),a?a.en(g,r):null,l?(l.fs[1]!=g?1:0)+(l.fs[0]!=r?2:0):0]})}
   for(pon();;pon()){if(usa())k++;for(;;){m=mejoran();while(!m.length&&usa()){k++;m=mejoran()}if(m.length||!cola||p<=N.low)break;p-=N.step}if(!m.length)break;
    z=c.q;m=m.filter(function(y){return y.x.q<=m[0].x.q*1.02}).map(function(y){return{x:y.x,t:+(y.g/(y.x.q/z-1)).toFixed(9)}});a=c;c=m.sort(function(a,b){return b.t-a.t||a.x.q-b.x.q})[0].x}
   if(cola){n=Math.max.apply(null,L.map(function(x){return x.o}));z=L.filter(function(x){return x.o>=n-1e-6}).sort(function(x,y){return x.q-y.q})[0];    
    while(o.length>1&&o[o.length-1].d!==z&&o[o.length-1].d.q>z.q/1.04)o.pop();
    if(o[o.length-1].d!==z){a=o[o.length-1].d;c=z;pon(1)}}
   return o}
  for(q=N.rate;q>=N.low;q-=N.step){n=corre(q,0).length;if(n>best){best=n;pb=q}if(n>=N.min)break}
  return corre(pb,1)}
 function puntos(Q,R){if(Q.pt)return Q.pt;if(R.mix&&R.mix.own)return Q.pt=puntosG(Q,R);var out=[],K=R.k,lin=R.mix&&R.lin,x=lin?null:vista(R),xb=lin&&R.g?vista(R):x,fr=R.fr||[],nc=R.noc,ni=nc?Q.U.S.filter(function(s){return!s.apart}).findIndex(function(s){return s.c.some(function(c){return c.t==nc.t})}):-1,con=Q.S.map(function(s,i){return i==ni&&!s.own?Object.assign({},s,{req:1}):s}),G=Q.F.map(function(l,i){var g={};l.forEach(function(c){var k=c.virt?0:c.s in K?K[c.s]:1,b=xb&&xb.b(c.s);if(k&&x&&x.m.indexOf(c.t)>=0)k=x.f(k);if(k){k=k+"|"+(b||"")+"|"+fr.map(function(q){return aporta(q,c.s)}).join(";")+(nc?"|"+(!c.virt&&nc.k[c.s]||""):"");(g[k]=g[k]||[]).push(c)}});
   var gs=Object.keys(g).map(function(z){var b={},h=z.split("|"),k=h[0],w=h[1],o=g[z][0];g[z].forEach(function(c){var z=sig(c);if(!b[z]||c.p<b[z].p||c.p==b[z].p&&c.v>b[z].v)b[z]=c});return{k:+k,r:K[o.s],t:o.t,e:h[2]?h[2].split(";").map(function(y){return y.split(":")}):null,w:w?w.split(",").map(Number):null,n:+h[3]||0,c:Object.keys(b).map(function(z){return b[z]})}});
   if(i==ni&&!Q.S[i].req&&!Q.S[i].own)gs.push({k:1,no:1,c:[]});return gs});    
  G=G.map(function(g){return g.length?g:[{k:1,c:[]}]});var L=[];
  function dos(L,n){var ct=1,gs=1,v=1,m;fr.forEach(function(q,j){var y=junta(L,j),s=pierde(q,y[0],y[1],n);L.forEach(function(g){if(g.t==q.t)m=g});if(q.z=="p")gs*=s;else ct*=s});
   if(ct<1&&m)v=x?x.f(m.r*ct)/m.k:ct;return{v:v,gs:gs}}
  (function rec(i,C,v,w){if(i<G.length){G[i].forEach(function(g){L[i]=g;rec(i+1,C.concat([g.c]),v*g.k,g.w?w.concat([g.w]):w)});return}
    
   var y=dos(L),c=1,o=v,gs=y.gs;if(lin){L.forEach(function(g){if(R.mix.m.indexOf(g.t)>=0)c*=g.k});o=v/c;c*=y.v}v*=y.v*gs;
   if(w.length&&!lin)v*=1-x.l(w)/100;
   var S=ni>=0?con:Q.S;if(ni>=0&&L[ni].no){var n=L.reduce(function(a,g){return a||g.n||0},0);if(!n)return;v*=n;S=Q.S}
   var d=done(Q,barato(Q,S,C,Q.end));if(d){d.o=v;d.gs=gs;d.ev=(function(L){return function(n){var y=dos(L,n);return y.v*y.gs}})(L.slice());if(lin)d.en=ensena(R,c,o,w);d.C=C;d.S=S;out.push(d)}})(0,[],1,[]);
  return Q.pt=out.sort(function(a,b){return a.q-b.q||b.o-a.o})}
 

 function puntosG(Q,R){var cg=Q.U.S.filter(function(s){return!s.apart}).map(function(s){return s.c.some(function(c){return c.t==R.mix.t})}),X=R.mix,r=R.r||0,K=R.k,fr=R.fr||[],VV={},L=[],all=[],out=[],best=Infinity,own=0,GI=-1,G=Q.F.map(function(l,i){var g={};l.forEach(function(c){var k=c.virt?0:c.s in K?K[c.s]:1,q=!c.virt&&c.t==X.t;if(!k||q&&!(X.own[c.s]>=0))return;
    k=[k,q?X.own[c.s]:"",!c.virt&&!q&&X.b[c.s]||"",!c.virt&&X.m.indexOf(c.t)>=0?1:0,fr.map(function(q){return aporta(q,c.s)}).join(";"),!c.virt&&X.ig[c.s]||""].join("|");(g[k]=g[k]||[]).push(c)});
   var a=Object.keys(g).map(function(z){var b={},h=z.split("|"),m=Infinity;g[z].forEach(function(c){var y=sig(c);m=Math.min(m,c.p);if(!b[y]||c.p<b[y].p||c.p==b[y].p&&c.v>b[y].v)b[y]=c});
    return{k:+h[0],g:h[1]===""?-1:+h[1],w:h[2]?h[2].split(",").map(Number):null,m:+h[3],e:h[4]?h[4].split(";").map(function(y){return y.split(":")}):null,ig:h[5]?h[5].split(",").map(Number):null,lo:Q.S[i].req||h[1]!==""?m:0,c:Object.keys(b).map(function(y){return b[y]})}});
   if(cg[i]){GI=i;own=Q.S[i].own;if(!Q.S[i].req)a.push({k:1,g:-1,m:0,lo:0,c:[]})}    
   return a.length?a:[{k:1,g:-1,m:0,lo:0,c:[]}]});
  function ver(g,ig,r){var k=(g<0&&ig?ig.join():g)+"/"+r;return VV[k]||(VV[k]=vista({mix:X,g:g>=0?X.g[g]:ig?[0,0,0,ig,99,5,16]:null,r:r})||{f:function(k){return k}})}
  function vale(L,r,n){var g=-1,cut=1,gs=1,v=1,w0=9,w1=99,ig=null,uno=0,mm=0,x;L.forEach(function(y){if(y.g>=0)g=y.g;if(y.ig)ig=y.ig;if(y.e&&y.e.some(function(z,j){return z[0]&&!fr[j].z}))uno=1;if(y.w){w0=Math.min(w0,y.w[0]);w1=Math.min(w1,y.w[1])}});if(g<0&&!own){if(!ig)return null;if(uno)v=1-X.one/100; if(X.mem)fr.forEach(function(q,j){if(q.z=="s")mm=+junta(L,j)[0]});if(mm)v*=(X.mem.filter(function(y){return mm<=y[0]})[0]||[0,1])[1]}else ig=null;x=ver(g,ig,r);
   fr.forEach(function(q,j){var y=junta(L,j),s=pierde(q,y[0],y[1],n);if(q.z=="p")gs*=s;else cut*=s});
   L.forEach(function(y){v*=y.m?x.f(y.k*cut):y.k});if(w0<9&&g>=0)v*=1-x.l([[Math.min(w0,X.g[g][5]),Math.min(w1,X.g[g][6])]])/100;
   v=Math.round(v*1e4)/1e4;return{v:v,o:Math.round(v*gs*1e4)/1e4,gs:gs,g:g}}
  (function rec(i,lo){if(i<G.length){G[i].forEach(function(g){L[i]=g;rec(i+1,lo+g.lo)});return}var y=vale(L,r);if(y)all.push({v:y.o,gs:y.gs,lo:lo,g:y.g,c:L.slice()})})(0,0);
  all.sort(function(a,b){return b.v-a.v||a.lo-b.lo}).forEach(function(a){if(a.lo>=best-1e-6)return;var e=Math.min(Q.end,best),S=a.g>=0&&!Q.S[GI].req?Q.S.map(function(s,i){return i==GI?Object.assign({},s,{req:1}):s}):Q.S,C=a.c.map(function(y){return y.c}),d=done(Q,barato(Q,S,C,e));
   if(!d||d.q>=best-1e-6)return;d.o=a.v;d.gs=a.gs;d.ev=function(n){var y=vale(a.c,r,n);return y.v*y.gs};d.C=C;d.S=S;d.fps=function(i){return vale(a.c,i).v/X.s};best=d.q;if(out.length&&out[out.length-1].o==d.o)out.pop();out.push(d)});
  return out.sort(function(a,b){return a.q-b.q||b.o-a.o})}
 


 function bw(g,l){return({3:.985,4:1.969,5:3.938}[g]||3.938)*l}
 function vista(R){var X=R.mix,g=R.g,r=R.r||0;if(!X||!g&&!r)return null;var p=X.p,G=g?g[3][r]:X.ref[r],c=X.loss,w0=g&&bw(g[5],g[6]);
  function pc(w){if(w>=w0-.01)return 0;if(g[6]<=4)return Math.min(c.max,c.x4*(w0/w-1));function f(x){return Math.pow(15.75/x,c.e)}
   return Math.min(c.max,c.a*Math.min(1,g[3][0]/c.top)*(f(w)-f(w0))*(r>1?c.hd:1)+(g[4]<=8&&r>0?c.v8*(15.75/w-15.75/w0):0))}
  return{m:X.m,f:function(k){var q=Math.pow(k/X.s,-p)-Math.pow(X.ref[0],-p);return Math.round(X.s*Math.pow(Math.max(q,1e-12)+Math.pow(G,-p),-1/p)*1e4)/1e4},
   b:function(s){var b=g&&X.b[s];return b?[Math.min(b[0],g[5]),Math.min(b[1],g[6])].join():""},
   l:function(w){return pc(bw(Math.min.apply(null,w.map(function(y){return y[0]})),Math.min.apply(null,w.map(function(y){return y[1]}))))}}}
  
  
 function valen(L){var ok=[];L.forEach(function(x,i){if(ok.every(function(c){return(x.o-c.x.o)/(x.q-c.x.q)>=c.t[i]*.25-1e-12})){var t=[],m=0,j;for(j=L.length-1;j>i;j--){m=Math.max(m,(L[j].o-x.o)/(L[j].q-x.q));t[j]=m}ok.push({x:x,t:t})}});return ok.map(function(c){return c.x})}
 function opciones(L,R,gain){var tp=-Infinity;L=L.filter(function(x){return x.o>tp&&(tp=x.o,true)});L=valen(L);if(!L.length)return[];    
  var up=1+Math.max(gain,1)/100,mg=1.01,g=+R.dif,best,e,i=1;    
   
  function ritmo(c,x){return x.o/c.o-1>=.25*(x.q/c.q-1)-1e-12}
  function serie(g){var c=L[0],o=[c];for(;;){var m=L.filter(function(x){return x.q>=c.q*(1+g/100)-1e-9&&x.o>=c.o*up&&ritmo(c,x)});if(!m.length)return o;m=rinde(c,m,m);var h=Math.max(c.q*(1+2*g/100),m[0].q*(1+g/200)),z=c;
   c=m.filter(function(x){return x.q<=h}).sort(function(a,b){return(b.o-z.o)/(b.q-z.q)-(a.o-z.o)/(a.q-z.q)||a.q-b.q})[0];o.push(c)}}
   
  function rinde(c,l,y){function k(x){return(x.o-c.o)/(x.q-c.q)}var t=y.reduce(function(a,x){return Math.max(a,k(x))},0)*.5;return l.filter(function(x){return k(x)>=t-1e-12})}
  best=serie(g);while(best.length<R.min&&g>1){g=Math.max(1,g-.5);e=serie(g);if(e.length>best.length)best=e}
  while(i<best.length){var a=best[i-1],z=best[i],t=null,tk=0;if(z.q/a.q>=1+R.fill/100)rinde(a,L.filter(function(x){return x.q>a.q}),[z]).forEach(function(x){if(x.q>=a.q*1.04&&x.q*1.04<=z.q&&x.o>=a.o*mg&&x.o*mg<=z.o&&ritmo(a,x)&&ritmo(x,z)){var k=+Math.max(x.q/a.q,z.q/x.q).toFixed(9);if(!t||k<tk||k==tk&&x.o>t.o){t=x;tk=k}}});
   if(t)best.splice(i,0,t);else i++}
   
  for(;;){var u=best[best.length-1],m=L.filter(function(x){return x.q>=u.q*1.04&&x.o>=u.o*mg&&ritmo(u,x)});if(!m.length)break;best.push(m.sort(function(a,b){return(b.o-u.o)/(b.q-u.q)-(a.o-u.o)/(a.q-u.q)||a.q-b.q})[0])}
  return best}
 

 function gana(R,d){return R.up.filter(function(s){return s["if"].some(function(g){return g.every(function(c){return c[0]=="fps"?d.fps&&Math.round(d.fps(c[1]))>=c[2]:c[0]=="score"?d.o/(d.gs||1)>=c[1]:d.c.reduce(function(a,p){return a+(c[1][p.s]||0)},0)>=c[2]})})})}
 function equipa(Q,R,d,cap){if(!R.up||!d.C)return d;cap=cap||Infinity;var on=gana(R,d),C=d.C.slice(),AC=Q.AC.slice(),cur=d,ks=[];on.forEach(function(s){if(ks.indexOf(s.k)<0)ks.push(s.k)});
   
  Q.S.forEach(function(s,i){if(ks.indexOf(s.k)>=0)paso(s.k,C,i,Q.F[i])});Q.A.forEach(function(s,i){if(ks.indexOf(s.k)>=0)paso(s.k,AC,i,Q.AC[i],1)});
  function paso(k,X,i,l,ap){on.filter(function(s){return s.k==k}).reverse().some(function(s){var ok=l.filter(function(c){return!c.virt&&s.ok.indexOf(c.s)>=0}),was=X[i],n;if(!ok.length)return false;
    X[i]=ap?ok:prune(ok);if(cur.c.some(function(c){return ok.indexOf(c)>=0}))return true;
    if(ap){n=apart(Q.A,AC,cur.q);n=n&&{q:cur.q,p:cur.q+n.reduce(function(x,c){return x+c.p},0),c:cur.c.filter(function(c){return Q.A.every(function(s){return s.i!=c.i})}).concat(n)}}
    else n=done(Q,barato(Q,d.S,C,Q.end),AC);
    if(n&&n.p<=cap+.01){cur=n;return true}X[i]=was;return false})}
  return enfria(Q,R,d,cur,C,AC,cap)}
  
 function mejor(Q,R,d,cur,C,AC,cap){var E=R.en,i=E?Q.F.findIndex(function(l){return l.some(function(c){return E[c.s]})}):-1,r=1,q=cur.q,fin=cur,o=d.o;
  if(i>=0&&!Q.S[i].own&&d!==Q.pt[0]){var S=d.S.map(function(s,j){return j==i?Object.assign({},s,{req:1}):s}),b=d.ev(0),now=d.ev(cur.c.reduce(function(a,c){return E[c.s]||a},0)),by={};o=d.o*now/b;
   Q.F[i].forEach(function(c){var n=!c.virt&&E[c.s];if(n)(by[n]=by[n]||[]).push(c)});
   Object.keys(by).map(Number).sort(function(a,b){return a-b}).forEach(function(k){var up=d.ev(k)/now,X,n;if(up<=r+1e-9)return;X=C.slice();X[i]=prune(by[k]);
    n=done(Q,barato(Q,S,X,Math.min(Q.end,q*up/r)),AC);if(n&&n.p<=cap+.01&&q*up/n.q>r+1e-9){r=q*up/n.q;o=d.o*now*up/b;fin=n}})}
  return{f:fin,o:o}}
 function enfria(Q,R,d,cur,C,AC,cap){var x=mejor(Q,R,d,cur,C,AC,cap);if(x.f===d)return d;x.f.o=x.o;x.f.fps=d.fps;return x.f}
  
 function frios(Q,R,L,cap){return L.map(function(d){if(!cap&&d.$f)return d.$f;var x=mejor(Q,R,d,d,d.C,Q.AC,cap||Infinity),y={q:x.f.q,p:x.f.p,o:x.o,src:d,en:d.en};if(!cap)d.$f=y;return y}).sort(function(a,b){return a.q-b.q||b.o-a.o})}
  
 function orden2(l){var o=[];l.slice().sort(function(a,b){return a.p-b.p||b.o-a.o}).forEach(function(d){if(!o.length||d.o>o[o.length-1].o)o.push(d)});return o}
 

 function escala(Q,R,gain,b,max){var lin=R.lin&&R.mix&&!R.mix.own,L=puntos(Q,R);if(b)L=L.filter(function(d){return d.p<=b+.01});if(R.en)L=frios(Q,R,L,b);var fin=R.up||R.en;function eq(d,c){d=d.src||d;return R.up?equipa(Q,R,d,c):R.en?enfria(Q,R,d,d,d.C,Q.AC,c||Infinity):d}
  var top=b&&!lin?L.reduce(function(a,d){return!a||d.o>a.o?d:a},null):null,y;if(b&&fin)L=L.filter(function(d){return eq(d).p<=b+.01});
  if(lin){var s=sube(L,R).map(function(x){return Object.assign({},eq(x.d,b),{fs:x.fs})});if(b){s=s.slice(-max);if(s[0])s[0].fs=s[0].fs.slice(0,3).concat([null,0])}return b?s:fin?orden2(s):s}        
  if(!b)return fin?orden2(opciones(L,R,gain).map(function(d){return eq(d)})):opciones(L,R,gain);
  y=opciones(L,R,gain).slice(-max);if(top&&y.indexOf(top)<0&&(!R.up||!y.length||top.o>=1.5*y[y.length-1].o)){y=y.slice(1-max);y.push(top)}
  return fin?y.map(function(d){return eq(d,b)}).sort(function(a,b){return a.p-b.p}):y}
 function low(Q){return done(Q,barato(Q,Q.S,Q.C,Q.end,1))}
  
 function budget(Q,B,names,key,max){var h=B;if(Q.A.length){for(;h>0;h-=5){var a=apart(Q.A,Q.AC,h);if(!a)return[];if(h+a.reduce(function(x,c){return x+c.p},0)<=B+1e-9)break}if(h<=0)return[]}
  var ix=names.map(function(k){return Q.S.findIndex(function(s){return s.k==k})}).filter(function(i){return i>=0}).slice(0,2),
   gs=ix.map(function(i){var g={};Q.C[i].forEach(function(c){var k=key(c);(g[k]=g[k]||[]).push(c)});return Object.keys(g).map(function(k){return g[k]})}),r=[];
  

  var e=Math.min(h,Q.end),tr=[],os=[];
  (gs[0]||[]).forEach(function(a){(gs[1]||[null]).forEach(function(b){var C=Q.C.slice(),p;C[ix[0]]=a;if(b)C[ix[1]]=b;p=pack(Q.S,C,e);tr.push({C:C,P:p,m:p.dp[0][Math.min(Math.floor(e/GRID)+1+Q.S.length,p.B-1)]})})});
  tr.sort(function(a,b){return b.m-a.m});
  for(var i=0;i<tr.length;i++){if(tr[i].m==-Infinity||os.length>=max*8&&tr[i].m<os[max*8-1])break;
   var d=done(Q,search(Q.U,Q.S,tr[i].C,tr[i].P,0,e,-Infinity,0,1).b);if(d&&d.p<=B+1e-9){r.push(d);os.push(d.o);os.sort(function(a,b){return b-a})}}
   
  function val(d,i){var c=d.c.filter(function(c){return c.i==i})[0];return c?c.v:0}
  var vs=Q.S.map(function(s,i){return i}).filter(function(i){return Q.C[i].some(function(c){return c.w})}).map(function(i){return Q.C[i][0].i});
  Q.todas=r;r=r.filter(function(d){return!r.some(function(e){return e!=d&&e.p<=d.p&&e.o>=d.o&&vs.every(function(i){return val(e,i)>=val(d,i)})&&(e.p<d.p||e.o>d.o)})});
  r.sort(function(a,b){return b.o-a.o});var bst=r[0];if(!bst)return[];
  return r.filter(function(d){return d.p>=B*.8||d==bst}).slice(0,max)}
 

 function llena(Q,l,mas,B,names,key,min,ya){var U=Q.U,sl={},el=l.slice(),nm={},cand=[],se={};if(!l.length)return l;
  Q.S.forEach(function(s,i){sl[Q.C[i].length?Q.C[i][0].i:-1]=Q.F[i].filter(function(c){return!c.virt})});Q.A.forEach(function(s,i){sl[s.i]=Q.AC[i]});U.S.forEach(function(s){if(names.indexOf(s.k)>=0)nm[s.i]=1});
  function id(d){return d.c.map(function(c){return c.id}).sort().join()}
  function at(d,i){for(var j=0;j<d.c.length;j++)if(d.c[j].i==i)return d.c[j];return null}
  function val(d){return d.c.reduce(function(a,c){return a+c.o},0)}
  function dist(a,b){return U.S.reduce(function(t,s){var x=at(a,s.i),y=at(b,s.i);if(x===y)return t;return t+(nm[s.i]?(x&&y&&key(x)==key(y)?.35:1):x&&y&&x.w*s.c.length?(s.apart&&x.p<150?.12:.3):.12)},0)}
  function add(d){var k=id(d);if(se[k]||B&&d.p>B+1e-9)return;se[k]=1;d.V=val(d);cand.push(d)}
  function vary(d){d.c.forEach(function(c,j){(sl[c.i]||[]).forEach(function(n){if(n===c||n.p>c.p&&n.v<c.v*.97)return;var p=d.p-c.p+n.p;if(B?p>B+1e-9||p<d.p*.85:Math.abs(p-d.p)>d.p*.08)return;
    if((n.e||[]).join()!=(c.e||[]).join()||!d.c.every(function(z){return z===c||U.pair(n,z)&&U.pair(z,n)}))return;var a=d.c.slice();a[j]=n;add({p:p,o:d.o,c:a})})})}
  (ya||[]).forEach(function(d){se[id(d)]=1});l.forEach(function(d){se[id(d)]=1;d.V=val(d)});mas.forEach(add);l.forEach(vary);
  while(el.length<min){var top=null,ts=-1;cand.forEach(function(d){if(d.no)return;var m=9,ref=0;el.forEach(function(e){m=Math.min(m,dist(d,e));if(e.p<=d.p*1.02)ref=Math.max(ref,e.V)});
    if(m<.3){d.no=1;return}var q=ref?Math.min(1.1,d.V/ref):1;if(q<.8)return;var s=q+Math.min(m,1)*.35;if(s>ts){ts=s;top=d}});
   if(!top)break;top.no=1;el.push(top);vary(top)}
  return el}
 


 function nota(M,by,own){function mine(k){return!own||!own[k]}var ks=Object.keys(M.w).filter(mine),W=0,md=0,mn=Infinity,kc=M.col.filter(mine),col=kc.map(function(k){return by[k]}).filter(Boolean),wh=0,fs=[],rep=0,J=M.jue,ed=0,j,fl,k;
  ks.forEach(function(k){var q=M.n[by[k]]||0;W+=M.w[k];md+=q*M.w[k];mn=Math.min(mn,q)});md/=W||1;
  col.forEach(function(s){if(M.b.indexOf(s)>=0)wh++;var f=M.f[s];if(f){if(fs.indexOf(f)>=0)rep=1;fs.push(f)}});for(k in by)if(M.e.indexOf(by[k])>=0)ed=1;
  fl=M.flo[0]*Math.max(0,md-mn-M.flo[1]);j=(wh==kc.length?J[0]:wh?J[1]:0)+(rep?J[2]:0)+(ed?J[3]:0);
  return[+(md-fl+j).toFixed(4),+fl.toFixed(1),+j.toFixed(1),kc.length&&wh==kc.length?1:0]}
  
 function todos(Q,R,M){var S=Q.S,xb=R.g?vista(R):null,fr=R.fr||[],K=R.k,own={},out=[],n=S.length;S.forEach(function(s){if(s.own)own[s.k]=1});
  function fps(c){var f=null;return function(h,r){if(!f){var m=1,o=1,w=[],L=[];c.forEach(function(x){var k=x.s in K?K[x.s]:1,b=xb&&xb.b(x.s);if(R.mix.m.indexOf(x.t)>=0)m*=k;else o*=k;if(b)w.push(b.split(",").map(Number));L.push({e:fr.map(function(q){return aporta(q,x.s).split(":")})})});
    fr.forEach(function(q,j){if(q.z=="p")return;var y=junta(L,j);m*=pierde(q,y[0],y[1])});f=ensena(R,m,o,w)}return f(h,r)}}
  (function rec(i,l,p){if(i==n){if(l.some(function(c){return c&&c.e.some(function(e){return S[e]&&!S[e].own&&!l[e]})}))return;var c=l.filter(Boolean),by={};c.forEach(function(x){by[Q.U.S[x.i].k]=x.s});p=+p.toFixed(2);out.push({p:p,q:p,e:nota(M,by,own),c:c,en:fps(c)});return}
   Q.F[i].forEach(function(c){if(c.virt||c.s in K&&!K[c.s])return;for(var j=0;j<i;j++)if(l[j]&&!(Q.U.pair(c,l[j])&&Q.U.pair(l[j],c)))return;rec(i+1,l.concat([c]),p+c.p)});
   if(!S[i].req)rec(i+1,l.concat([null]),p)})(0,[],0);
  out.forEach(function(d){d.o=d.e[0]});return out}
  
 function prefiere(Q,R,M,b){var E=M.esc,nr=R.mix.res.length,r=R.rp?R.r||0:Math.min(E[3],nr-1),g=R.g?R.g[0]:R.lin.up[R.lin.up.length-1],L=(Q.$t=Q.$t||todos(Q,R,M)).filter(function(d){return!b||d.p<=b+.01}),l,fr=[],t=-Infinity,o,a,w,z;
  l=L.filter(function(d){return Object.keys(M.ent).every(function(k){var i=Q.S.findIndex(function(s){return s.k==k});return i<0||Q.S[i].own||d.c.some(function(c){return Q.U.S[c.i].k==k&&M.ent[k].indexOf(c.s)>=0})})});if(l.length)L=l;
  L.slice().sort(function(x,y){return x.p-y.p||y.o-x.o}).forEach(function(x){if(x.o>t){t=x.o;fr.push(x)}});if(!fr.length)return[];
  function F(x){return x.en(g,r)}function v(x){return+((x.o-a.o)/(x.p-a.p)).toFixed(9)}
  o=[fr[0]];for(;;){a=o[o.length-1];l=fr.filter(function(x){return x.p>=a.p*(1+E[0]/100)&&x.o>=a.o+E[2]&&F(x)>=F(a)});if(!l.length)break;w=Math.max(a.p*(1+E[1]/100),l[0].p*1.02);
   o.push(l.filter(function(x){return x.p<=w}).sort(function(x,y){return v(y)-v(x)||x.p-y.p})[0])}
  a=o[o.length-1];z=fr.filter(function(x){return F(x)>=F(a)}).pop();if(z.p>a.p){if(z.p<a.p*1.06&&o.length>1)o.pop();o.push(z)}
  return tramos(o,R)}
  
 function tramos(o,R){var N=R.lin,up=R.g?[R.g[0]]:N.up,K=up.length-1,nr=R.mix.res.length,k=0,r=R.rp?R.r||0:0,w=null;function top(k){return R.mix.g.filter(function(y){return y[0]==up[k]})[0][3]}
  while(k<K&&Math.floor(top(k)[r]+.5)<N.fps)k++;
  return o.map(function(d,i){var a=i?o[i-1]:null,f;while(a&&k<K&&a.en(up[k],r)/top(k)[r]>=N.use)k++;
   while(!R.rp&&r<nr-1&&d.en(up[k],r)>=N.hi&&d.en(up[k],r+1)>=N.fps&&d.en(up[K],r+1)/top(K)[r+1]<N.use)r++;
   f=[r,up[k],d.en(up[k],r),a?a.en(up[k],r):null,w?(w[1]!=up[k]?1:0)+(w[0]!=r?2:0):0];w=f;return{p:d.p,q:d.q,o:d.o,e:d.e,c:d.c,fs:f}})}
 return{nota:nota,prefiere:prefiere,puntos:puntos,ensena:ensena,sube:sube,escala:escala,vista:vista,opciones:opciones,lim:LIM,llena:llena,modelos:modelos,prep:prep,ses:ses,ladder:ladder,low:low,budget:budget,apart:apart}})();
var D=null,UC={},QC={},LIMF=70000;    
var MINIMO=8,PLUS=1.3;    
function V(s,f){return(D.spec[s]||{})[f]}
function num(v){var n=parseFloat(String(v).replace(/,/g,""));return/TB/.test(v)?n*1000:n}
function grp(k){return D.list.filter(function(o){return o.k==k})[0]}
function use(o,k){return o.uses.filter(function(u){return u.k==k})[0]}
function U(o,u){var k=o.k+u.k;return UC[k]||(UC[k]=MOTOR.prep(u,D.deps,o.items,D.price))}
 
function gr(x,s){return x.g==1?String(V(s,x.f)||"").split(" ")[0]:x.g?V(s,x.g):null}



function vias(u,h){var fix={},mul=[],w=[];h.forEach(function(l){var m={},x={},n=0,all=false;l.forEach(function(s){m[s]=1});
  u.slots.forEach(function(s){var a=s.c.filter(function(c){return m[c[0]]&&D.price[c[0]]>0}).map(function(c){return c[0]});if(!a.length)return;if(s.req&&a.length==s.c.filter(function(c){return D.price[c[0]]>0}).length)all=true;x[s.k]=a;n++});
  if(all&&n==1||!n)return;w.push(x)});
 function y(a,b){return a.filter(function(s){return b.indexOf(s)>=0})}
 w.forEach(function(x){var k=Object.keys(x);if(k.length>1)return;k=k[0];if(!fix[k]){fix[k]=x[k];return}var z=y(fix[k],x[k]);fix[k]=z.length?z:fix[k].concat(x[k])});
 w.forEach(function(x){var k=Object.keys(x),ok=false;if(k.length<2)return;k.forEach(function(s){var z=fix[s]&&y(fix[s],x[s]);if(!ok&&z&&z.length){fix[s]=z;ok=true}});if(!ok)mul.push(x)});
 var r=[fix];mul.forEach(function(x){var n=[];r.forEach(function(f){Object.keys(x).forEach(function(s){var g={},j,z;for(j in f)g[j]=f[j];z=f[s]?y(f[s],x[s]):x[s];if(z.length){g[s]=z;n.push(g)}})});r=n.length?n.slice(0,36):r});
 return r}
 
function cumple(c,s){var v=V(s,c.f);if(c["in"])return v!=null&&c["in"].indexOf(v)>=0;if(c.nin)return v==null||c.nin.indexOf(v)<0;
 var n=v==null?NaN:parseFloat(String(v).replace(/,/g,""));return!isNaN(n)&&(c.ge==null||n>=c.ge)&&(c.le==null||n<=c.le)}


function ses(o,u,f,pr){return sess(o,u,f,pr)[0]||null}
 
function sess(o,u,f,pr){var key=o.k+u.k+(pr?1:0)+JSON.stringify(f);if(key in QC)return QC[key];
 var h=f.$q,r=(h?vias(u,h):[null]).map(function(v){return ses1(o,u,f,pr,v)}).filter(Boolean).sort(function(a,b){return a.low.p-b.low.p});return QC[key]=r}
function ses1(o,u,f,pr,via){var on={},duro={},pref=[],plus=null,own={},ya=0,pt=u.pt;
  
 if(pt&&pt.mix&&!u.slots.some(function(s){return s.t.indexOf(pt.mix.t)>=0})){var pg=null,pr0=Math.max(0,pt.mix.res.indexOf(String(f.res||"")));
  D.flt.forEach(function(x){if(x.own&&x.own.t==pt.mix.t&&f[x.k])pg=pt.mix.g.filter(function(y){return y[0]==[].concat(f[x.k])[0]})[0]||pg});
  if(pg||pr0||f.res)pt=Object.assign({},pt,{g:pg,r:pr0,rp:f.res&&pt.mix.res.indexOf(String(f.res))>=0?1:0})}
 else if(pt&&pt.mix&&pt.mix.own)pt=Object.assign({},pt,{r:Math.max(0,pt.mix.res.indexOf(String(f.res||"")))});
  
 if(pr)u.slots.forEach(function(s){if(s.hi&&!s.apart&&o.name.indexOf(s.k)>=0)on[s.k]=1});
 Object.keys(f).forEach(function(k){var v=f[k],fr=k=="res"&&pt&&pt.mix&&pt.mix.own,x=D.flt.filter(function(x){return x.k==k})[0],q=!x&&(o.q||[]).filter(function(q){return q.k==k})[0];
  if(q){if(q.uses&&q.uses.indexOf(u.k)<0)return;q.opts.filter(function(p){return p.k==v}).forEach(function(p){p.c.forEach(function(c){ if(!fr||c.t.indexOf(pt.mix.t)<0&&u.slots.some(function(s){return s.t.some(function(t){return c.t.indexOf(t)>=0})}))pref.push(c)})});return}
  var a=[].concat(v);if(x&&a[0]=="!"){own[x.s]=ya=1;return}    
  if(pt&&pt.g&&x&&x.own&&x.own.t==pt.mix.t&&(u.fa||[]).indexOf(x.own.t)>=0){own[x.s]=ya=1;return}
  if(!x||!u.slots.some(function(s){return s.k==x.s}))return;
  pon(x.s,function(s){var y=V(s,x.f);return x.ge?y!=null&&num(y)>=num(v):a.some(function(z){return z.charAt(0)=="*"?gr(x,s)==z.slice(1):z==y})})});
 function pon(k,fn){var b=duro[k];on[k]=1;duro[k]=b?function(s){return b(s)&&fn(s)}:fn}
 if(via){plus={};f.$q.forEach(function(l){l.forEach(function(s){plus[s]=PLUS})});Object.keys(via).forEach(function(k){pon(k,function(s){return via[k].indexOf(s)>=0})})}
 var W=via?UQ(o,u,f.$q,plus):U(o,u),val={};
  
 W.S.forEach(function(s){var su=s.c.filter(function(c){return c.virt}),l=s.c.filter(function(c){return!c.virt&&(!duro[s.k]||duro[s.k](c.s))}),en=l.filter(function(c){return!c.x||c.x==2&&ya});if(en.length)l=en;
  pref.forEach(function(p){var y=l.filter(function(c){return p.t.indexOf(c.t)<0||cumple(p,c.s)});if(y.length&&y.length<l.length){l=y;if(p.m=="f")on[s.k]=1}});val[s.k]={};(on[s.k]?l:l.concat(su)).forEach(function(c){val[s.k][c.s]=1})});
 var any=Object.keys(on).length||pref.length||ya,Q=null,d=null;
 for(var n=ya?2:any?1:0;n<4&&!d;n++){Q=MOTOR.ses(W,function(c,s){return val[s.k][c.s]},on,n,own);d=Q&&MOTOR.low(Q)}
 return d?{Q:Q,low:d,any:any,pt:pt}:null}
 
var UL={};function UQ(o,u,h,plus){var k=o.k+u.k+JSON.stringify(h);if(UL.k!=k)UL={k:k,u:MOTOR.prep(u,D.deps,o.items,D.price,plus)};return UL.u}
function desde(o,u,f){MOTOR.lim=LIMF;var r=ses(o,u,f);return r?r.low.p:0}
function ids(d){return d.c.map(function(c){return c.s}).sort().join()}
 
function esc1(r,o){if(r.esc)return r.esc;if(r.pt)return r.esc=MOTOR.escala(r.Q,r.pt,o.gain);var kit=1+(r.any?Math.min(5,o.kit):o.kit)/100,last=0,y=MOTOR.ladder(r.Q,o.gain),l=y.l;
  
 if(y.cut&&r.any){MOTOR.modelos(r.Q,o.name,kyo(r)).forEach(function(d){if(!l.some(function(e){return e.p<=d.p+.01&&e.o>=d.o||Math.abs(e.p-d.p)<d.p*.03}))l.push(d)});l.sort(function(a,b){return a.p-b.p})}
 r.todo=l;if(!l.length||r.any&&l[0].p>r.low.p+.5)l.unshift(r.low);
 return r.esc=l.filter(function(d){if(last&&d.p<last*kit)return false;last=d.p;return true})}
function kyo(r){return function(c){var x=D.flt.filter(function(x){return x.s==r.Q.U.S[c.i].k})[0];return x&&V(c.s,x.f)||c.s}}
 
function pref(x,u,b){var y=MOTOR.prefiere(x.Q,x.pt,u.pf,b);if(b&&y.length>MINIMO){y=y.slice(-MINIMO);y[0].fs=y[0].fs.slice(0,3).concat([null,0])}return y}
function calc(o,u,b,f,base,pf){pf=pf&&u.pf&&u.pt&&u.pt.lin;MOTOR.lim=LIMF;var rs=sess(o,u,f,b>0),r=rs[0],l=[],mas=[],se={};if(!r)return{l:[],no:1};
 function pri(a,b){return a.p-b.p}
 function uno(d){var i=ids(d);return se[i]?0:se[i]=1}
 if(b&&r.low.p>b+.5)return{l:(pf?pref(ses(o,u,f)||r,u,0):esc1(ses(o,u,f)||r,o)).filter(function(d){return d.p>b}).slice(0,4),low:r.low.p};
  
 rs=rs.filter(function(x){return!b||x.low.p<=b+.5});if(rs.length>2)rs=[r].concat(rs.slice(1).sort(function(a,b){return peso(b)-peso(a)}).slice(0,1));if(rs.length>1)MOTOR.lim=LIMF/4;
 function peso(x){return x.low.c.reduce(function(a,c){return a+(f.$q.some(function(h){return h.indexOf(c.s)>=0})?c.o:0)},0)}
 rs.forEach(function(x){var y,all;
  if(pf){all=[];y=pref(x,u,b)}
  else if(base&&!x.any){y=base.map(function(a){return arma(x,a)}).filter(Boolean);all=[]}
  else if(b&&x.pt){all=[];y=MOTOR.escala(x.Q,x.pt,o.gain,b,MINIMO);if(!y.length)y=[x.low]}    
  else if(b){y=MOTOR.budget(x.Q,b,o.name,kyo(x),12);all=x.Q.todas||[];if(!y.length)y=[x.low]}
  else{y=esc1(x,o);all=x.todo||[]}
  x.l=y.filter(uno);x.m=all});
  
 if(rs.length==1)l=rs[0].l.slice(0,b?MINIMO:40);else for(var i=0;i<12&&l.length<MINIMO+4;i++)rs.forEach(function(x){if(x.l[i])l.push(x.l[i])});
 if(l.length>MINIMO&&(b||rs.length>1))l=l.slice(0,b?MINIMO:12);
 for(i=0;i<rs.length&&l.length<MINIMO&&!u.pt;i++){var x=rs[i],pr=l.filter(function(d){return x.l.indexOf(d)>=0});if(!pr.length)continue;
  l=l.filter(function(d){return pr.indexOf(d)<0}).concat(MOTOR.llena(x.Q,pr,x.m.concat(x.l),b,o.name,kyo(x),pr.length+Math.ceil((MINIMO-l.length)/(rs.length-i)),l))}
 return{l:l.sort(pri)}}
 
function arma(x,a){var c=[];a.forEach(function(s){x.Q.U.S.some(function(z){var y=z.c.filter(function(y){return y.s==s})[0];if(y)c.push(y);return y})});return c.length==a.length?{p:c.reduce(function(t,y){return t+y.p},0),o:c.reduce(function(t,y){return t+y.o},0),c:c}:null}
 
function salidas(o,u,b,f,low){var a=[];Object.keys(f).forEach(function(k){var g={},j,p;for(j in f)if(j!=k)g[j]=f[j];p=desde(o,u,g);if(p&&(!b||p<=b||p<low*.95))a.push(["x",k,p])    
 });
 if(b){o.uses.forEach(function(w){if(w===u)return;var p=desde(o,w,f);if(p&&p<=b)a.push(["u",w.k,p])});
  D.list.forEach(function(z){var w=z!==o&&z.name.join()==o.name.join()&&use(z,u.k),p=w&&desde(z,w,f);if(p&&p<=b)a.push(["g",z.k,p])})}return a}
var LAST={};
function pide(m){
 if(m.t=="init"){D=m;UC={};QC={};return}
 var o=grp(m.g),u=o&&use(o,m.u);LAST[m.t]=m.id;if(!u){postMessage({id:m.id,t:m.t,l:[],no:1,a:[]});return}
 if(m.t=="calc"){var r=calc(o,u,m.b,m.f,m.a,m.pf);postMessage({id:m.id,t:"calc",l:r.l.map(function(d){var by={};if(u.pf&&!d.e)d.c.forEach(function(c){by[u.slots[c.i].k]=c.s});return{p:d.p,c:d.c.map(function(c){return c.s}),fs:d.fs,e:u.pf?d.e||MOTOR.nota(u.pf,by):undefined}}),low:r.low||0,no:r.no||0,a:[]});
   
  if(r.no||r.low)setTimeout(function(){if(LAST.calc==m.id)postMessage({id:m.id,t:"alt",a:salidas(o,u,m.b,m.f,r.low)})},0);return}
  
 var i=0;(function g(){if(LAST.opts!=m.id||i>=m.o.length)return;var f={},j,k=m.o[i++];for(j in m.f)if(j!=m.k)f[j]=m.f[j];f[m.k]=m.m?[k]:k;
  postMessage({id:m.id,t:"opts",k:k,p:desde(o,u,f)});setTimeout(g,0)})()}
if(typeof self!="undefined"&&typeof window=="undefined")self.onmessage=function(e){try{pide(e.data)}catch(x){postMessage({id:e.data.id,t:e.data.t,err:String(x)})}};
