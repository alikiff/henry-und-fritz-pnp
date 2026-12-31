// Zeichnungen: Figuren, Futterfische, Zutaten, Gerichte
'use strict';
function limb(pts,w,col,lw=3.5){ // Arm/Bein als dicke Linie mit Umriss
  const d=()=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);if(pts.length===3)c.quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]);else for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1])};
  c.lineCap='round';d();ink(w+lw*2);c.stroke();d();ink(w,col);c.stroke();
}
function eye(x,y,r,o={}){
  if(o.bl){arc(x,y-r*.2,r*.8,.25,Math.PI-.25,3.2);return}
  if(o.happy){arc(x,y+r*.35,r*.8,Math.PI+.25,TAU-.25,3.4);return}
  el(x,y,r,r*1.12,'#fff',3);
  const px=x+(o.lx??.25)*r*.45,py=y+(o.ly??0)*r*.45;
  el(px,py,r*.62,r*.7,'#1b2136',0);el(px-r*.2,py-r*.28,r*.24,r*.24,'#fff',0);el(px+r*.2,py+r*.25,r*.11,r*.11,'#fff',0);
}
const blink=(t,s=0)=>((t+s*1.7)%4.1)<.13;
function smile(x,y,r,open=0,col='#b23a48'){
  if(open>.08){c.beginPath();c.arc(x,y,r,0,Math.PI);c.closePath();c.fillStyle='#7a1f33';c.fill();c.save();c.clip();el(x,y+r*.95,r*.7,r*.45,'#ff8a94',0);c.restore();c.beginPath();c.arc(x,y,r,0,Math.PI);c.closePath();ink(3);c.stroke()}
  else arc(x,y-r*.35,r,.35,Math.PI-.35,3.2);
}
const blush=(x,y,r=7,a=.45)=>el(x,y,r,r*.62,`rgba(255,110,120,${a})`,0);

// ---------- Hüte (Ursprung: Oberkante Kopf) ----------
const HATS={
  party(){path('M-17 2 L0 -44 L17 2Z','#ff5d8f');path('M-12 -10 L10 -18 M-7 -24 L5 -29',null,4,'#ffe14d');el(0,-46,7,7,'#ffe14d');el(0,2,19,5,'#fff')},
  pirat(){path('M-36 2 C-30 -14 -18 -34 0 -34 C18 -34 30 -14 36 2 C18 -8 -18 -8 -36 2Z','#2c3550');path('M-34 1 C-16 -8 16 -8 34 1',null,4,'#ffc928');el(0,-19,8,7,'#fff',2.5);el(-3,-20,2,2,INK,0);el(3,-20,2,2,INK,0)},
  krone(){path('M-24 2 L-28 -26 L-13 -13 L0 -34 L13 -13 L28 -26 L24 2Z','#ffc928');el(0,-10,4,5,'#ff5d6c',2);el(-14,-6,3,3,'#4bb8ff',2);el(14,-6,3,3,'#4fd18b',2)},
  koch(){path('M-18 2 L-20 -14 C-38 -18 -32 -42 -14 -38 C-8 -50 10 -50 14 -38 C32 -42 38 -18 20 -14 L18 2Z','#fff');path('M-8 -6 L-9 -16 M8 -6 L9 -16',null,3,'#c9d3e6')},
  zauber(){path('M-20 0 L6 -60 L20 0Z','#6a4bd8');star(-2,-16,6,'#ffe14d',0);star(6,-34,5,'#ffe14d',0);el(0,1,34,7,'#6a4bd8')},
  cowboy(){path('M-19 0 C-22 -34 -10 -34 0 -28 C10 -34 22 -34 19 0Z','#b9753a');path('M-19 -4 L19 -4',null,6,'#ff5d6c');path('M-42 -6 C-30 8 30 8 42 -6 C34 14 -34 14 -42 -6Z','#c98644')},
  blume(){path('M-26 2 C-12 -8 12 -8 26 2',null,8,'#3faa5b');[[-24,-1,'#ff7eb6'],[-9,-8,'#ffe14d'],[8,-8,'#8ed1ff'],[24,-1,'#ff9d3c']].forEach(([x,y,f])=>{for(let i=0;i<5;i++)el(x+cos(i*TAU/5)*6,y+sin(i*TAU/5)*6,5,5,f,1.6);el(x,y,4,4,'#fff6c2',1.6)})},
  hai(){path('M-28 6 C-28 -26 28 -26 28 6 C16 -2 -16 -2 -28 6Z','#6f8fb0');path('M-6 -18 L4 -46 L14 -16Z','#6f8fb0');path('M-22 4 L-16 11 L-10 2 L-4 9 L2 1 L8 9 L14 2 L20 10 L25 4',null,3.5,'#fff');el(-18,-6,4,4,'#fff',2);el(18,-6,4,4,'#fff',2)},
  propeller(){path('M-24 2 C-24 -24 24 -24 24 2Z','#ff5d6c');path('M0 -18 C-10 -14 -12 0 -10 2 L10 2 C12 0 10 -14 0 -18Z','#ffe14d',2.5);path('M0 -18 L0 -30',null,4);const s=cos(G.t*9);el(-13*s,-31,13*Math.abs(s)+2,4.5,'#4bb8ff',2.5);el(13*s,-31,13*Math.abs(s)+2,4.5,'#4fd18b',2.5)}
};
const HATNAMES=Object.keys(HATS);
const FUR='#9a6238',FURD='#7f4c29',BEL='#f6ddb6';
const TANK=['#ff9d3c','#ff5d6c','#4fd18b','#4bb8ff','#c77dff','#ffc928'],FINC=['#4bb8ff','#4fd18b','#ff9d3c','#ff5d8f','#c77dff'];
const SUIT={warm:'#e8505b',lamp:'#3a7bd5',fire:'#ff7b2e'};

function otterHead(t,o={}){ // Ursprung Kopfmitte, Blick nach rechts vorn
  el(-20,-22,9,9,FURD);el(16,-25,9,9,FURD);el(-20,-22,4,4,'#d99a77',0);el(16,-25,4,4,'#d99a77',0);
  el(0,0,31,28,FUR);
  el(9,11,18,13,BEL,0);el(-1,9,11,11,BEL,0);el(19,9,11,11,BEL,0);
  if(o.mask){rr(-18,-19,46,25,11,'#ffc928');rr(-13,-15,36,17,7,'#d5f4ff',2.5);
    eye(-3,-6,6.6,{bl:blink(t),...o});eye(14,-6,6.6,{bl:blink(t),...o});path('M-8 -13 L-12 -7',null,2.5,'#fff')}
  else{eye(-6,-6,7.5,{bl:blink(t),...o});eye(16,-6,7.5,{bl:blink(t),...o})}
  el(9,5,6.5,4.6,'#2b2030',0);el(7,3.5,2,1.2,'#a99',0);
  smile(9,11,8,o.talk||0);
  path('M24 9 L38 6 M24 13 L37 15 M-8 11 L-19 9 M-8 14 L-18 17',null,1.8,'#5b3a24');
  blush(-16,8,6);blush(28,3,4);
  if(o.hat&&HATS[o.hat])at(-1,-24,1,1,-.08,HATS[o.hat]);
}
function flitzSwim(t,o={}){ // Schwimmend, Blick nach rechts
  const k=sin(t*(o.fast?13:7)),k2=sin(t*(o.fast?13:7)+Math.PI),s=o.suit?SUIT[o.suit]:null;
  limb([[-38,2],[-62,-4+k*6],[-92,-6-k*11]],15,FUR);
  const fin=(y,a)=>{limb([[-32,10],[-58,y]],11,s||FUR);at(-62,y,1,1,a,()=>path('M4 -7 L-30 -15 C-38 -6 -38 6 -30 14 L4 7Z',FINC[(o.fin||1)-1]))};
  fin(14+k2*8,k2*.3);
  at(-14,-27,1,1,.04,()=>{rr(-27,-12,52,23,11,TANK[(o.air||1)-1]);rr(-20,-8,30,6,3,'rgba(255,255,255,.45)',0);rr(24,-6,9,11,3,'#cfd8e6',3)});
  el(0,2,46,24,s||FUR);
  if(s)path('M-20 -18 C-14 0 -14 10 -20 22 M14 -20 C20 -4 20 10 14 24',null,4,'rgba(255,255,255,.55)');
  else{c.save();c.beginPath();c.ellipse(0,2,44,22,0,0,TAU);c.clip();el(8,18,42,15,BEL,0);c.restore()}
  fin(12+k*9,k*.3);
  path('M-26 -17 C-18 -4 -16 6 -22 19',null,5,'#34425f');
  at(54,-10,.98,.98,-.05,()=>otterHead(t,{mask:1,...o}));
  path('M14 -30 C30 -44 60 -30 62 8',null,0);
  const ar=o.shoot?-.4:.5+k*.35;
  at(22,10,1,1,ar,()=>{limb([[0,0],[26,4]],11,s||FUR);if(o.gun){at(30,2,1,1,0,()=>{limb([[0,0],[18,0]],6,['#ffd35c','#8be28b','#ff9d3c','#ff7eb6','#c77dff'][(o.gun||1)-1]);const f=['#ffd35c','#8be28b','#ff9d3c','#ff7eb6','#c77dff'][(o.gun||1)-1];el(29,0,12,12,'rgba(200,245,255,.5)',9);arc(29,0,12,0,TAU,4.5,f)})}});
}
function flitzStand(t,o={}){ // stehend, Ursprung Füße
  const w=o.walk?sin(t*10):0,br=o.walk?Math.abs(w)*3:sin(t*2.4)*1.4;
  limb([[-14,-24],[-36,-14],[-54,-20-w*6]],13,FUR);
  limb([[-9,-24],[-9-w*13,-6]],13,FUR);limb([[9,-24],[9+w*13,-6]],13,FUR);
  el(-6-w*13,-4,13,6.5,FURD);el(12+w*13,-4,13,6.5,FURD);
  at(0,-br,1,1,0,()=>{
    limb([[-20,-62],[-32+w*10,-42]],10,FUR);
    path('M-24 -36 C-26 -70 -16 -80 0 -80 C16 -80 26 -70 24 -36 C22 -14 -22 -14 -24 -36Z',FUR);
    path('M-13 -36 C-15 -62 -8 -70 3 -70 C14 -70 18 -60 17 -36 C15 -20 -11 -20 -13 -36Z',BEL,0);
    if(o.up)limb([[20,-62],[38,-84-sin(t*9)*5]],10,FUR);else limb([[20,-62],[32-w*10,-42]],10,FUR);
    path('M-20 -76 C-6 -64 12 -64 22 -76 L20 -66 C8 -56 -8 -56 -20 -66Z','#ff4d5e');
    path('M-14 -66 L-24 -46 L-13 -48 L-8 -62Z','#ff4d5e');
    at(1,-101,1,1,w*.04,()=>otterHead(t,o));
  });
}
// ---------- Bewohner, Ursprung Füße, etwa 150 hoch ----------
const NPC={
  h:(t,o)=>flitzStand(t,{hat:G.save&&G.save.hat,...o}),
  o(t,o){ // Oma Tilda, Schildkröte
    const b=sin(t*2)*1.5;
    el(-18,-5,17,8,'#5fae72');el(18,-5,17,8,'#5fae72');
    path('M-50 -40 C-54 -96 -26 -112 0 -112 C26 -112 54 -96 50 -40 C48 -12 -48 -12 -50 -40Z','#8a6a3c');
    path('M-38 -46 L-46 -60 M-38 -78 L-46 -84 M38 -46 L46 -60 M38 -78 L46 -84',null,3);
    path('M-34 -36 C-36 -82 -20 -96 0 -96 C20 -96 36 -82 34 -36 C32 -10 -32 -10 -34 -36Z','#ffe9b8');
    path('M-28 -62 L28 -62 L31 -22 C16 -10 -16 -10 -31 -22Z','#ff6f7d');path('M-27 -62 L-16 -92 M27 -62 L16 -92',null,5,'#ff6f7d');
    [[-14,-46],[8,-50],[18,-32],[-6,-28]].forEach(([x,y])=>el(x,y,4,4,'#fff',0));
    limb([[-34,-74],[-54,-54+b*2]],13,'#6cc081');
    if(o.talk>0.05||o.up)limb([[34,-74],[56,-88+sin(t*6)*5]],13,'#6cc081');else limb([[34,-74],[54,-54-b*2]],13,'#6cc081');
    at(0,-122+b,1,1,sin(t*1.4)*.03,()=>{
      el(0,-34,15,12,'#f4f2ff');el(0,0,36,31,'#6cc081');
      path('M-34 -8 C-36 -34 36 -34 34 -8 C22 -22 -22 -22 -34 -8Z','#f4f2ff');
      eye(-13,-2,8,{bl:blink(t,1),lx:.2});eye(13,-2,8,{bl:blink(t,1),lx:.2});
      arc(-13,-2,12.5,0,TAU,3.2,'#c2475a');arc(13,-2,12.5,0,TAU,3.2,'#c2475a');path('M-2 -3 L2 -3',null,3.2,'#c2475a');
      smile(0,13,9,o.talk);blush(-24,11);blush(24,11)});
  },
  p(t,o){ // Paul, Pelikan
    const b=sin(t*2.2)*1.5;
    path('M-10 -28 L-10 -4 M10 -28 L10 -4',null,8);path('M-10 -28 L-10 -4 M10 -28 L10 -4',null,3.5,'#ff9d3c');path('M-26 -1 L-10 -8 L-2 -1Z M2 -1 L12 -8 L26 -1Z','#ff9d3c');
    path('M-46 -60 C-44 -96 -18 -98 4 -92 C32 -84 38 -50 26 -32 C10 -16 -26 -18 -38 -32 L-58 -36Z','#fdfcff');
    path('M-34 -66 C-18 -80 4 -72 8 -54 C-4 -36 -26 -36 -40 -42Z','#dfe6f3');
    limb([[8,-82],[10,-100],[6,-116]],18,'#fdfcff');
    at(6,-130+b,1,1,sin(t*1.7)*.03,()=>{
      const m=o.talk*12;
      path(`M12 2 C40 ${6+0} 70 8 84 12 C70 ${34+Math.round(m)} 34 ${44+Math.round(m)} 14 16Z`,'#ffb35c');
      path('M10 -10 C40 -10 72 0 88 12 C66 12 36 12 12 8Z','#ff8f2e');
      el(0,0,25,23,'#fdfcff');eye(4,-4,8,{bl:blink(t,2)});
      path('M-24 -14 C-22 -36 18 -40 24 -16Z','#2f6fd0');path('M-26 -13 C-10 -20 12 -21 27 -14',null,6,'#fff');star(-1,-27,6,'#ffc928',2)});
  },
  f(t,o){ // Fiona, Flamingo
    const s=sin(t*2)*2;
    path('M-6 -60 L-6 -4 M10 -60 L20 -34 L8 -30',null,8);path('M-6 -60 L-6 -4 M10 -60 L20 -34 L8 -30',null,3.5,'#ff7e9d');path('M-20 -1 L-6 -8 L6 -1Z','#ff7e9d');
    path('M-50 -78 C-50 -106 -10 -112 14 -100 C38 -88 30 -56 4 -52 C-18 -48 -36 -54 -50 -78Z','#ff8fb0');
    path('M-46 -80 C-60 -84 -66 -74 -62 -66 C-52 -60 -40 -62 -34 -68Z','#ff5d8f');
    path('M-30 -84 C-14 -92 2 -84 0 -70 C-10 -60 -26 -62 -36 -70Z','#ff6f9b');
    limb([[18,-88],[44,-112],[20,-128]],13,'#ff8fb0');limb([[20,-128],[8,-136],[14,-150+s]],13,'#ff8fb0');
    at(20,-160+s,1,1,sin(t*1.8)*.05,()=>{
      const m=o.talk*7;
      path(`M14 2 C30 4 40 12 38 ${Math.round(24+m)} C28 ${Math.round(20+m)} 20 14 12 12Z`,'#ffe1c4');
      path('M14 -6 C36 -6 46 8 38 24 C34 14 24 8 12 8Z','#ffe1c4');path('M36 7 C42 12 41 18 38 24 C36 18 33 13 30 11Z',INK,2);
      el(0,0,21,19,'#ff8fb0');eye(4,-3,7.5,{bl:blink(t,3)});path('M8 -12 L14 -17 M3 -13 L5 -20',null,3);
      rr(-17,-24,30,8,3,'#3b2a5c');rr(-12,-50,20,28,3,'#3b2a5c');rr(-12,-32,20,6,0,'#ffc928',2.5)});
    path('M6 -108 L22 -100 L20 -116Z M38 -96 L22 -106 L34 -114Z','#6a4bd8',3);
  },
  k(t,o){ // Kraki, kleiner Krake
    for(let i=0;i<6;i++){const x=-38+i*15.2,w=sin(t*3+i)*7;limb([[x*.6,-44],[x*1.05,-22],[x*1.35+w,-6]],12,i%2?'#a467ea':'#9457de')}
    path('M-44 -72 C-46 -118 -24 -134 0 -134 C24 -134 46 -118 44 -72 C42 -42 -42 -42 -44 -72Z','#b57bf2');
    el(-20,-112,9,6,'rgba(255,255,255,.4)',0,-.5);el(24,-104,5,4,'#9457de',0);el(30,-92,3,3,'#9457de',0);
    eye(-15,-78,12,{bl:blink(t,4)});eye(17,-78,12,{bl:blink(t,4)});
    path('M-28 -96 L-8 -93 M30 -97 L12 -93',null,4);
    smile(1,-58,10,o.talk);blush(-32,-62,8);blush(34,-62,8);
  },
  w(t,o){ // Wanda, Wal
    at(0,-70,1.05,1.05,0,()=>{
    path('M-66 20 C-70 -40 -34 -64 0 -64 C34 -64 70 -40 66 20 C64 60 -64 60 -66 20Z','#5a9be6');
    c.save();c.clip(P('M-66 20 C-70 -40 -34 -64 0 -64 C34 -64 70 -40 66 20 C64 60 -64 60 -66 20Z'));el(0,52,62,36,'#e4f3ff',0);path('M-30 34 L-30 60 M-10 30 L-10 60 M10 30 L10 60 M30 34 L30 60',null,3,'#a9cdf0');c.restore();
    eye(-36,-6,9,{bl:blink(t,5)});eye(36,-6,9,{bl:blink(t,5)});smile(0,8,16,o.talk);blush(-48,12,9);blush(48,12,9);
    path(`M0 -66 C-2 -84 -20 -92 -24 -80 M0 -66 C2 -86 20 -92 24 -80`,null,5,'#aee6ff')});
  },
  klappi(t,o){at(0,-60,1,1,0,()=>klappi(t,.35+o.talk*.4,1))},
  puffi(t,o){at(0,-70,1.3,1.3,0,()=>puffi(t,1,o))},
  robbe(t,o){at(0,-60,1.5,1.5,0,()=>robbe(t,o))},
  hopp(t,o){at(0,-74,1.3,1.3,0,()=>hopp(t,o))},
  lampi(t,o){at(-6,-70,1.05,1.05,0,()=>lampi(t,1,o))}
};
function klappi(t,open,face){ // Riesenmuschel, open 0..1
  const a=open*1.05;
  at(0,24,1,1,0,()=>path('M-84 0 C-80 36 80 36 84 0 C60 -10 -60 -10 -84 0Z','#b07be0'));
  if(open>.12){el(0,18,72,14,'#5b2c55',0);el(0,20,58,9,'#ff9ab8',0)}
  at(-0,22,1,1,0,()=>{at(0,0,1,1-.0*a,0,()=>{const h=66,l=-open*34;
    path(`M-84 ${Math.round(l)} C-84 ${Math.round(l-h)} 84 ${Math.round(l-h)} 84 ${Math.round(l)} C60 ${Math.round(l+12)} -60 ${Math.round(l+12)} -84 ${Math.round(l)}Z`,'#c493ef');
    for(const x of[-46,-16,16,46])path(`M${x*1.15} ${Math.round(l+4)} C${x} ${Math.round(l-20)} ${Math.round(x*.8)} ${Math.round(l-36)} ${Math.round(x*.55)} ${Math.round(l-45)}`,null,4,'#9d63d1');
    if(face){eye(-22,l-20,10,{bl:!open||blink(t)});eye(22,l-20,10,{bl:!open||blink(t)});blush(-42,l-8,8);blush(42,l-8,8)}})});
}
function puffi(t,big,o={}){ // Kugelfisch
  const r=34*big;for(let i=0;i<14;i++){const a=i*TAU/14+.2;at(cos(a)*r,sin(a)*r,1,1,a,()=>path('M-4 -7 L13 0 L-4 7Z','#ffb347',3))}
  at(-r,0,1,1,sin(t*8)*.3,()=>path('M4 0 L-22 -14 C-16 -4 -16 4 -22 14Z','#ff8f2e'));
  el(0,0,r,r,'#ffd166');c.save();c.beginPath();c.arc(0,0,r-2,0,TAU);c.clip();el(0,r*.75,r*.95,r*.6,'#fff6dc',0);el(-r*.4,-r*.6,r*.2,r*.14,'#ffb347',0);el(r*.1,-r*.75,r*.16,r*.1,'#ffb347',0);c.restore();
  eye(r*.1,-r*.18,8.5,{bl:blink(t)});eye(r*.62,-r*.18,8.5,{bl:blink(t)});smile(r*.38,r*.25,7,o.talk||0);blush(-r*.15,r*.18,6);at(-4,r*.3,1,1,sin(t*10)*.4,()=>path('M0 -4 L-16 0 L0 8Z','#ff8f2e',3));
}
function robbe(t,o={}){ // Robbenbaby
  const w=sin(t*6);at(-34,6,1,1,w*.25,()=>path('M6 -6 L-20 -12 L-14 0 L-20 12 L6 8Z','#dfe8f5'));
  path('M-38 2 C-34 -22 0 -26 20 -22 C40 -18 40 14 22 18 C0 24 -34 20 -38 2Z','#f3f8ff');
  at(-2,14,1,1,.4+w*.2,()=>path('M-6 0 C-14 14 -8 20 0 18 L8 2Z','#dfe8f5'));
  el(20,-8,22,20,'#f3f8ff');eye(16,-10,6.5,{bl:blink(t,o.s||0),lx:.3});eye(31,-10,6.5,{bl:blink(t,o.s||0),lx:.3});el(26,-1,4,3,INK,0);smile(26,3,5,o.talk||0);blush(8,-1,5);
  path('M34 1 L44 -1 M34 4 L43 6',null,1.8,'#8a9bb5');
}
function hopp(t,o={}){ // Seepferdchen
  const s=sin(t*5)*2;
  path('M-4 20 C-14 44 14 58 12 40 C10 32 2 38 6 42',null,17);path('M-4 20 C-14 44 14 58 12 40 C10 32 2 38 6 42',null,10,'#ffb52e');
  at(-14,4,1,1,sin(t*14)*.35,()=>path('M4 -10 L-18 -14 L-20 6 L4 10Z','#ff7eb6'));
  path('M-14 -10 C-22 16 -10 34 4 32 C22 28 20 4 10 -14Z','#ffc94a');path('M-2 6 L13 4 M-4 16 L12 15',null,3,'#e29a1f');
  at(4,-28+s,1,1,0,()=>{path('M-14 -12 L-22 -24 L-8 -20 L-6 -32 L4 -20 L14 -28 L12 -12Z','#ff7eb6');rr(12,-4,28,13,6,'#ffc94a');el(0,0,19,18,'#ffc94a');eye(4,-4,8,{bl:blink(t,2),happy:o.happy});blush(-6,7,5);if(o.talk>.1)el(40,3,4,4+o.talk*3,'#7a1f33',2.5)});
}
function lampi(t,lit,o={}){ // Laternenfisch
  if(lit){c.fillStyle=rg(64,-52,60,'rgba(255,240,150,.85)','rgba(255,220,90,0)');c.beginPath();c.arc(64,-52,60,0,TAU);c.fill()}
  at(-52,2,1,1,sin(t*5)*.25,()=>path('M8 0 L-32 -26 C-22 -8 -22 8 -32 26Z','#4a63b8'));
  path('M-10 -40 C10 -78 50 -80 62 -60',null,8);path('M-10 -40 C10 -78 50 -80 62 -60',null,3,'#5f7cd6');
  el(64,-52,11,11,lit?'#ffe98a':'#6b7590');
  path('M-56 0 C-52 -46 20 -56 48 -28 C58 -16 58 16 48 28 C20 54 -52 44 -56 0Z','#5f7cd6');
  c.save();c.clip(P('M-56 0 C-52 -46 20 -56 48 -28 C58 -16 58 16 48 28 C20 54 -52 44 -56 0Z'));el(0,38,60,22,'#a9bdf5',0);c.restore();
  eye(8,-12,12,{bl:blink(t,1),ly:o.sad?.5:0});eye(36,-12,11,{bl:blink(t,1),ly:o.sad?.5:0});
  if(o.sad){arc(26,22,10,Math.PI+.4,TAU-.4,3.5);path('M-4 -30 L14 -34 M46 -30 L32 -34',null,3.5)}else{smile(26,12,13,o.talk||.3);path('M18 13 L21 19 L24 13 M29 13 L32 19 L35 13','#fff',1.5)}
  at(-12,12,1,1,sin(t*6)*.3,()=>path('M4 -6 L-20 0 L4 12Z','#4a63b8'));
}
// ---------- Futterfische: Blick nach rechts, w = Schwanzschlag -1..1 ----------
const tailf=(x,f,w,s=1)=>at(x,0,1,1,w*.35,()=>path(s>1?'M6 0 L-24 -20 C-16 -6 -16 6 -24 20Z':'M6 0 L-18 -14 C-12 -5 -12 5 -18 14Z',f));
const FF={
  tomate(w){tailf(-24,'#4caf50',w);el(0,0,27,25,'#ff4b3e');el(-9,-11,8,5,'rgba(255,255,255,.45)',0,-.5);path('M-2 -20 L-16 -28 L-8 -30 L-4 -40 L4 -30 L14 -30 L6 -21Z','#4caf50');eye(10,-4,7.5);smile(14,8,5);blush(2,7,5);at(-6,6,1,1,w*.4,()=>path('M4 -5 L-12 0 L4 7Z','#d93527',3))},
  kartoffel(w){tailf(-28,'#a9793f',w);path('M-28 2 C-30 -20 -10 -24 6 -21 C28 -18 32 -4 28 8 C22 24 -4 22 -14 20 C-24 18 -28 12 -28 2Z','#d9ab68');[[-12,-8],[-4,10],[-18,6]].forEach(([x,y])=>el(x,y,2.6,2,'#a9793f',0));path('M-14 -22 L-2 -32 L8 -21Z','#a9793f');eye(13,-5,7.5);smile(17,8,5);blush(5,7,5)},
  nudel(w){for(let i=2;i>=0;i--){const o=(i-1)*7;c.beginPath();for(let x=-52;x<=18;x+=5){const y=o+sin(x*.11+w*3+i*.4)*7*(1-(x+52)/110);x===-52?c.moveTo(x-i*3,y):c.lineTo(x,y)}ink(12);c.stroke();ink(6.5,i===1?'#ffe27a':'#ffd34d');c.stroke()}el(24,0,16,15,'#ffe27a');eye(27,-4,7);smile(30,6,4.5);blush(18,6,4);path('M12 -12 C14 -24 26 -22 24 -14',null,8);path('M12 -12 C14 -24 26 -22 24 -14',null,3.5,'#ffd34d')},
  kaese(w){tailf(-26,'#ffb52e',w);path('M-28 18 L-26 -10 L30 -2 C34 4 34 12 30 18Z','#ffd23f');path('M-26 -10 L14 -26 L30 -2Z','#ffe682');el(-12,8,6,5,'#eba91f',0);el(4,-13,4,3,'#eba91f',0);el(-2,14,3.5,2.6,'#eba91f',0);eye(15,3,7);smile(21,13,4)},
  brot(w){tailf(-27,'#a8642a',w);path('M-26 20 L-26 -4 C-38 -26 -8 -28 0 -24 C10 -28 38 -26 26 -4 L26 20Z','#b9722f');path('M-19 14 L-19 -4 C-28 -18 -8 -20 0 -17 C8 -20 28 -18 19 -4 L19 14Z','#ffe3ad',0);eye(6,-3,7);eye(-10,-3,7);smile(-2,7,5);blush(-15,6,4);blush(12,6,4)},
  ei(w){tailf(-24,'#ffc53a',w);path('M-26 2 C-26 -16 -6 -24 10 -20 C26 -16 30 -4 28 4 C24 20 -2 22 -12 18 C-22 16 -26 10 -26 2Z','#fffdf6');el(-6,5,9,8,'#ffc53a',2.5);el(-8,2,3,2,'#fff2b8',0);path('M-14 -17 L-8 -28 L-2 -20 L4 -31 L10 -20 L18 -27 L18 -16Z','#fffdf6',3);eye(13,-4,7);smile(18,7,4.5);blush(26,4,3)},
  milch(w){for(let i=0;i<5;i++){const x=-18+i*9;limb([[x,8],[x+w*4,20],[x-w*5,34]],5,i%2?'#ffb9cb':'#fff',2.5)}path('M-28 8 C-30 -32 30 -32 28 8 C20 16 -20 16 -28 8Z','#fff');c.save();c.clip(P('M-28 8 C-30 -32 30 -32 28 8 C20 16 -20 16 -28 8Z'));el(-18,-12,11,9,'#39415c',0,.4);el(20,-18,9,8,'#39415c',0);el(24,6,7,5,'#39415c',0);c.restore();path('M-28 8 C-30 -32 30 -32 28 8 C20 16 -20 16 -28 8Z',null);path('M-20 -18 L-30 -26 M20 -18 L30 -26',null,5);el(0,6,11,7,'#ffb9cb',2.5);el(-4,6,1.6,2,INK,0);el(4,6,1.6,2,INK,0);eye(-8,-7,6.5);eye(8,-7,6.5)},
  beere(w){tailf(-17,'#3f5bd0',w);el(0,0,19,18,'#5877ee');el(-6,-8,6,4,'rgba(255,255,255,.45)',0,-.5);path('M-6 -15 L-9 -25 L-2 -20 L2 -27 L5 -19 L12 -22 L8 -14Z','#3f5bd0',3);eye(8,-3,6);smile(10,6,4);blush(0,6,4)},
  reis(w){tailf(-15,'#d8dfec',w*1.3);el(0,0,18,10,'#fffef8');el(-4,-4,6,2.2,'#fff',0);eye(9,-2,5);path('M10 5 L15 4',null,2.4);blush(2,4,3)},
  karotte(w){path('M-30 0 C-42 -20 -52 -12 -46 -4 C-60 -6 -60 6 -46 5 C-52 14 -40 20 -30 0Z','#4caf50');path('M-32 -12 C-14 -20 26 -12 42 0 C26 12 -14 20 -32 12 C-36 4 -36 -4 -32 -12Z','#ff8a2b');path('M-16 -14 L-12 -6 M-2 -14 L0 -8 M-10 15 L-7 8',null,3,'#d96a12');at(0,-13,1,1,w*.2,()=>path('M-10 0 L-2 -14 L10 1Z','#4caf50',3));eye(20,-4,6.5);smile(26,5,4)},
  pilz(w){for(const s of[-1,1]){limb([[s*16,12],[s*28,10+w*3*s],[s*30,24]],5,'#e8c79a',2.5);limb([[s*10,14],[s*18,18],[s*18-w*3,26]],5,'#e8c79a',2.5);at(s*30,-2+w*3*s,1,1,s*.5,()=>{el(0,0,9,8,'#ff6b57',3);path('M-3 -7 L0 0 L4 -7Z','#fff',2)})}
    path('M-18 4 C-18 24 18 24 18 4Z','#ffeccb');path('M-34 6 C-34 -34 34 -34 34 6 C20 14 -20 14 -34 6Z','#e23b3b');el(-14,-12,6,5,'#fff',0);el(8,-18,6,5,'#fff',0);el(20,-3,5,4,'#fff',0);el(-4,-2,4,3,'#fff',0);eye(-7,11,5.5);eye(7,11,5.5)},
  zitrone(w){tailf(-28,'#7ccf3f',w);path('M-30 0 C-24 -22 14 -26 26 -8 L36 -2 C38 0 38 3 35 4 L26 9 C14 26 -24 22 -30 0Z','#ffe83b');el(-8,-10,9,4.5,'rgba(255,255,255,.7)',0,-.3);path('M-10 -18 C-6 -32 8 -30 6 -19Z','#7ccf3f',3);eye(14,-4,7);smile(19,8,4.5);blush(5,8,5)},
  honig(w){at(-2,-18,1,1,-.4+w*.5,()=>el(0,-10,9,15,'rgba(225,246,255,.9)',3));at(8,-18,1,1,.3-w*.5,()=>el(0,-9,8,13,'rgba(225,246,255,.9)',3));tailf(-27,'#2f3350',w);el(0,0,28,20,'#ffc02e');c.save();c.beginPath();c.ellipse(0,0,26,18,0,0,TAU);c.clip();c.fillStyle='#2f3350';c.fillRect(-20,-22,9,44);c.fillRect(-4,-22,9,44);c.restore();el(0,0,28,20,null);path('M14 -17 C16 -28 24 -30 26 -26 M20 -14 C24 -24 32 -24 32 -20',null,3);eye(16,-3,6.5);smile(21,7,4)},
  chili(w){path('M-20 -8 L-34 -18 L-30 -4 L-38 4 L-22 6Z','#4caf50');path('M-24 -10 C0 -22 34 -16 46 10 C28 14 -4 24 -24 12 C-30 4 -30 -4 -24 -10Z','#ef2b2b');path('M-12 -9 C4 -14 20 -10 30 -2',null,4,'rgba(255,255,255,.5)');eye(14,1,6.5);path('M7 -9 L20 -7',null,3.5);smile(24,9,4)},
  schoko(w){limb([[-24,0],[-40,2+w*4],[-56,-2-w*6]],4,'#5a3018',3);path(`M-26 0 C-12 ${Math.round(-30-w*6)} 8 ${Math.round(-34-w*6)} 16 -18 L32 -6 C36 0 36 4 32 7 L16 18 C8 ${Math.round(34+w*6)} -12 ${Math.round(30+w*6)} -26 0Z`,'#7a4423');path('M-10 -14 L6 -16 L6 -2 L-12 -2Z M-12 3 L6 3 L6 17 L-10 14Z','#935831',2.5,'#5a3018');eye(17,-7,6);eye(17,7,6);path('M28 -3 C30 0 30 3 28 5',null,3)},
  gold(w){tailf(-25,'#ffb400',w,2);el(0,0,26,20,'#ffd21f');star(-6,0,9,'#fff3b0',2);path('M-10 -18 L2 -32 L12 -17Z','#ffb400');eye(13,-4,7);smile(18,7,4.5)}
};
const fishSpr=(id,f,gold)=>spr('fish_'+id+'_'+f,150,110,()=>FF[id](sin(f/8*TAU)));
// Pflanze: Salatgras
function salat(t){at(0,0,1,1,sin(t*1.6)*.05,()=>{path('M0 0 C-34 2 -40 -26 -22 -30 C-26 -48 -4 -54 2 -44 C14 -54 32 -42 26 -28 C42 -20 34 2 0 0Z','#7ed957');path('M0 0 C-20 -4 -22 -22 -10 -26 C-8 -38 8 -38 10 -26 C22 -20 18 -2 0 0Z','#b7f07e',3);path('M0 -2 L0 -22 M0 -12 L-7 -19 M0 -10 L8 -17',null,3,'#5fb53a');eye(-6,-12,4.5);eye(7,-12,4.5)})}
// ---------- Zutaten (etwa 56 px) ----------
const ING={
  tomate(){el(0,3,23,21,'#ff4b3e');el(-9,-5,6,4,'rgba(255,255,255,.55)',0,-.6);path('M0 -14 L-13 -21 L-5 -21 L0 -29 L5 -21 L13 -21Z','#4caf50',3)},
  kartoffel(){path('M-24 4 C-26 -16 -6 -20 8 -17 C26 -14 28 0 24 10 C16 24 -20 24 -24 4Z','#d9ab68');[[-10,-4],[4,8],[12,-5],[-6,12]].forEach(([x,y])=>el(x,y,2.4,1.8,'#a9793f',0))},
  salat(){path('M0 22 C-30 22 -32 -4 -18 -8 C-20 -24 0 -28 4 -18 C18 -26 30 -10 22 -2 C32 10 22 24 0 22Z','#7ed957');path('M0 18 L0 -8 M0 6 L-9 -2 M0 4 L10 -4',null,3,'#e9ffd2')},
  nudel(){for(let i=0;i<5;i++)path(`M${-18+i*8} -20 C${-26+i*8} -6 ${-10+i*8} 6 ${-18+i*9} 20`,null,9);for(let i=0;i<5;i++)path(`M${-18+i*8} -20 C${-26+i*8} -6 ${-10+i*8} 6 ${-18+i*9} 20`,null,4.5,'#ffe27a');rr(-24,-5,48,10,5,'#ff5d6c',3)},
  kaese(){path('M-24 18 L-24 -2 L24 -2 L24 18Z','#ffd23f');path('M-24 -2 L10 -20 L24 -2Z','#ffe682');el(-10,8,5.5,4.5,'#eba91f',0);el(10,12,4,3,'#eba91f',0);el(9,3,3,2.4,'#eba91f',0)},
  brot(){path('M-22 20 L-22 -2 C-32 -22 -8 -24 0 -20 C8 -24 32 -22 22 -2 L22 20Z','#b9722f');path('M-16 15 L-16 -3 C-22 -15 -6 -16 0 -14 C6 -16 22 -15 16 -3 L16 15Z','#ffe3ad',0)},
  ei(){path('M0 -23 C16 -23 21 0 21 6 C21 17 12 23 0 23 C-12 23 -21 17 -21 6 C-21 0 -16 -23 0 -23Z','#fff6e6');el(-7,-6,4,7,'#fff',0,.3)},
  milch(){path('M-13 24 L-13 -4 C-13 -12 -7 -12 -7 -18 L7 -18 C7 -12 13 -12 13 -4 L13 24Z','#fff');rr(-9,-26,18,9,3,'#4bb8ff',3);path('M-12 4 L12 4 L12 22 L-12 22Z','#dff2ff',0);el(-4,10,5,4,'#39415c',0);el(6,16,3,3,'#39415c',0)},
  beere(){for(const[x,y]of[[-11,7],[11,8],[0,-7]]){el(x,y,13,12.5,'#5877ee',3);el(x-4,y-4,3.5,2.4,'rgba(255,255,255,.6)',0);star(x+2,y-2,4,'#3f5bd0',0)}},
  reis(){path('M-24 2 L24 2 C24 26 -24 26 -24 2Z','#ff7e6b');path('M-22 2 C-22 -22 22 -22 22 2Z','#fffef8');[[-8,-6],[4,-10],[10,-2],[-2,-2]].forEach(([x,y],i)=>el(x,y,4,2,'#dfe4ee',0,i))},
  karotte(){path('M-4 -14 C-16 -28 -8 -30 -2 -20 C-2 -34 8 -32 5 -18 C14 -26 18 -18 8 -12Z','#4caf50',3);path('M-12 -12 C-4 -18 10 -18 14 -10 C14 4 4 20 -4 27 C-12 14 -18 0 -12 -12Z','#ff8a2b');path('M-12 -2 L-5 -2 M13 0 L6 1 M-8 9 L-3 8',null,2.5,'#d96a12')},
  pilz(){path('M-8 0 L-9 20 C-6 25 6 25 9 20 L8 0Z','#ffeccb');path('M-25 3 C-25 -30 25 -30 25 3 C12 9 -12 9 -25 3Z','#e23b3b');el(-10,-10,5,4,'#fff',0);el(7,-14,5,4,'#fff',0);el(14,-2,4,3,'#fff',0)},
  zitrone(){path('M-27 2 C-22 -18 14 -22 22 -8 L28 -4 C30 -1 30 3 27 5 L20 10 C10 26 -22 22 -27 2Z','#ffe83b');el(-7,-7,7,4,'rgba(255,255,255,.75)',0,-.3);path('M-2 -16 C2 -28 14 -26 10 -15Z','#7ccf3f',3)},
  honig(){path('M-20 -10 L20 -10 C26 0 26 14 18 22 L-18 22 C-26 14 -26 0 -20 -10Z','#ffb52e');rr(-20,-22,40,12,5,'#e8505b',3);path('M-14 -10 C-14 4 -6 4 -6 -4 C-4 8 4 6 4 -10Z','#ffe08a',0);el(4,10,7,5,'#fff6d8',2)},
  chili(){path('M-14 -14 C6 -18 24 0 24 24 C8 22 -16 12 -18 -6Z','#ef2b2b');path('M-8 -8 C4 -6 12 4 15 14',null,3.5,'rgba(255,255,255,.55)');path('M-12 -10 C-20 -14 -20 -24 -26 -26',null,8);path('M-12 -10 C-20 -14 -20 -24 -26 -26',null,3.5,'#4caf50')},
  schoko(){at(0,0,1,1,-.15,()=>{rr(-18,-24,36,48,4,'#7a4423');for(let i=0;i<2;i++)for(let j=0;j<3;j++)rr(-14+i*15,-20+j*14,12,11,2,'#935831',2,'#5a3018');path('M-21 6 L21 6 L21 26 L-21 26Z','#ff5d6c');path('M-21 6 L-14 1 L-7 6 L0 1 L7 6 L14 1 L21 6','#ffd6da',2.5)})}
};
const ingSpr=id=>spr('ing_'+id,72,72,ING[id]);
// ---------- Gerichte (etwa 100 px) ----------
const plate=(rx=46)=>{el(0,22,rx,13,'#fff');el(0,20,rx*.7,8,'#e8eef8',0)};
const bowl=(col,fill)=>{path('M-42 -4 C-40 38 40 38 42 -4Z',col);el(0,-4,42,13,fill)};
const DISH={
  suppe(){bowl('#4bb8ff','#ff5a45');el(-12,-6,7,3.5,'#ff8a72',0);path('M4 -8 C10 -14 18 -10 12 -4Z','#4caf50',2);path('M-10 -24 C-16 -32 -4 -34 -10 -42 M10 -24 C4 -32 16 -34 10 -42',null,3.5,'rgba(255,255,255,.85)')},
  pommes(){[[-20,-34,-.2],[-10,-42,-.08],[0,-38,.05],[10,-44,.1],[20,-34,.22],[-15,-28,-.1],[6,-28,0]].forEach(([x,y,r])=>at(x,y+16,1,1,r,()=>rr(-5,-18,10,44,2,'#ffd34d',3)));path('M-30 0 C-16 10 16 10 30 0 L22 36 L-22 36Z','#ff4d5e');path('M-10 9 L-8 34 M10 9 L8 34',null,4,'#fff')},
  salat(){bowl('#ffb35c','#8be05a');[[-24,-10],[-8,-15],[10,-13],[25,-8]].forEach(([x,y],i)=>el(x,y,13,10,i%2?'#a5ec70':'#6fcf49',3,i));el(-10,-14,8,8,'#ff4b3e',3);el(16,-12,7,7,'#ff4b3e',3)},
  spaghetti(){plate();path('M-34 14 C-36 -22 36 -22 34 14 C20 22 -20 22 -34 14Z','#ffe27a');path('M-26 10 C-20 -10 -4 -10 -8 12 M-10 -6 C4 -18 20 -2 8 14 M8 -8 C26 -8 30 6 22 14',null,3,'#e6b52e');path('M-20 -4 C-18 -24 18 -24 20 -4 C14 4 8 -2 2 4 C-6 6 -14 2 -20 -4Z','#ff4b3e');path('M-2 -18 C2 -28 12 -26 8 -18Z','#4caf50',2.5)},
  kaesenudeln(){bowl('#8a6cf0','#ffd23f');[[-22,-8,.3],[-6,-12,-.4],[10,-10,.5],[24,-6,-.2],[0,-3,0]].forEach(([x,y,r])=>at(x,y,1,1,r,()=>{path('M-9 4 C-9 -8 9 -8 9 4',null,10);path('M-9 4 C-9 -8 9 -8 9 4',null,5,'#fff0a8')}))},
  gratin(){rr(-44,-6,88,36,10,'#3f8fd6');el(0,-6,44,13,'#ffcf5a');[[-24,-7],[-6,-10],[12,-6],[28,-8],[2,-2]].forEach(([x,y])=>el(x,y,9,4.5,'#ffe9a8',2,0,'#d9962e'));path('M-14 -24 C-20 -32 -8 -34 -14 -42 M12 -24 C6 -32 18 -34 12 -42',null,3.5,'rgba(255,255,255,.85)')},
  toast(){plate();path('M-28 20 L-28 -8 C-40 -30 -8 -32 0 -28 C8 -32 40 -30 28 -8 L28 20Z','#b9722f');path('M-22 10 C-22 -6 -30 -22 0 -21 C30 -22 22 -6 22 10 C20 24 14 10 10 14 C6 28 0 14 -4 12 C-10 10 -18 20 -22 10Z','#ffd23f',3)},
  eibrot(){plate();path('M-28 20 L-28 -8 C-40 -30 -8 -32 0 -28 C8 -32 40 -30 28 -8 L28 20Z','#d18a42');path('M-22 0 C-28 -20 -6 -26 4 -20 C22 -24 26 -4 20 4 C14 18 -14 18 -22 0Z','#fff',3);el(0,-4,10,9,'#ffc02e',2.5);el(-3,-7,3,2,'#fff2b8',0)},
  pizza(){el(0,4,47,30,'#d18a42');el(0,2,39,23,'#ff5a45',0);el(0,2,37,21,'#ffd860',0);[[-20,-4],[4,-10],[22,2],[-6,10],[14,14]].forEach(([x,y])=>el(x,y,7,5,'#e5372c',2.5));[[-6,0],[12,-2],[-24,8]].forEach(([x,y])=>el(x,y,4,2.4,'#4caf50',0,.5));path('M0 4 L-30 27 M0 4 L40 18 M0 4 L-2 -26',null,2.5,'#c98a2e')},
  burger(){plate(44);path('M-32 14 L32 14 C32 28 -32 28 -32 14Z','#e0a050');rr(-35,4,70,11,5,'#7a4423');path('M-35 4 L35 4 L22 13 L12 5 L0 13 L-12 5Z','#ffd23f',3);path('M-37 0 C-28 8 -22 -4 -14 2 C-6 8 0 -4 8 2 C16 8 22 -4 37 0 C30 -10 -30 -10 -37 0Z','#7ed957',3);path('M-34 -6 C-34 -42 34 -42 34 -6Z','#e9ab5a');[[-14,-22],[0,-27],[14,-21],[4,-16]].forEach(([x,y])=>el(x,y,3,2,'#fff4d6',0))},
  beereneis(){path('M-18 0 L0 44 L18 0Z','#e0a050');path('M-10 2 L4 34 M10 2 L-4 34 M0 2 L8 20 M0 2 L-8 20',null,2.5,'#b8782e');el(-13,-8,15,14,'#a9b8ff');el(13,-8,15,14,'#fff');el(0,-26,16,15,'#7f97ff');el(-5,-31,5,3,'rgba(255,255,255,.7)',0);el(4,-42,6,6,'#5877ee',2.5)},
  pfannkuchen(){plate();for(let i=0;i<4;i++){el(0,14-i*9,36-i,9,'#e9ab5a',3)}el(0,-15,32,7,'#ffd58a',0);path('M-18 -16 C-10 -10 -14 6 -8 6 C-4 6 -4 -8 6 -8 C14 -8 10 2 16 2 C20 0 14 -14 20 -16Z','#5877ee',2.5);el(-4,-20,6,6,'#5877ee',2.5);el(7,-20,6,6,'#5877ee',2.5)},
  gemuesereis(){bowl('#4fd18b','#fffef8');path('M-34 -6 C-28 -34 28 -34 34 -6Z','#fffef8');[[-16,-14,'#ff8a2b'],[2,-22,'#7ed957'],[16,-14,'#ff8a2b'],[-4,-10,'#ff8a2b'],[8,-8,'#7ed957'],[-22,-6,'#7ed957']].forEach(([x,y,f])=>rr(x-4,y-4,9,8,2,f,2))},
  pilzpfanne(){path('M36 4 L64 -10',null,14);path('M36 4 L64 -10',null,7,'#7a4423');el(0,8,42,22,'#39415c');el(0,5,35,16,'#c78a4a',0);[[-16,2],[2,-4],[18,4],[-2,10]].forEach(([x,y])=>at(x,y,.42,.42,x*.02,ING.pilz));el(-22,10,4,3,'#7ed957',0);el(12,14,4,3,'#7ed957',0)},
  limo(){path('M-22 -26 L22 -26 L16 36 L-16 36Z','rgba(225,247,255,.75)');path('M-20 -12 L20 -12 L16 34 L-16 34Z','#ffe83b',0);path('M-22 -26 L22 -26 L16 36 L-16 36Z',null);el(18,-28,13,13,'#ffe83b',3);el(18,-28,8,8,'#fff8bf',0);path('M-4 26 L-12 -44 L-22 -48',null,8);path('M-4 26 L-12 -44 L-22 -48',null,3.5,'#ff5d8f');el(4,6,3,3,'#fff',0);el(-8,16,2.4,2.4,'#fff',0)},
  waffeln(){plate();path('M0 22 C-46 -4 -30 -34 -12 -28 C-4 -26 0 -18 0 -18 C0 -18 4 -26 12 -28 C30 -34 46 -4 0 22Z','#e9ab5a');path('M-24 -20 L18 8 M-10 -28 L28 -4 M24 -22 L-18 8 M10 -26 L-28 -4',null,3,'#b8782e');path('M-14 -14 C-4 -24 10 -14 14 -10 C18 0 8 0 8 8 C6 14 2 4 -4 2 C-14 2 -20 -6 -14 -14Z','#ffc02e',2.5)},
  chili(){bowl('#39415c','#c22f1f');[[-16,-6],[2,-9],[18,-5],[-4,-2]].forEach(([x,y])=>el(x,y,5,3.5,'#7a2a1a',0));at(8,-16,.55,.55,.4,ING.chili);path('M-14 -20 C-26 -32 -12 -36 -14 -50 C-2 -42 2 -30 -4 -20Z','#ff9d3c',3);path('M-12 -22 C-17 -28 -10 -32 -10 -38 C-5 -32 -4 -26 -7 -22Z','#ffe14d',0)},
  schokokuchen(){plate();path('M-34 14 L-34 -12 L26 -26 L36 -8 L36 14 C20 22 -20 22 -34 14Z','#7a4423');path('M-34 -12 C-20 -24 10 -30 26 -26 L36 -8 C14 -2 -14 -4 -34 -12Z','#5a3018');path('M-34 2 C-14 10 14 10 36 4',null,5,'#ffe3c4');el(0,-22,8,7,'#ff4d5e',3);path('M1 -28 C2 -36 8 -38 10 -38',null,3)},
  torte(){plate(50);rr(-40,-6,80,26,7,'#fff3d6');rr(-28,-28,56,24,7,'#ffb9cb');path('M-40 0 C-34 10 -28 0 -22 6 C-16 12 -10 0 -2 6 C6 12 12 0 20 6 C28 12 34 2 40 0',null,5,'#ff7e9d');rr(-8,-58,16,30,4,'#fff');path('M-8 -44 L8 -50 M-8 -34 L8 -40',null,5,'#ff4d5e');rr(-10,-68,20,11,3,'#ffe14d');path('M-12 -68 L0 -78 L12 -68Z','#ff4d5e',3);[[-30,-10],[30,-10]].forEach(([x,y])=>star(x,y,7,'#ffc928',2))}
};
const dishSpr=id=>spr('dish_'+id,150,170,()=>{c.translate(0,8);DISH[id]()});
// ---------- Gäste (Kopf und Schultern, Ursprung an der Thekenkante) ----------
const GUESTS={
  katze:{f:'#ffb35c',b:'#fff1dc',ear:'tri',body:'#4bb8ff'},baer:{f:'#a86f45',b:'#e7c39a',ear:'round',body:'#4fd18b'},pinguin:{f:'#3a4668',b:'#fff',ear:'none',beak:'#ffb52e',body:'#3a4668',belly:'#fff'},
  frosch:{f:'#7ed957',b:'#d9f7b6',ear:'frog',body:'#ff9d3c'},fuchs:{f:'#ff7a3d',b:'#fff',ear:'tri',body:'#6a4bd8'},hase:{f:'#e9e2f5',b:'#fff',ear:'long',body:'#ff7eb6'},
  schwein:{f:'#ffb3c4',b:'#ff8fa9',ear:'flop',snout:1,body:'#ffe14d'},panda:{f:'#fff',b:'#fff',ear:'round',earc:'#39415c',patch:1,body:'#ff5d6c'},moewe:{f:'#fdfcff',b:'#fff',ear:'none',beak:'#ff9d3c',body:'#c3d0e6',belly:'#fff'},
  maus:{f:'#b9c1d6',b:'#fff',ear:'big',body:'#ff9d3c'},loewe:{f:'#ffc861',b:'#fff1dc',ear:'round',mane:'#d9772b',body:'#4fd18b'},robbe:{f:'#8fa9c9',b:'#e4eefa',ear:'none',body:'#8fa9c9',belly:'#e4eefa'}
};
const GTYPES=Object.keys(GUESTS);
function guest(id,t,o={}){
  const g=GUESTS[id],b=sin(t*2.6+(o.s||0))*2,hy=-86+b;
  path('M-44 6 C-46 -46 -26 -54 0 -54 C26 -54 46 -46 44 6Z',g.body);
  if(g.belly)path('M-26 6 C-28 -36 28 -36 26 6Z',g.belly,0);
  at(0,hy,1,1,sin(t*1.7+(o.s||0))*.03,()=>{
    if(g.mane)for(let i=0;i<12;i++)el(cos(i*TAU/12)*36,sin(i*TAU/12)*34,12,12,g.mane,3);
    const e=g.earc||g.f;
    for(const s of[-1,1]){
      if(g.ear==='tri'){path(s<0?'M-34 -10 L-32 -44 L-8 -28Z':'M34 -10 L32 -44 L8 -28Z',e);path(s<0?'M-28 -18 L-27 -34 L-16 -26Z':'M28 -18 L27 -34 L16 -26Z','#ffb9cb',0)}
      if(g.ear==='round'){el(s*27,-27,12,12,e);if(!g.earc)el(s*27,-27,6,6,g.b,0)}
      if(g.ear==='big'){el(s*32,-25,19,19,e);el(s*32,-25,11,11,'#ffb9cb',0)}
      if(g.ear==='long'){el(s*14,-52,10,27,e,3.5,s*.15);el(s*14,-50,4.5,18,'#ffb9cb',0,s*.15)}
      if(g.ear==='flop')path(s<0?'M-14 -30 L-36 -36 L-32 -12Z':'M14 -30 L36 -36 L32 -12Z',e);
      if(g.ear==='frog')el(s*18,-28,14,14,e);
    }
    el(0,0,38,33,g.f);
    const ey=g.ear==='frog'?-29:-6,ex=g.ear==='frog'?18:15,ha=o.happy;
    if(g.patch){el(-15,-5,12,13,'#39415c',0,.4);el(15,-5,12,13,'#39415c',0,-.4)}
    if(!g.snout&&!g.beak)el(0,13,20,14,g.b,0);
    if(ha){arc(-ex,ey+3,7,Math.PI+.2,TAU-.2,4,g.patch?'#fff':INK);arc(ex,ey+3,7,Math.PI+.2,TAU-.2,4,g.patch?'#fff':INK)}
    else{eye(-ex,ey,8,{bl:blink(t,o.s||0),lx:0,ly:.2});eye(ex,ey,8,{bl:blink(t,o.s||0),lx:0,ly:.2});if(o.sleepy)path(`M${-ex-9} ${ey-4} L${-ex+9} ${ey-3} M${ex-9} ${ey-3} L${ex+9} ${ey-4}`,null,6,g.patch?'#39415c':g.f)}
    const op=o.eat?Math.abs(sin(t*11)):(ha?.6:0);
    if(g.beak){path('M-13 5 C-6 0 6 0 13 5 L0 '+Math.round(17+op*4)+'Z',g.beak,3);if(op>.1)path('M-9 9 L0 '+Math.round(20+op*8)+' L9 9Z','#d9772b',2.5)}
    else if(g.snout){el(0,10,15,11,g.b,3);el(-5,10,2.5,4,'#c2475a',0);el(5,10,2.5,4,'#c2475a',0);smile(0,24,6,op)}
    else if(g.ear==='frog')smile(0,6,16,op);
    else{el(0,6,5.5,4,'#39233a',0);smile(0,14,7,op)}
    blush(-27,10);blush(27,10);
  });
}
// ---------- Symbole ----------
const ICON={
  coin(){el(0,0,21,21,'#ffc928');el(0,0,14,14,'#ffe27a',2.5,0,'#e09a00');star(0,0,8,'#ffb400',0);el(-8,-10,4,2.5,'#fff',0,-.6)},
  shell(){path('M0 20 L-8 14 C-30 6 -24 -20 0 -21 C24 -20 30 6 8 14Z','#ff8fc7');path('M0 15 L0 -14 M-4 13 L-14 -9 M4 13 L14 -9',null,3,'#d9569b')},
  pearl(on=1){if(on){c.fillStyle=rg(0,0,34,'rgba(255,250,200,.9)','rgba(255,230,120,0)');c.beginPath();c.arc(0,0,34,0,TAU);c.fill()}el(0,0,17,17,on?'#fff6cf':'#55678c');el(-5,-6,5,3.5,on?'#fff':'#7a8bb0',0,-.6);if(on)el(4,6,8,5,'rgba(255,170,210,.45)',0)},
  boat(){path('M-28 4 L28 4 C24 20 -20 20 -28 4Z','#ff6b57');path('M-2 2 L-2 -26 L20 -2Z','#fff');path('M-7 2 L-7 -20 L-20 0Z','#ffe14d')},
  bag(){path('M-13 -12 C-13 -26 13 -26 13 -12',null,5);path('M-22 -12 L22 -12 L25 20 L-25 20Z','#c98644');path('M-23 -4 C-10 6 10 6 23 -4',null,3);el(0,2,4.5,4.5,'#ffc928',2.5)},
  bub(){el(0,0,20,20,'rgba(150,225,255,.75)');arc(0,0,13,3.4,4.5,4,'#fff')},
  net(){limb([[-18,18],[-2,2]],5,'#ffd35c',3);arc(6,-6,13,0,TAU,7);arc(6,-6,13,0,TAU,3,'#8ed1ff');el(6,-6,10,10,'rgba(190,240,255,.55)',0)},
  bed(){rr(-28,-2,56,16,5,'#8a5a3b');rr(-26,-12,18,12,5,'#fff');rr(-10,-10,36,14,5,'#4bb8ff');path('M-26 14 L-26 21 M26 14 L26 21',null,5);text('z',16,-22,20,'#fff','center',5);text('z',27,-32,14,'#fff','center',4)},
  lock(){path('M-10 -4 L-10 -13 C-10 -26 10 -26 10 -13 L10 -4',null,8);path('M-10 -4 L-10 -13 C-10 -26 10 -26 10 -13 L10 -4',null,3.5,'#cfd8e6');rr(-17,-5,34,26,6,'#ffc928');el(0,6,4.5,4.5,INK,0);path('M0 6 L0 14',null,4)},
  book(){path('M0 -14 C-10 -22 -22 -20 -28 -16 L-28 16 C-20 12 -10 12 0 18 C10 12 20 12 28 16 L28 -16 C22 -20 10 -22 0 -14Z','#fff');path('M0 -14 L0 18',null,3);at(-14,-2,.32,.32,0,()=>FF.tomate(0));path('M8 -6 L20 -9 M8 2 L20 -1',null,3,'#8a9bb5')},
  gear(){for(let i=0;i<8;i++)at(0,0,1,1,i*TAU/8,()=>rr(-5,-24,10,12,2,'#cfd8e6',3));el(0,0,16,16,'#cfd8e6');el(0,0,6.5,6.5,'#5b6b8c',3)},
  gast(){at(0,30,.42,.42,0,()=>guest('katze',1,{happy:1}))},
  left(){path('M10 -17 L-17 0 L10 17Z','#fff')},
  ok(){path('M-14 1 L-4 12 L16 -12',null,15);path('M-14 1 L-4 12 L16 -12',null,8,'#fff')},
  x(){path('M-11 -11 L11 11 M11 -11 L-11 11',null,15);path('M-11 -11 L11 11 M11 -11 L-11 11',null,8,'#fff')},
  right(){path('M-10 -15 L16 0 L-10 15Z','#fff')},
  again(){arc(0,0,13,-.6,4.4,12);arc(0,0,13,-.6,4.4,5.5,'#fff');path('M4 -18 L20 -12 L7 0Z','#fff',3)},
  spk(){path('M-18 -7 L-8 -7 L4 -17 L4 17 L-8 7 L-18 7Z','#fff',3);arc(5,0,9,-.8,.8,4,'#fff');arc(5,0,16,-.8,.8,4,'#fff')},
  hand(){path('M-6 24 C-18 10 -20 4 -16 1 C-12 -1 -9 4 -7 7 L-7 -18 C-7 -25 2 -25 2 -18 L2 -4 C6 -8 10 -6 11 -3 C15 -6 19 -3 19 1 C22 0 24 3 23 8 C22 16 20 20 17 24Z','#ffe3c4')},
  dive(){at(0,2,.42,.42,.25,()=>flitzSwim(1.2,{gun:0}))},
  cook(){path('M-26 -4 L26 -4 L22 18 C12 23 -12 23 -22 18Z','#7f8fae');path('M-32 2 L-25 2 M25 2 L32 2',null,6);el(0,-5,26,6,'#ff5a45');path('M-8 -16 C-14 -24 -2 -26 -8 -33 M8 -16 C2 -24 14 -26 8 -33',null,3.5,'#fff')},
  shop(){path('M-24 -4 L-20 20 L20 20 L24 -4Z','#ffe3ad');path('M-28 -18 L28 -18 L24 -2 C16 6 10 -2 8 -2 C2 6 -2 6 -8 -2 C-14 6 -20 4 -24 -2Z','#ff5d6c');rr(-7,4,14,16,2,'#8a5a3b',3)},
  dice(){at(0,0,1,1,.15,()=>{rr(-19,-19,38,38,9,'#fff');[[-9,-9],[9,9],[0,0],[9,-9],[-9,9]].forEach(([x,y])=>el(x,y,3.8,3.8,'#ff4d5e',0))})},
  star(){star(0,1,22,'#ffc928',3.5)},
  hat(){at(0,18,.85,.85,0,HATS.pirat)},
  tower(){path('M-11 22 L-7 -12 L7 -12 L11 22Z','#fff');path('M-9 8 L9 2 M-8 -2 L8 -8',null,5,'#ff4d5e');rr(-9,-22,18,10,2,'#ffe14d',3);path('M-11 -22 L0 -31 L11 -22Z','#ff4d5e',3)},
  air(){el(0,0,20,20,'#8fe3ff');text('O₂',0,1,17,INK)},
  music(){path('M-8 14 L-8 -14 L14 -19 L14 9',null,8);path('M-8 14 L-8 -14 L14 -19 L14 9',null,3.5,'#fff');el(-13,14,8,6,'#fff',3);el(9,9,8,6,'#fff',3)},
  chest(){rr(-26,-4,52,26,4,'#b9753a');path('M-26 -4 C-26 -26 26 -26 26 -4Z','#d18a42');rr(-6,-10,12,14,3,'#ffc928',3);path('M-26 8 L26 8',null,3)}
};
const iconSpr=id=>spr('ic_'+id,84,84,ICON[id]);
