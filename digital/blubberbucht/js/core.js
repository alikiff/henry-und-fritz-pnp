// Kern: Leinwand, Eingabe, Zeichenhilfen, Zufall, Teilchen
'use strict';
const INK='#1d2b45';
const cv=document.getElementById('c');
let c=cv.getContext('2d',{alpha:false});
const mainCtx=c;
const G={W:1024,H:680,S:1,PX:1,t:0,dt:0,scene:null,next:null,fade:0,fadeDir:0,q:1,save:null,slot:0,ptr:{x:0,y:0,down:false},press:0,headless:false};
const TAU=Math.PI*2, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, hyp=Math.hypot, sin=Math.sin, cos=Math.cos;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), irnd=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function seeded(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t), backOut=t=>{t=clamp(t,0,1);const s=1.7;t-=1;return t*t*((s+1)*t+s)+1};

if(!CanvasRenderingContext2D.prototype.roundRect){const f=function(x,y,w,h,r){r=Math.min(r,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};CanvasRenderingContext2D.prototype.roundRect=f} // für ältere iPads
// ---------- Größe ----------
function resize(){
  const w=Math.max(320,innerWidth),h=Math.max(240,innerHeight);
  const s=Math.min(w/1024,h/680);
  let dpr=Math.min(devicePixelRatio||1,2)*G.q;
  const px=w*h*dpr*dpr, max=3.4e6; if(px>max)dpr*=Math.sqrt(max/px);
  cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+'px';cv.style.height=h+'px';
  G.S=s;G.PX=s*dpr;G.W=w/s;G.H=h/s;
  G.ox=(G.W-1024)/2;G.oy=(G.H-680)/2;
  SPR.clear();
  if(G.scene&&G.scene.resize)G.scene.resize();
}
// ---------- Bildspeicher ----------
const SPR=new Map();
function spr(key,w,h,fn,k=1){ // zeichnet fn einmal in ein Zwischenbild, Ursprung in der Mitte
  let s=SPR.get(key);
  if(!s){
    if(SPR.size>520){let n=0;for(const q of SPR.keys()){SPR.delete(q);if(++n>120)break}}
    const e=document.createElement('canvas'),r=Math.min(G.PX*k,3);
    e.width=Math.max(1,Math.ceil(w*r));e.height=Math.max(1,Math.ceil(h*r));
    const old=c;c=e.getContext('2d');c.scale(r,r);c.translate(w/2,h/2);c.lineJoin=c.lineCap='round';
    try{fn()}finally{c=old}
    s={e,w,h};SPR.set(key,s);
  }
  return s;
}
function put(s,x,y,sc=1,rot=0,fx=1,a=1){
  if(a<=0)return;
  c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(sc*fx,sc);if(a<1)c.globalAlpha*=a;
  c.drawImage(s.e,-s.w/2,-s.h/2,s.w,s.h);c.restore();
}
function at(x,y,sx,sy,rot,fn){c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(sx,sy);fn();c.restore()}
// ---------- Formen ----------
const PC=new Map();
const P=d=>{let p=PC.get(d);if(!p){p=new Path2D(d);PC.set(d,p)}return p};
function ink(lw=3.5,col=INK){c.lineWidth=lw;c.strokeStyle=col}
function path(d,f,lw=3.5,st=INK){const p=P(d);if(f){c.fillStyle=f;c.fill(p)}if(lw){ink(lw,st);c.stroke(p)}}
function el(x,y,rx,ry,f,lw=3.5,rot=0,st=INK){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);if(f){c.fillStyle=f;c.fill()}if(lw){ink(lw,st);c.stroke()}}
function rr(x,y,w,h,r,f,lw=3.5,st=INK){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(lw){ink(lw,st);c.stroke()}}
function line(pts,lw,st,close){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(close)c.closePath();ink(lw,st);c.stroke()}
function poly(pts,f,lw=3.5,st=INK){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(lw){ink(lw,st);c.stroke()}}
function arc(x,y,r,a,b,lw,st=INK){c.beginPath();c.arc(x,y,r,a,b);ink(lw,st);c.stroke()}
function lg(x0,y0,x1,y1,...st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
function rg(x,y,r,...st){const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
function text(s,x,y,size=26,col='#fff',al='center',out=0,ocol=INK){
  c.font='600 '+size+'px Fredoka, "Arial Rounded MT Bold", sans-serif';c.textAlign=al;c.textBaseline='middle';
  if(out){c.lineWidth=out;c.strokeStyle=ocol;c.lineJoin='round';c.strokeText(s,x,y)}
  c.fillStyle=col;c.fillText(s,x,y);
}
function wrap(s,maxw,size){c.font='600 '+size+'px Fredoka, "Arial Rounded MT Bold", sans-serif';const L=[];let l='';for(const w of s.split(' ')){const n=l?l+' '+w:w;if(c.measureText(n).width>maxw&&l){L.push(l);l=w}else l=n}if(l)L.push(l);return L}
function star(x,y,r,f,lw=3,rot=0){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+rot,q=i%2?r*.48:r;c.lineTo(x+cos(a)*q,y+sin(a)*q)}c.closePath();c.fillStyle=f;c.fill();if(lw){ink(lw);c.stroke()}}
function heart(x,y,s,f,lw=3){at(x,y,s,s,0,()=>path('M0 9 C-14 -1 -9 -11 -4 -10 C-1 -10 0 -7 0 -6 C0 -7 1 -10 4 -10 C9 -11 14 -1 0 9Z',f,lw/s))}
// ---------- Teilchen (im Koordinatensystem der Szene) ----------
class Parts{
  constructor(){this.a=[]}
  add(o){if(this.a.length<220)this.a.push(Object.assign({x:0,y:0,vx:0,vy:0,g:0,life:1,age:0,r:5,k:'dot',col:'#fff',rot:0,vr:0},o))}
  burst(x,y,n,k,col,sp=160,o={}){for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.3,1)*sp;this.add({x,y,vx:cos(a)*v,vy:sin(a)*v,k,col:Array.isArray(col)?pick(col):col,life:rnd(.5,1),r:rnd(4,9),vr:rnd(-6,6),...o})}}
  upd(dt){for(const p of this.a){p.age+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;if(p.drag){p.vx*=1-p.drag*dt;p.vy*=1-p.drag*dt}}this.a=this.a.filter(p=>p.age<p.life)}
  draw(){for(const p of this.a){const q=p.age/p.life,al=q>.6?1-(q-.6)/.4:1;c.globalAlpha=al;
    if(p.k==='dot')el(p.x,p.y,p.r,p.r,p.col,0);
    else if(p.k==='star')star(p.x,p.y,p.r*1.6,p.col,2,p.rot);
    else if(p.k==='heart')heart(p.x,p.y,p.r/7,p.col,2.5);
    else if(p.k==='bub'){put(bubSpr(),p.x,p.y,p.r/20)}
    else if(p.k==='conf')at(p.x,p.y,1,cos(p.rot*2),p.rot,()=>{c.fillStyle=p.col;c.fillRect(-p.r,-p.r*.5,p.r*2,p.r)});
    else if(p.k==='img')put(p.img,p.x,p.y,(p.sc||1)*(p.grow?1+q*p.grow:1),p.rot);
    else if(p.k==='txt')text(p.s,p.x,p.y,p.r,p.col,'center',6);
    c.globalAlpha=1}}
}
const bubSpr=()=>spr('bub',48,48,()=>{c.fillStyle=rg(-3,-3,21,'rgba(255,255,255,.05)','rgba(190,240,255,.18)','rgba(210,248,255,.6)');c.beginPath();c.arc(0,0,20,0,TAU);c.fill();ink(2,'rgba(255,255,255,.85)');c.stroke();arc(0,0,14,3.5,4.6,3.5,'#fff')});
const CONF=['#ff5d6c','#ffc928','#4fd18b','#4bb8ff','#c77dff','#ff9d3c'];
// ---------- Szenenwechsel ----------
function go(scene,quick){if(G.next)return;G.next=scene;G.fadeDir=1;if(quick||G.headless)G.fade=1;G.btns=[];G.fast=!!quick}
let last=0;
const later=(sec,fn)=>{(G.later||(G.later=[])).push({t:G.t+sec,fn,sc:G.scene})}; // nach Spielzeit, nur wenn die Szene noch läuft
function step(dt){
  G.dt=dt;G.t+=dt;
  if(G.later&&G.later.length){const L=G.later.filter(q=>q.t<=G.t);if(L.length){G.later=G.later.filter(q=>q.t>G.t);for(const q of L)if(q.sc===G.scene)q.fn()}}
  if(G.save)G.save.sec=(G.save.sec||0)+dt;G.sess=(G.sess||0)+dt;
  if(G.fadeDir){G.fade+=G.fadeDir*dt*3.2;
    if(G.fadeDir>0&&G.fade>=1){G.fade=1;const o=G.scene;if(o&&o.leave)o.leave();G.scene=G.next;G.next=null;G.btns=[];G.fadeDir=-1;if(G.scene.enter)G.scene.enter()}
    else if(G.fadeDir<0&&G.fade<=0){G.fade=0;G.fadeDir=0}}
  Dialog.upd(dt);if(G.confetti){G.confetti.upd(dt);if(!G.confetti.a.length)G.confetti=null}
  if(G.scene&&!(G.scene.pausedByDialog&&Dialog.on))G.scene.upd(dt);
}
function render(){
  c=mainCtx;c.setTransform(G.PX,0,0,G.PX,0,0);c.lineJoin=c.lineCap='round';c.globalAlpha=1;
  G.btns=[];G.modal=false;
  if(G.scene)G.scene.draw();
  if(G.confetti){G.confetti.draw()}
  Dialog.draw();
  if(G.fade>0){ // Blasen-Blende
    const f=ease(G.fade);c.fillStyle='#123a63';
    if(f>=1)c.fillRect(0,0,G.W,G.H);
    else{const R=hyp(G.W,G.H)/2*(1-f);c.beginPath();c.rect(0,0,G.W,G.H);c.arc(G.W/2,G.H/2,R,0,TAU,true);c.fill('evenodd');ink(10,'#7fdcff');c.beginPath();c.arc(G.W/2,G.H/2,R,0,TAU);c.stroke()}
  }
}
const Perf={n:0,sum:0,prev:0,off:false}; // passt die Bildschärfe an, wenn das Gerät nicht mitkommt
function perf(dt){
  if(Perf.off||document.hidden||dt>.2)return;Perf.n++;if(Perf.n<=30)return;Perf.sum+=dt;if(Perf.n<150)return;
  const a=Perf.sum/120;Perf.n=0;Perf.sum=0;
  if(Perf.prev){if(a>Perf.prev*.9){G.q=Math.min(1,G.q+.2);Perf.off=true;resize();return}Perf.prev=0} // Schärfe war nicht das Problem
  if(a>.024&&G.q>.5){Perf.prev=a;G.q-=.2;resize()}
}
function loop(ts){
  requestAnimationFrame(loop);
  if(G.manual)return;
  let dt=(ts-last)/1000;last=ts;if(dt<=0)return;
  perf(dt);
  if(dt>.06)dt=.06;
  step(dt);render();
}
// ---------- Eingabe ----------
function toV(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/G.S,y:(e.clientY-r.top)/G.S}}
let mainId=null;
function onDown(id,x,y){
  Snd.unlock();
  if(G.fadeDir>0)return;
  if(Dialog.down(x,y))return;
  // Knöpfe zuerst (oberster zuletzt gezeichnet)
  for(let i=G.btns.length-1;i>=0;i--){const b=G.btns[i];if(x>=b.x-b.p&&x<=b.x+b.w+b.p&&y>=b.y-b.p&&y<=b.y+b.h+b.p){if(b.hold){G.holdBtn={id,b};b.fn(true)}else{G.pressed={id:b.id,t:G.t};Snd.sfx('tap');b.fn()}return}}
  if(G.modal)return;
  mainId=id;G.ptr={x,y,down:true};
  if(G.scene&&G.scene.down)G.scene.down(x,y);
}
function onMove(id,x,y){if(id===mainId){G.ptr.x=x;G.ptr.y=y;if(G.scene&&G.scene.move)G.scene.move(x,y)}}
function onUp(id,x,y){
  if(G.holdBtn&&G.holdBtn.id===id){G.holdBtn.b.fn(false);G.holdBtn=null}
  if(id===mainId){mainId=null;G.ptr.down=false;if(G.scene&&G.scene.up)G.scene.up(x,y)}
}
cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=toV(e);onDown(e.pointerId,p.x,p.y)});
cv.addEventListener('pointermove',e=>{const p=toV(e);onMove(e.pointerId,p.x,p.y)});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{Snd.unlock();const p=toV(e);onUp(e.pointerId,p.x,p.y)});
for(const n of['touchstart','touchmove','touchend','gesturestart','dblclick','contextmenu'])document.addEventListener(n,e=>{if(e.target===cv)e.preventDefault()},{passive:false});
addEventListener('resize',()=>resize());
document.addEventListener('visibilitychange',()=>{Snd.hidden(document.hidden);if(document.hidden)Save.flush()});
