// Bedienung: Knöpfe, Sprechblasen, Anzeigen
'use strict';
function reg(id,x,y,w,h,fn,p=6,hold){ // Tippfläche in Bildschirm-Koordinaten (berücksichtigt aktuelle Transformation)
  const m=c.getTransform(),k=1/G.PX;G.btns.push({id,x:(m.e+x*m.a)*k,y:(m.f+y*m.d)*k,w:w*m.a*k,h:h*m.d*k,fn,p,hold})}
const COL={blue:['#4bb8ff','#2a86d1'],green:['#5fd66f','#35a24a'],red:['#ff6b6b','#cf3f4f'],yel:['#ffd23f','#e09a1a'],pur:['#a97bf0','#7a4ccc'],org:['#ff9d3c','#d9701a'],gray:['#b8c2d6','#8793ad'],white:['#ffffff','#cfd8e6']};
function btn(id,x,y,w,h,o){ // x,y = Mitte
  const [a,b]=COL[o.off?'gray':o.col||'blue'],pr=G.pressed&&G.pressed.id===id?clamp(1-(G.t-G.pressed.t)/.16,0,1):0,pu=o.pulse?1+.045*sin(G.t*5):1;
  at(x,y,pu,pu,0,()=>{
    const r=o.r||Math.min(w,h)*.34;rr(-w/2,-h/2+5,w,h,r,b,3.5);
    at(0,pr*5,1,1,0,()=>{rr(-w/2,-h/2-1,w,h-2,r,a,3.5);if(o.r&&o.r>50)arc(0,0,w/2-13,3.7,5.7,7,'rgba(255,255,255,.4)');else rr(-w/2+10,-h/2+5,w-20,Math.min(12,h*.18),6,'rgba(255,255,255,.35)',0);
      const s=o.is||Math.min(w,h)/78;
      if(o.label){if(o.icon){put(iconSpr(o.icon),-w/2+h*.52,0,s);text(o.label,h*.3,1,o.size||26,'#fff','center',6)}else text(o.label,0,1,o.size||26,'#fff','center',6)}
      else if(o.icon)put(iconSpr(o.icon),0,0,s);
      if(o.draw)o.draw()})});
  if(!o.dead)reg(id,x-w/2,y-h/2,w,h,o.fn||(()=>{}),o.pad??6,o.hold);
}
function pill(x,y,icon,val,o={}){ // Anzeige mit Symbol
  const s=String(val),w=o.w||58+s.length*17;rr(x,y-21,w,42,21,'rgba(16,36,70,.62)',3,'rgba(255,255,255,.55)');put(iconSpr(icon),x+22,y,.72);text(s,x+45,y+1,26,o.col||'#fff','left');return w}
function panel(x,y,w,h){rr(x,y+7,w,h,30,'rgba(10,20,45,.35)',0);rr(x,y,w,h,30,'#c98644',4);rr(x+9,y+9,w-18,h-18,23,'#fff4dc',3,'#8a5a3b')}
function veil(a=.6){G.btns=[];G.modal=true;c.fillStyle=`rgba(12,24,54,${a})`;c.fillRect(-9999,-9999,29999,29999)}
function box(fn){at(G.ox,G.oy,1,1,0,fn)} // zentrierter 1024x680-Bereich
function finger(x,y){const b=Math.abs(sin(G.t*4))*10;at(x+6,y+14+b,1.15,1.15,-.15,ICON.hand)}
function arrow(x,y,rot=0,s=1){const b=Math.abs(sin(G.t*4.5))*12;at(x,y-(rot?0:b),s,s,rot,()=>{if(rot)c.translate(0,b-12);path('M-15 -46 L15 -46 L15 -14 L32 -14 L0 20 L-32 -14 L-15 -14Z','#ffd23f',5)})}
function who(id,t,talk){(NPC[id]||NPC.o)(t,{talk,s:0})}
const FACE={h:[0,-88,1.12],o:[0,-108,.95],p:[22,-112,.95],f:[12,-140,.98],k:[0,-78,.98],w:[0,-72,.85],klappi:[0,-52,.72],puffi:[0,-70,1.05],robbe:[6,-62,1.05],hopp:[8,-84,1],lampi:[0,-78,.72]};
function face(id,x,y,r,talk,bg='#8fdcff'){ // Porträt im Kreis
  c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=bg;c.fill();c.clip();const f=FACE[id]||FACE.o,k=r/62;c.translate(x-f[0]*f[2]*k,y-f[1]*f[2]*k);c.scale(f[2]*k,f[2]*k);who(id,G.t,talk);c.restore();
  arc(x,y,r,0,TAU,8);arc(x,y,r,0,TAU,4,'#fff')}

// ---------- Gespräche ----------
const Dialog={
  on:false,q:[],i:0,cb:null,a:0,hint:null,hq:[],
  say(ids,cb){if(!Array.isArray(ids))ids=[ids];this.hint=null;this.hq=[];this.q=ids;this.i=0;this.cb=cb;this.on=true;this.t0=G.t;Snd.say(ids[0])},
  next(){this.i++;if(this.i>=this.q.length){this.on=false;Snd.shut();const f=this.cb;this.cb=null;if(f)f()}else{this.t0=G.t;Snd.say(this.q[this.i])}},
  tip(id,o={}){ // kurzer Hinweis ohne Pause; o.once: nur ein Mal im ganzen Spiel
    if(o.once&&G.save){if(G.save.seen[id])return false;G.save.seen[id]=1}
    if(this.hint&&this.hint.id===id||this.hq.some(q=>q===id))return false;
    if(this.hint||this.on){if(this.hq.length<2)this.hq.push(id);return true}
    this.show(id);return true},
  show(id){this.hint={id,t0:G.t,end:G.t+Snd.dur(id)+1.4};Snd.say(id)},
  quick(id){if(this.on||this.hint||G.t<Snd.talkEnd)return;Snd.say(id)}, // nur Stimme
  clear(){this.hint=null;this.hq=[];Snd.shut()},
  upd(dt){this.a=clamp(this.a+(this.on?dt*5:-dt*7),0,1);if(!this.on){if(this.hint&&G.t>this.hint.end)this.hint=null;if(!this.hint&&this.hq.length)this.show(this.hq.shift())}},
  down(x,y){if(!this.on)return false;
    if(x>G.W-150&&y>G.H-206&&y<G.H-130){Snd.sfx('tap');Snd.say(this.q[this.i]);this.t0=G.t;return true}
    if(G.t-this.t0>.35){Snd.sfx('tap');this.next()}return true},
  draw(){
    if(this.a>0&&(this.on||this.last)){
      const id=this.on?this.q[this.i]:this.last;this.last=id;const[w,s]=LINES[id],y=G.H-190+(1-ease(this.a))*230,tk=this.on?Snd.level():0;
      c.fillStyle=`rgba(12,24,54,${.34*this.a})`;c.fillRect(0,0,G.W,G.H);
      const L=w==='n'?60:210,W=G.W-L-40;
      rr(L-(w==='n'?20:70),y+4,W+(w==='n'?20:70),158,34,'rgba(10,20,45,.35)',0);rr(L-(w==='n'?20:70),y-4,W+(w==='n'?20:70),158,34,'#fffaf0',4.5);
      if(w!=='n'){face(w,116,y+58,88,tk);const nm=NAME[w];if(nm){const nw=nm.length*13+34;rr(116-nw/2,y+124,nw,34,17,'#ff9d3c',3.5);text(nm,116,y+142,21,'#fff','center',5)}}
      const size=31,tx=L+(w==='n'?10:18),ls=wrap(s,W-150,size),lh=39;ls.forEach((l,i)=>text(l,tx,y+75+(i-(ls.length-1)/2)*lh,size,'#24365c','left'));
      at(G.W-88,y+30,.9,.9,0,()=>{rr(-27,-25,54,50,18,'#4bb8ff',3.5);at(-2,0,.72,.72,0,ICON.spk)});
      if(this.on&&G.t>Snd.talkEnd){const k=1+.1*sin(G.t*6);at(G.W-88,y+106,k,k,0,()=>{el(0,0,31,31,'#5fd66f',4);at(1,0,1,1,0,ICON.right)})}
      else at(G.W-88,y+106,1,1,0,()=>{el(0,0,31,31,'#c9e8cd',4,0,'#8fb99a');at(1,0,1,1,0,ICON.right)});
      if(!this.on&&this.a<=0)this.last=null;
    }
    const h=this.hint;if(h&&!this.on){const a=ease((G.t-h.t0)*4)*ease((h.end-G.t)*4),[w,s]=LINES[h.id],size=24;const ls=wrap(s,430,size),W=Math.max(...ls.map(l=>c.measureText(l).width))+136,H=Math.max(78,ls.length*31+30),x=G.W/2-W/2,y=74-(1-a)*140;
      rr(x+20,y+5,W,H,26,'rgba(10,20,45,.3)',0);rr(x+20,y,W,H,26,'#fffaf0',4);face(w==='n'?'o':w,x+34,y+H/2,46,Snd.level());ls.forEach((l,i)=>text(l,x+92,y+H/2+(i-(ls.length-1)/2)*31+1,size,'#24365c','left'))}
  }
};
// ---------- Aufgaben ----------
const Task={
  list(){const d=DAYS[G.save.ch];return d&&!G.save.done?d.t:[]},
  key:(t,i)=>t.k+(t.id||'')+i,
  need:t=>t.n||1,
  have(t,i){return Math.min(this.need(t),G.save.prog[this.key(t,i)]||0)},
  done(t,i){return this.have(t,i)>=this.need(t)},
  all(){return this.list().every((t,i)=>this.done(t,i))},
  add(k,id,n=1){let hit=false;this.list().forEach((t,i)=>{if(t.k===k&&(!t.id||t.id===id)&&!this.done(t,i)){G.save.prog[this.key(t,i)]=this.have(t,i)+n;hit=true;if(this.done(t,i)){Snd.sfx('good');this.flash={i,t:G.t}}}});return hit},
  icon(t){return t.k==='col'?ingSpr(t.id):t.k==='cook'?dishSpr(t.id):t.k==='pearl'?iconSpr('pearl'):t.k==='chest'?iconSpr('chest'):t.k==='cas'?iconSpr('dice'):t.k==='serve'?spr('gface',110,110,()=>at(0,62,.72,.72,0,()=>guest('katze',1,{happy:1}))):t.id?gearSpr(t.id):iconSpr('shop')},
  draw(x,y){ // kleine Merkzettel oben links
    this.list().forEach((t,i)=>{const d=this.done(t,i),X=x+i*88,p=this.flash&&this.flash.i===i?Math.max(0,1-(G.t-this.flash.t)):0,k=1+.25*sin(p*Math.PI);
      at(X+38,y+38,k,k,0,()=>{rr(-38,-35,76,76,16,d?'#bff0c4':'#fff4dc',3.5);put(this.icon(t),0,this.need(t)>1?-6:0,t.k==='cook'?.42:t.k==='col'?.72:t.k==='serve'?.55:.68);
        if(d)at(20,20,.62,.62,0,()=>{el(0,0,22,22,'#4fc963',4);ICON.ok()});else if(this.need(t)>1)text(this.have(t,i)+'/'+this.need(t),0,28,20,'#24365c','center',5,'#fff4dc')})})}
};
const gearSpr=id=>spr('gear_'+id,96,96,()=>{
  if(id==='lamp'){path('M4 -34 L44 -22 L44 22 L4 34Z','rgba(255,240,130,.75)',0);rr(-34,-11,30,22,6,'#3a7bd5');path('M-6 -14 L10 -20 L10 20 L-6 14Z','#ffc928');rr(-26,8,10,20,4,'#2a5a9e',3)}
  else{const f=SUIT[id];path('M-14 -34 L14 -34 L34 -22 L28 -4 L18 -8 L18 34 L3 34 L0 12 L-3 34 L-18 34 L-18 -8 L-28 -4 L-34 -22Z',f);path('M0 -34 L0 10 M-18 4 L18 4',null,3.5,'rgba(255,255,255,.7)');if(id==='warm')at(0,-12,.9,.9,0,()=>path('M0 -10 L0 10 M-9 -5 L9 5 M-9 5 L9 -5',null,3.5,'#fff'));else path('M0 -24 C10 -14 8 -4 0 -2 C-8 -4 -10 -14 0 -24Z','#ffe14d',3)}});
function burstScreen(){const p=G.confetti||(G.confetti=new Parts());for(let i=0;i<70;i++)p.add({x:rnd(G.W),y:rnd(-120,-10),vx:rnd(-50,50),vy:rnd(120,300),g:60,life:rnd(1.6,3),r:rnd(6,11),k:'conf',col:pick(CONF),vr:rnd(-5,5)})}
