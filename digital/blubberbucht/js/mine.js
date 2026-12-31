// Extended: Höhlenabenteuer mit Mats, dem Maulwurf. Edelsteine abhacken, Hindernisse, Schatz am Ende
'use strict';
// ---------- Bilder ----------
const GEM=[null,{p:4,f:['#e6f8ff','#9adcff','#5fb0ea']},{p:6,f:['#ecd2ff','#b57bf2','#7a45c9']},{p:9,f:['#c6fbd0','#4fd18b','#1f9a5c']},{p:13,f:['#bcd8ff','#4b8bff','#2a55c9']},{p:18,f:['#ffc4ca','#ff4d5e','#b81f3c']},{p:36,f:['#ffffff','#ffe58a','#ff9be0']}];
const GP=[null,'M-13 22 L-17 -12 L0 -26 L17 -12 L13 22Z|M-17 -12 L-4 -8 L-3 22 M-4 -8 L0 -26 M-4 -8 L17 -12',
 'M-22 20 L-26 -4 L-14 -14 L-8 2 L-8 -18 L4 -28 L14 -16 L12 4 L20 -6 L28 4 L22 20Z|M-8 2 L-6 20 M12 4 L10 20 M4 -28 L2 20',
 'M-12 -24 L12 -24 L23 -13 L23 13 L12 24 L-12 24 L-23 13 L-23 -13Z|M-7 -13 L7 -13 L13 -7 L13 7 L7 13 L-7 13 L-13 7 L-13 -7Z',
 'M0 -28 C10 -14 21 -4 21 7 C21 20 11 26 0 26 C-11 26 -21 20 -21 7 C-21 -4 -10 -14 0 -28Z|M0 -28 L-8 8 L0 26 L8 8Z M-21 7 L-8 8 M21 7 L8 8',
 'M0 24 L-25 -3 L-17 -20 L-7 -22 L0 -13 L7 -22 L17 -20 L25 -3Z|M-25 -3 L-8 -4 L0 -13 L8 -4 L25 -3 M-8 -4 L0 24 L8 -4',
 'M0 26 L-28 -6 L-16 -22 L16 -22 L28 -6Z|M-28 -6 L28 -6 M-16 -22 L-9 -6 L0 26 L9 -6 L16 -22 M-9 -6 L0 -22 L9 -6'];
const gemDraw=k=>{const[a,b]=GP[k].split('|'),f=GEM[k].f;path(a,lg(-18,-26,16,26,...f));path(b,null,2.2,'rgba(255,255,255,.75)');path(a,null,3.5);star(-10,-14,5,'#fff',0)};
const gemSpr=k=>spr('gem'+k,68,68,()=>gemDraw(k));
const gs=g=>g==='m'?iconSpr('metall'):gemSpr(+g), gPreis=g=>Math.round(GEM[g].p*(1+.1*mb('regal'))); // 'm' = Metall
const hacke=(lv,s=1)=>at(0,0,s,s,0,()=>{const f=['#b08a5a','#a9b6c9','#ffb35c','#7ddcff','#c77dff','#ffd23f'][clamp(lv,0,5)];limb([[0,46],[0,-22]],8,'#a86f3c',4);path('M-44 -8 C-34 -34 -14 -40 0 -40 C14 -40 34 -34 44 -8 C28 -22 14 -24 0 -24 C-14 -24 -28 -22 -44 -8Z',f,4);rr(-9,-42,18,20,5,'#6b7a99',3.5);if(lv>1)star(0,-32,6,'#fff',0)});
HATS.helm=()=>{path('M-31 6 C-32 -30 32 -30 31 6 C18 0 -18 0 -31 6Z','#ffc928',4);path('M-35 7 C-16 -1 20 -1 42 8 C20 12 -16 11 -35 7Z','#ff9d3c',3.5);el(12,-13,9,9,'#fff6b0',3.5);el(12,-13,4,4,'#fff',0)};
ICON.hacke=()=>at(0,2,.62,.62,.6,()=>hacke(1));ICON.gem=()=>at(0,2,.86,.86,0,()=>gemDraw(4));ICON.key=()=>at(0,0,1,1,0,()=>{poly([[0,-24],[17,0],[0,24],[-17,0]],'#7dffea',3.5);path('M0 -24 L0 24 M-17 0 L17 0',null,2.2,'#fff')});
ICON.raus=()=>{path('M-22 22 L-22 -4 C-22 -28 22 -28 22 -4 L22 22Z','#8d9aa8');path('M-12 22 L-12 -2 C-12 -16 12 -16 12 -2 L12 22Z','#bff0ff',3);path('M-2 8 L-24 8 M-15 -1 L-25 8 L-15 17',null,10);path('M-2 8 L-24 8 M-15 -1 L-25 8 L-15 17',null,5,'#ffd23f')};
ICON.mond=()=>{path('M8 -20 C-14 -20 -22 2 -10 14 C0 24 16 20 20 8 C4 14 -6 -4 8 -20Z','#ffe9a0')};
FACE.m=[2,-94,.95];
NPC.m=(t,o)=>{ // Mats, Maulwurf mit Grubenhelm
  for(const s of[-1,1]){el(s*17,-6,17,8,'#c98a72');}
  path('M-40 -12 C-48 -70 -26 -92 0 -92 C26 -92 48 -70 40 -12 C28 2 -28 2 -40 -12Z','#6a5468');path('M-24 -14 C-28 -52 -14 -62 0 -62 C14 -62 28 -52 24 -14 C14 -4 -14 -4 -24 -14Z','#a58b9d',0);
  path('M-26 -70 L-20 -10 M26 -70 L20 -10',null,9);path('M-26 -70 L-20 -10 M26 -70 L20 -10',null,5,'#4bb8ff');rr(-24,-34,48,32,8,'#4bb8ff',3.5);el(-18,-32,3,3,'#ffc928',2);el(18,-32,3,3,'#ffc928',2);
  for(const s of[-1,1]){const w=sin(t*2+s)*4;limb([[s*36,-62],[s*52,-46+w]],13,'#6a5468');at(s*56,-40+w,1,1,s*-.3,()=>{path('M-13 -6 C-16 10 16 10 13 -6 C8 -12 -8 -12 -13 -6Z','#ffb9a8');path('M-9 4 L-11 13 M-3 6 L-3 15 M4 6 L5 15 M10 3 L13 12',null,4.5);path('M-9 4 L-11 12 M-3 6 L-3 14 M4 6 L5 14 M10 3 L13 11',null,2,'#fff')})}
  at(0,-104,1,1,sin(t*1.6)*.04,()=>{el(0,0,33,29,'#6a5468');el(4,10,21,14,'#a58b9d',0);eye(-9,-6,6,{bl:blink(t,2)});eye(15,-6,6,{bl:blink(t,2)});arc(-9,-6,11,0,TAU,3,'#ffc928');arc(15,-6,11,0,TAU,3,'#ffc928');path('M2 -7 L5 -7',null,3,'#ffc928');el(6,7,9,7,'#ff8a94',3.5);el(3,5,3,2,'#fff',0);smile(6,17,7,o.talk);path('M22 8 L36 5 M22 12 L36 13 M-10 9 L-24 7 M-10 13 L-23 15',null,1.8);at(0,-20,1,1,0,HATS.helm)})};
function drache(t,o={}){ // Funki, Drachenbaby, Blick nach rechts
  const w=sin(t*8);at(-6,-14,1,1,-.3+w*.35,()=>path('M0 0 C-12 -30 -34 -34 -42 -26 C-34 -22 -36 -14 -30 -12 C-24 -14 -20 -4 0 6Z','#ffb35c'));limb([[-18,8],[-40,10],[-50,-4+w*4]],9,'#5fd6a8');path('M-56 -2 L-50 -16 L-42 -2Z','#ffb35c',3);
  el(0,4,25,20,'#5fd6a8');el(6,9,15,12,'#d8ffe9',0);limb([[-6,20],[-8,28]],8,'#5fd6a8');limb([[12,20],[13,28]],8,'#5fd6a8');at(22,-18,1,1,w*.04,()=>{path('M-12 -16 L-16 -32 L-3 -20Z M4 -19 L8 -34 L15 -17Z','#ffb35c',3);el(0,0,23,20,'#5fd6a8');el(12,7,13,9,'#8ff0c8',0);eye(3,-4,7.5,{bl:blink(t,1)});eye(17,-4,6.5,{bl:blink(t,1)});smile(12,8,5,o.talk||.3);blush(-6,6,5)});path('M-4 -14 L-10 -24 L-16 -10Z','#ffb35c',2.5)}
const TREAS=[null,()=>{path('M4 32 C-34 32 -38 -30 4 -32 C40 -32 42 18 10 18 C-12 18 -14 -14 6 -14 C20 -14 20 4 8 4',null,24);path('M4 32 C-34 32 -38 -30 4 -32 C40 -32 42 18 10 18 C-12 18 -14 -14 6 -14 C20 -14 20 4 8 4',null,16,'#e0a86a');path('M-22 -14 L-8 -8 M-26 4 L-12 4 M-16 24 L-6 12 M6 -38 L6 -24 M28 -22 L18 -12 M34 4 L22 2',null,3,'#a86f3c')},
 ()=>{path('M-20 -34 C-2 -42 22 -34 24 -20 C26 8 8 24 -12 40 C-16 18 -34 -10 -20 -34Z','#fff6de',4.5);path('M-20 -34 C-2 -42 22 -34 24 -20 C12 -12 -10 -14 -25 -20Z','#e8c79a',3.5);path('M-8 -4 C-6 8 -6 18 -8 26',null,4,'#e6d5ae')},
 ()=>{path('M0 38 C-52 4 -38 -36 -14 -32 C-6 -30 0 -22 0 -18 C0 -22 6 -30 14 -32 C38 -36 52 4 0 38Z',lg(-20,-30,20,36,'#f2fdff','#9adcff','#5a9ee6'),4.5);path('M-16 -20 L-4 2 L0 34 M16 -20 L4 2 M-30 -2 L-4 2 L4 2 L30 -2',null,2.5,'rgba(255,255,255,.85)');star(-14,-12,7,'#fff',0)},
 ()=>{path('M-38 26 L-44 -22 L-20 0 L0 -34 L20 0 L44 -22 L38 26Z','#ffc928',4.5);rr(-40,20,80,14,5,'#ff9d3c',4);for(const[x,y,k]of[[0,8,'#ff4d5e'],[-24,12,'#4b8bff'],[24,12,'#4fd18b']])el(x,y,6,7,k,3);el(0,-36,6,6,'#ff4d5e',3);el(-44,-24,5,5,'#fff',3);el(44,-24,5,5,'#fff',3)},
 ()=>{path('M0 -40 C26 -40 34 0 34 10 C34 30 18 40 0 40 C-18 40 -34 30 -34 10 C-34 0 -26 -40 0 -40Z',lg(-20,-40,20,40,'#b8ffe0','#5fd6a8','#2f9f86'),4.5);for(const[x,y,r]of[[-12,-14,7],[12,-4,8],[-14,16,8],[10,22,6],[4,-26,5]])el(x,y,r,r*.9,'#ffb35c',2.5)}];
const treSpr=k=>spr('tre'+k,110,110,TREAS[k]);
// ---------- Höhlen und Ausrüstung: hier lässt sich alles leicht ändern ----------
const HOEHLE=[null,
 {w:3500,bg:['#7a6aa8','#3d3468'],rk:['#a08fb8','#6d5d8c'],rim:'#c9b8e6',gem:[[1,7],[2,2]],n:12,wand:1,stein:0,bat:2,dorn:3,tor:0},
 {w:4200,bg:['#4f7fa0','#234a6b'],rk:['#7f9ab0','#4b6a86'],rim:'#a9cbe0',gem:[[2,6],[1,3],[3,2]],n:14,wand:2,stein:4,bat:3,dorn:4,tor:1},
 {w:4900,bg:['#8fd0ee','#3a7fb8'],rk:['#d8f1fb','#86bfe0'],rim:'#ffffff',gem:[[3,7],[2,3],[4,2]],n:16,wand:3,stein:7,bat:5,dorn:5,tor:1},
 {w:5500,bg:['#2f3f7f','#12183f'],rk:['#4d5aa0','#2a3270'],rim:'#7ad7ff',gem:[[4,7],[3,3],[5,2]],n:18,wand:4,stein:7,bat:6,dorn:6,tor:1,dark:1},
 {w:6100,bg:['#8a3f4f','#3a1a35'],rk:['#7a4a58','#43263a'],rim:'#ff9d5c',gem:[[5,7],[4,3],[6,3]],n:20,wand:4,stein:8,bat:7,dorn:6,tor:1,gey:6}];
const MG={ // Preis: c Münzen, g Edelsteine
 hacke:[{c:30},{c:120,g:{1:6}},{c:260,g:{2:8}},{c:450,g:{3:9}},{c:700,g:{4:10}}],
 helm:[{c:80,g:{1:4}},{c:200,g:{2:5}},{c:420,g:{3:4,4:3}}],
 luft:[{c:90,g:{1:4}},{c:220,g:{2:4,3:2}},{c:450,g:{4:5}}],
 knall:[{c:100,g:{1:5}},{c:240,g:{3:4}},{c:480,g:{4:4,5:3}}]};
const MZEIT=1200; // Sekunden Spielzeit, ab denen Mats auftaucht (20 Minuten)
const mineReady=()=>{const s=G.save;return!s.mine.on&&s.ch>=3&&(s.sec>=MZEIT||s.ch>=8||s.done)};
const caveOpen=k=>G.save.mine.hacke>=k, caveToday=k=>G.save.mine.day[k]===G.save.day;
// ---------- Die Höhle ----------
const Cave={
  pausedByDialog:true,k:1,
  enter(){const s=G.save,m=s.mine,C=this.C=HOEHLE[this.k],R=Math.random,w=C.w,H=this.H=1300;Snd.setTheme(this.k===3||this.k===4?'deep':'boss2');this.p=new Parts();Dialog.clear();
    m.day[this.k]=s.day;m.runs++;Save.now();const won=Math.min(4,m.won[this.k]||0);
    const a1=rnd(TAU),a2=rnd(TAU),a3=rnd(TAU),soft=x=>ease(clamp((x-250)/400,0,1))*ease(clamp((w-520-x)/300,0,1));
    this.mid=x=>650+(sin(x*.0019+a1)*150+sin(x*.0047+a2)*55)*soft(x);this.half=x=>clamp(205+sin(x*.0031+a3)*62,142,270)+(1-soft(x))*70;
    // Plätze entlang des Gangs verteilen
    const slots=[];for(let x=640;x<w-760;x+=215)slots.push(x+rnd(-30,30));this.sch=[];this.bell=[];const frei=[];
    slots.forEach((x,i)=>{if(i%5===2){this.bell.push({x,w:98});this.sch.push({x,d:-1,w:98,h:190})}else frei.push(x)});
    if(!this.bell.length||this.bell[this.bell.length-1].x<w-1250){const x=w-960;this.bell.push({x,w:98});this.sch.push({x,d:-1,w:98,h:190});for(let i=frei.length;i--;)if(Math.abs(frei[i]-x)<170)frei.splice(i,1)}
    const tx=C.tor?frei.reduce((a,b)=>Math.abs(b-w*.66)<Math.abs(a-w*.66)?b:a):0;let F=frei.filter(x=>x!==tx);
    const near=F.filter(x=>x<tx-300&&x>800);const kx=C.tor?pick(near):0;F=F.filter(x=>x!==kx);
    // Schächte mit Extra-Edelsteinen
    const S=shuffle(F).slice(0,1+Math.ceil(this.k*.8));S.forEach(x=>this.sch.push({x,d:1,w:120,h:210}));if(kx)this.sch.push({x:kx,d:1,w:130,h:250});F=F.filter(x=>!S.includes(x));
    const bump=(q,x)=>ease(clamp((q.w-Math.abs(x-q.x))/52,0,1))*q.h;
    this.floor=x=>{let y=this.mid(x)+this.half(x);for(const q of this.sch)if(q.d>0&&Math.abs(x-q.x)<q.w)y+=bump(q,x);return y+sin(x*.05)*5};
    this.ceil=x=>{let y=this.mid(x)-this.half(x);for(const q of this.sch)if(q.d<0&&Math.abs(x-q.x)<q.w)y-=bump(q,x);return y+sin(x*.043+2)*5};
    for(const b of this.bell)b.y=this.ceil(b.x)+112;
    // Geröllwände und Tor
    this.walls=[];shuffle(F).slice(0,C.wand).forEach(x=>{const hp=5+this.k;this.walls.push({k:'wand',x,y:this.mid(x),hp,max:hp,on:true,r:62,sd:R()*99})});F=F.filter(x=>!this.walls.some(q=>q.x===x));
    this.tor=C.tor?{x:tx,o:0}:null;this.key=false;
    // Edelsteine
    this.rocks=[];const art=()=>{let q=R()*C.gem.reduce((a,b)=>a+b[1],0);for(const[g,n]of C.gem){q-=n;if(q<=0)return g}return C.gem[0][0]};
    const rock=(x,side,g=art())=>{const hp=clamp(4+Math.ceil((g-m.hacke)*.8),3,7);this.rocks.push({k:'gem',g,x,side,y:side>0?this.floor(x)-20:this.ceil(x)+20,hp,max:hp,on:true,r:44,sd:R()*99,rot:rnd(-.2,.2)})};
    for(const x of S){rock(x-38,1);rock(x+42,1)}
    if(kx)this.rocks.push({k:'key',x:kx,side:1,y:this.floor(kx)-22,hp:3,max:3,on:true,r:46,sd:3,rot:0});
    let n=C.n-this.rocks.length+(C.tor?1:0),tries=0;while(n>0&&tries++<200){const x=rnd(480,w-640),side=R()<.62?1:-1;if(this.rocks.some(q=>Math.abs(q.x-x)<105&&q.side===side)||this.walls.some(q=>Math.abs(q.x-x)<120)||C.tor&&Math.abs(tx-x)<130||this.sch.some(q=>Math.abs(q.x-x)<q.w+30&&(q.d>0)===(side>0)))continue;rock(x,side);n--}
    // Metall für Bodos Möbel
    if(s.haus.on){let e=2+Math.floor(this.k/2),tr=0;while(e>0&&tr++<150){const x=rnd(520,w-640),side=R()<.7?1:-1;if(this.rocks.some(q=>Math.abs(q.x-x)<92&&q.side===side)||this.walls.some(q=>Math.abs(q.x-x)<120)||C.tor&&Math.abs(tx-x)<130||this.sch.some(q=>Math.abs(q.x-x)<q.w+30&&(q.d>0)===(side>0)))continue;this.rocks.push({k:'erz',g:0,x,side,y:side>0?this.floor(x)-20:this.ceil(x)+20,hp:3,max:3,on:true,r:44,sd:R()*99,rot:rnd(-.2,.2)});e--}}
    this.rocks.sort((a,b)=>a.x-b.x);
    // Hindernisse (nach jedem geschafften Besuch etwas mehr)
    const ok=(x,d=150)=>x>620&&x<w-560&&!this.walls.some(q=>Math.abs(q.x-x)<d)&&!this.bell.some(q=>Math.abs(q.x-x)<150)&&!(C.tor&&Math.abs(tx-x)<d),spot=d=>{for(let i=0;i<40;i++){const x=rnd(700,w-650);if(ok(x,d))return x}return w*.5};
    this.dorn=[];for(let i=0;i<C.dorn+Math.floor(won/2);i++){const x=spot(130),side=R()<.7?1:-1;if(this.rocks.some(q=>Math.abs(q.x-x)<85)||this.sch.some(q=>Math.abs(q.x-x)<q.w+20))continue;this.dorn.push({x,side,y:side>0?this.floor(x)-10:this.ceil(x)+10})}
    this.stein=[];for(let i=0;i<(C.stein?C.stein+Math.floor(won/2):0);i++)this.stein.push({x:spot(110),st:0,t:0,y:0,sd:R()*9});
    this.bat=[];for(let i=0;i<C.bat+Math.floor(won/2);i++){const x=spot(140);this.bat.push({x,x0:x,y:this.mid(x),p:R()*9,a:.55+R()*.35,st:'fly',t:0,r:30,k:'bat'})}
    this.gey=[];for(let i=0;i<(C.gey||0);i++){const x=spot(140);if(!this.rocks.some(q=>Math.abs(q.x-x)<90))this.gey.push({x,y:this.floor(x),p:R()*5})}
    this.chest={k:'chest',x:w-300,y:this.floor(w-300)-10,on:true,o:0,r:70};
    this.dec=[];for(let x=300;x<w-60;x+=60+R()*110)this.dec.push({x,side:R()<.5?1:-1,k:Math.floor(R()*3),s:.6+R()*.7,g:pick(C.gem)[0]});
    this.x=150;this.y=this.mid(150);this.vx=140;this.vy=0;this.rot=0;this.face=1;this.max=44+AIR[s.up.air-1]*.22+m.luft*14+4*mb('bett');this.air=this.max;this.inv=0;this.got={};this.shots=[];this.bombs=[];this.kn=m.knall?m.knall+1:0;this.fly=[];this.ziel=null;this.steer=false;this.ht=0;this.sw=9;this.flash=0;this.t=0;this.st='go';this.frag=false;this.warn=false;this.cd=0;this.sch2=0;this.resv=false;this.fund=null;this.torS=false;this.torT=0;this.cs=false;this.banked=false;this.coins=0;this.dr=m.dr?{x:this.x-70,y:this.y-40,p:0}:null;
    this.cam(1);Dialog.tip('h_hack',{once:1})},
  leave(){Dialog.clear();Save.now()},
  resize(){},
  light(){return 250+G.save.mine.helm*65},
  cam(k){const w=this.C.w,tx=clamp(this.x-G.W/2+this.face*60,0,Math.max(0,w-G.W)),ty=clamp(this.y-G.H/2,0,Math.max(0,this.H-G.H));this.camX=lerp(this.camX||0,tx,k);this.camY=lerp(this.camY||0,ty,k);if(k===1){this.camX=tx;this.camY=ty}},
  mineable(){return[...this.rocks.filter(q=>q.on),...this.walls.filter(q=>q.on)].concat(this.chest.on?[this.chest]:[])},
  down(x,y){if(this.st!=='go'||this.frag)return;const wx=x+this.camX,wy=y+this.camY;let b=null,bd=52;
    for(const q of this.mineable()){const dx=Math.abs(q.x-wx),d=q.k==='wand'?(wy>this.ceil(q.x)-20&&wy<this.floor(q.x)+20?dx-50:999):hyp(q.x-wx,q.y-wy)-q.r*.5;if(d<bd){bd=d;b=q}}
    let f=null,fd=78;for(const q of this.bat)if(q.st==='fly'){const d=hyp(q.x-wx,q.y-wy);if(d<fd){fd=d;f=q}}
    if(f&&(!b||fd<40)){this.shoot(f);return}
    if(b){if(this.ziel===b&&this.sw>.13)this.schlag=true;this.ziel=b;this.steer=false}else{this.steer=true;this.ziel=null}},
  up(){this.steer=false},
  hackBtn(){if(this.ziel&&this.ziel.on){if(this.sw>.13)this.schlag=true;return}const L=this.mineable().filter(q=>q.k!=='chest').sort((a,b)=>hyp(a.x-this.x,a.y-this.y)-hyp(b.x-this.x,b.y-this.y));const q=L[0];if(q&&hyp(q.x-this.x,q.y-this.y)<620){this.ziel=q;this.steer=false}else{this.sw=0;Snd.sfx('shoot',.6)}},
  shoot(f){if(this.cd>0)return;this.cd=.35;const a=Math.atan2(f.y-this.y,f.x-this.x);this.face=cos(a)<0?-1:1;this.shots.push({x:this.x+cos(a)*46,y:this.y+sin(a)*36,vx:cos(a)*640,vy:sin(a)*640,l:1.1,tg:f});Snd.sfx('shoot')},
  knall(){if(this.kn<1||this.st!=='go')return;this.kn--;this.bombs.push({x:this.x,y:this.y+30,t:1.25});Snd.sfx('tick')},
  boom(b){Snd.sfx('splash');Snd.sfx('fan');this.p.burst(b.x,b.y,46,'bub','#fff',620,{life:1.1});this.p.burst(b.x,b.y,20,'star',CONF,420);this.shake=.35;for(const q of[...this.rocks,...this.walls])if(q.on&&Math.abs(q.x-b.x)<270&&(q.k==='wand'||Math.abs(q.y-b.y)<300)){q.hp=0;this.break(q)}for(const f of this.bat)if(f.st==='fly'&&hyp(f.x-b.x,f.y-b.y)<300){f.st='trap';f.t=0}for(const f of this.stein)if(Math.abs(f.x-b.x)<270)f.st=3,f.t=99},
  hurt(n,fx,fy){if(this.inv>0||this.st!=='go')return;if(has('schutz')&&!(this.sch2>0)){this.sch2=20;this.inv=1.1;Snd.sfx('pop',.7);this.p.burst(this.x,this.y,22,'bub','#fff',260);return}this.inv=1.5;this.air=Math.max(1,this.air-n*(1-.22*G.save.mine.helm));this.vx+=fx||0;this.vy+=fy||0;this.flash=.35;this.ziel=null;Snd.sfx('ouch')},
  hit(q){this.sw=0;this.ht=.4;q.hp--;q.w=.25;const y=q.k==='wand'?this.y:q.y;Snd.sfx('chop',rnd(.9,1.2));Snd.sfx('tick',1.6+Math.random()*.5);this.p.burst(q.k==='wand'?q.x-Math.sign(q.x-this.x)*40:q.x,y,8,'dot',[this.C.rk[0],this.C.rk[1],q.g?GEM[q.g].f[1]:'#fff'],230,{g:400});if(q.hp<=0)this.break(q)},
  add(g,n,x,y){this.got[g]=(this.got[g]||0)+n;for(let i=0;i<n;i++)this.fly.push({s:gs(g),x:x-this.camX+i*18,y:y-this.camY,t:-i*.13})},
  break(q){q.on=false;if(this.ziel===q)this.ziel=null;const x=q.x,y=q.k==='wand'?this.mid(q.x):q.y;this.p.burst(x,y,q.k==='wand'?26:14,'dot',this.C.rk,300,{g:420,r:rnd(6,12),life:.9});
    if(q.k==='gem'){const n=Math.random()<.16?2:1;this.add(q.g,n,x,y-q.side*20);Snd.sfx('get');if(n>1)Snd.sfx('good');this.p.burst(x,y,9,'star',GEM[q.g].f[1],220)}
    if(q.k==='erz'){this.add('m',Math.random()<.35?2:1,x,y-q.side*20);Snd.sfx('ding',.8)}
    if(q.k==='key'){this.key=true;this.fly.push({s:iconSpr('key'),x:x-this.camX,y:y-this.camY,t:0});Snd.sfx('win');this.p.burst(x,y,16,'star','#7dffea',260);Dialog.tip('h_key')}
    if(q.k==='wand'){Snd.sfx('hit',.6);for(let i=0;i<2;i++)if(Math.random()<.55)this.add(this.C.gem[0][0],1,x,y)}},
  open(){const s=G.save,m=s.mine,k=this.k;this.chest.on=false;this.st='schatz';this.et=0;this.steer=false;this.ziel=null;Dialog.clear();Snd.sfx('fan');burstScreen();this.p.burst(this.chest.x,this.chest.y-40,34,'star',['#ffe14d','#fff6cf',...GEM[k].f],380);
    this.coins=20+k*15+s.ch*2;const g=this.C.gem;this.add(g[0][0],2,this.chest.x-30,this.chest.y-60);this.add(g[g.length-1][0],1,this.chest.x+30,this.chest.y-60);if(s.ch>=4||s.done){s.shells+=2;this.shell=2}else this.shell=0;
    m.won[k]=(m.won[k]||0)+1;if(!m.tre[k]){m.tre[k]=1;this.fund=k}this.bank()},
  bank(){const s=G.save;if(this.banked)return;s.coins+=this.coins;for(const g in this.got)if(g==='m')s.haus.metall+=this.got[g];else s.mine.gems[g]=(s.mine.gems[g]||0)+this.got[g];Save.now();this.banked=true},
  raus(){this.st='raus';this.et=0;this.steer=false;this.ziel=null;this.frag=false;Dialog.clear();Snd.sfx('air');this.bank()},
  solid(o,r,ox){const f=this.floor(o.x)-r,q=this.ceil(o.x)+r;if(o.y>f){if(o.y-f>14&&ox!==undefined&&this.floor(ox)-r>=o.y-2){o.x=ox;o.vx*=-.2}else{o.y=f;if(o.vy>0)o.vy*=-.2}}if(o.y<q){if(q-o.y>14&&ox!==undefined&&this.ceil(ox)+r<=o.y+2){o.x=ox;o.vx*=-.2}else{o.y=q;if(o.vy<0)o.vy*=-.2}}
    for(const w of this.walls)if(w.on&&Math.abs(o.x-w.x)<w.r+r*.5){const d=(ox??o.x)<w.x?-1:1;o.x=w.x+d*(w.r+r*.5);if(o.vx*d<0)o.vx=0}
    if(this.tor&&this.tor.o<.8&&Math.abs(o.x-this.tor.x)<44+r*.5){const d=(ox??o.x)<this.tor.x?-1:1;o.x=this.tor.x+d*(44+r*.5);if(o.vx*d<0)o.vx=0}},
  upd(dt){const s=G.save,C=this.C;this.t+=dt;this.p.upd(dt);this.flash=Math.max(0,this.flash-dt);this.shake=Math.max(0,(this.shake||0)-dt);this.sw+=dt;
    for(const f of this.fly)f.t+=dt*1.7;this.fly=this.fly.filter(f=>{if(f.t>=1){Snd.sfx('coin',1.2);this.bagT=G.t;return false}return true});
    if(this.st==='raus'){this.et+=dt;this.y-=(60+this.et*160)*dt;this.x-=260*dt;this.x=Math.max(60,this.x);this.y=Math.max(this.ceil(this.x)+70,this.y);this.cam(1-Math.pow(.01,dt));if(this.et>1.7){this.st='res';this.resT=G.t;if(this.air<=0)Dialog.tip('h_raus')}return}
    if(this.st==='schatz'){this.et+=dt;this.chest.o=Math.min(1,this.et*3);this.cam(1-Math.pow(.01,dt));if(this.et>1.6){this.st='res';this.resT=G.t;if(this.fund)Snd.say('h_fund');else Dialog.quick('l1')}return}
    if(this.st==='res'||this.frag)return;
    // Luft
    const B=this.bell.find(b=>Math.abs(b.x-this.x)<b.w-14&&this.y<b.y+74);this.inB=!!B;if(B){this.air=Math.min(this.max,this.air+dt*42);if(this.air>=this.max&&!B.ok){B.ok=1;Snd.sfx('good')}if(this.y<b0(B)){this.y=lerp(this.y,b0(B),Math.min(1,dt*8));this.vy=Math.max(0,this.vy)}if(Math.random()<dt*6)Snd.sfx('air',1.2)}else if(this.x>330)this.air-=dt;
    if(this.air<this.max*.28&&!this.warn){this.warn=true;Dialog.tip('h_knapp')}if(this.air>this.max*.6)this.warn=false;
    if(this.air<=0&&has('reserve')&&!this.resv){this.resv=true;this.air=this.max*.45;this.warn=false;Snd.sfx('air');Dialog.clear();Dialog.tip('t_resv')}if(this.sch2>0&&(this.sch2-=dt)<=0)Snd.sfx('trap',1.2);
    if(this.air<=0){this.raus();return}
    // Schwimmen und Hacken
    this.inv-=dt;this.cd-=dt;this.ht-=dt;const sp=SPEED[s.up.fin-1]*.94*(1+.04*mb('kamin'));let ax=0,ay=0,want=false;
    if(this.steer&&G.ptr.down){const dx=G.ptr.x+this.camX-this.x,dy=G.ptr.y+this.camY-this.y,d=hyp(dx,dy);if(d>26){const k=Math.min(1,d/130);ax=dx/d*k;ay=dy/d*k;want=true}}
    else if(this.ziel){const q=this.ziel;if(!q.on)this.ziel=null;else{const wall=q.k==='wand',ty=wall?clamp(this.y,this.ceil(q.x)+60,this.floor(q.x)-60):q.y-(q.side||1)*58,tx=wall?q.x+(this.x<q.x?-1:1)*96:q.x-(q.side===-1?0:clamp(q.x-this.x,-46,46)),dx=tx-this.x,dy=ty-this.y,d=hyp(dx,dy),da=wall?Math.abs(q.x-this.x):hyp(q.x-this.x,q.y-this.y);
        if(q.k==='chest'){if(da<130){this.open();return}}
        if(da<(wall?112:98)){this.face=q.x<this.x-4?-1:q.x>this.x+4?1:this.face;if(this.ht<=0||this.schlag){this.hit(q)}this.schlag=false;if(d>14){ax=dx/d*.35;ay=dy/d*.35;want=true}}else{ax=dx/d;ay=dy/d;want=true}}}
    this.schlag=false;const acc=want?5.5:2.6;this.vx+=(ax*sp-this.vx)*Math.min(1,acc*dt);this.vy+=(ay*sp-this.vy)*Math.min(1,acc*dt);const ox=this.x;this.x+=this.vx*dt;this.y+=(this.vy+sin(G.t*2)*6)*dt;this.x=clamp(this.x,60,C.w-110);this.solid(this,34,ox);
    if(!this.ziel&&Math.abs(this.vx)>24)this.face=this.vx<0?-1:1;this.rot=lerp(this.rot,clamp(Math.atan2(this.vy,Math.abs(this.vx)+40),-1.1,1.1),Math.min(1,dt*6));this.sp=hyp(this.vx,this.vy);if(Math.random()<dt*1.6)this.p.add({x:this.x+this.face*60,y:this.y-20,vy:-80,k:'bub',r:rnd(4,8),life:1.1});this.cam(1-Math.pow(.004,dt));
    if(Math.abs(this.chest.x-this.x)<96&&this.chest.y-this.y<330){this.open();return}
    // Tor
    const T=this.tor;if(T){const d=Math.abs(T.x-this.x);if(T.op){T.o=Math.min(1,T.o+dt*.9)}else if(d<170){if(this.key){T.op=true;Snd.sfx('win');Snd.sfx('door');this.shake=.4}else if(G.t>(this.torT||0)){this.torT=G.t+14;this.torS=true;Dialog.tip('h_tor')}}}
    // Hinweise beim ersten Mal
    const nah=(L,r=380)=>L.some(q=>Math.abs(q.x-this.x)<r);if(s.mine.runs<4||this.k>1){if(!s.seen.h_erz&&this.rocks.some(q=>q.k==='erz'&&q.on&&Math.abs(q.x-this.x)<330))Dialog.tip('h_erz',{once:1});if(!s.seen.h_wand&&nah(this.walls.filter(q=>q.on)))Dialog.tip('h_wand',{once:1});if(!s.seen.h_luft&&nah(this.bell,300))Dialog.tip('h_luft',{once:1});if(!s.seen.h_stein&&nah(this.stein,330))Dialog.tip('h_stein',{once:1});if(!s.seen.h_fleder&&nah(this.bat))Dialog.tip('h_fleder',{once:1});if(!s.seen.h_schnell&&this.ziel&&this.sw<.2)Dialog.tip('h_schnell',{once:1})}
    if(!this.cs&&this.x>C.w-820){this.cs=true;Dialog.quick('h_schatz')}
    // Hindernisse
    for(const f of this.bat){f.p+=dt;f.t+=dt;if(f.st==='fly'){f.x=f.x0+sin(f.p*.9)*110;const h=this.half(f.x)-64;f.y=clamp(this.mid(f.x)+sin(f.p*1.7)*h*f.a,this.ceil(f.x)+44,this.floor(f.x)-44);if(hyp(f.x-this.x,f.y-this.y)<54&&this.inv<=0)this.hurt(6,(this.x-f.x)*5,(this.y-f.y)*5)}else{f.y=lerp(f.y,this.ceil(f.x)+56,dt*.6);if(f.t>11)f.st='fly'}}
    for(const q of this.dorn)if(hyp(q.x-this.x,q.y-q.side*16-this.y)<56&&this.inv<=0)this.hurt(5,(this.x-q.x)*4,-q.side*260);
    for(const i of this.stein){const top=this.ceil(i.x)+18;if(i.st===0){i.y=top;if(Math.abs(i.x-this.x)<135&&this.y>top){i.st=1;i.t=.95;Snd.sfx('tick',.6)}}else if(i.st===1){i.t-=dt;if(Math.random()<dt*20)this.p.add({x:i.x+rnd(-26,26),y:top,vy:rnd(60,160),r:rnd(2,5),col:C.rk[0],life:.6});if(i.t<=0){i.st=2;i.v=40}}else if(i.st===2){i.v+=520*dt;i.y+=i.v*dt;if(hyp(i.x-this.x,i.y-this.y)<58&&this.inv<=0){this.hurt(6,(this.x-i.x)*4,160);i.st=3}if(i.y>this.floor(i.x)-24)i.st=3;if(i.st===3){i.t=14;Snd.sfx('chop',.7);this.p.burst(i.x,i.y,12,'dot',C.rk,220,{g:300})}}else{i.t-=dt;if(i.t<=0)i.st=0}}
    for(const g of this.gey){const q=(this.t+g.p)%5.2;g.on=q>3.7;if(g.on){if(Math.random()<dt*30)this.p.add({x:g.x+rnd(-22,22),y:g.y-10,vy:rnd(-460,-300),k:'bub',r:rnd(6,13),life:rnd(.5,.9)});if(Math.abs(g.x-this.x)<50&&this.y>g.y-330){this.vy-=1300*dt;if(this.inv<=0)this.hurt(6)}}else if(q>2.9&&Math.random()<dt*14)this.p.add({x:g.x+rnd(-12,12),y:g.y-8,vy:-80,k:'bub',r:4,life:.6})}
    for(const b of this.shots){b.l-=dt;const f=b.tg;if(f.st==='fly'){const a=Math.atan2(f.y-b.y,f.x-b.x);b.vx=lerp(b.vx,cos(a)*640,Math.min(1,dt*8));b.vy=lerp(b.vy,sin(a)*640,Math.min(1,dt*8));if(hyp(f.x-b.x,f.y-b.y)<44){f.st='trap';f.t=0;b.l=0;Snd.sfx('trap')}}b.x+=b.vx*dt;b.y+=b.vy*dt}this.shots=this.shots.filter(b=>b.l>0);
    for(const b of this.bombs){const o=Math.ceil(b.t*4);b.t-=dt;if(Math.ceil(b.t*4)!==o)Snd.sfx('tick',1.4);if(b.t<=0)this.boom(b)}this.bombs=this.bombs.filter(b=>b.t>0);
    if(this.dr){const q=this.dr;q.p+=dt;q.x=lerp(q.x,this.x-this.face*86,Math.min(1,dt*3));q.y=lerp(q.y,this.y-50+sin(G.t*3)*10,Math.min(1,dt*3))}},
  // ---- Bild ----
  draw(){const C=this.C,t=G.t,W=G.W,H=G.H,s=G.save;let X=this.camX,Y=this.camY;if(this.shake>0){X+=rnd(-6,6);Y+=rnd(-6,6)}
    c.fillStyle=lg(0,0,0,H,C.bg[0],C.bg[1]);c.fillRect(0,0,W,H);
    for(const[k,a]of[[.3,.22],[.55,.32]]){c.fillStyle=`rgba(12,10,40,${a})`;for(let i=Math.floor(X*k/190)-1;i<(X*k+W)/190+1;i++){const r=seeded(i*7+k*100),x=i*190-X*k+r()*80,h=90+r()*210,h2=70+r()*170,w=50+r()*60;c.beginPath();c.moveTo(x-w,-10);c.lineTo(x,h-Y*k*.3+60);c.lineTo(x+w,-10);c.moveTo(x-w+70,H+10);c.lineTo(x+70,H-h2-Y*k*.2+60);c.lineTo(x+w+70,H+10);c.fill()}}
    c.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<20;i++){const x=((i*173-X*.6+sin(t+i)*12)%W+W)%W,y=((i*97-Y*.6-t*9)%H+H)%H;c.fillRect(x,y,3,3)}
    c.save();c.translate(-X,-Y);const vis=(x,w=80)=>x+w>X&&x-w<X+W,x0=Math.floor(X/20)*20-20,x1=X+W+40;
    // Luftglocken: helle Luft über der Wasserlinie
    // Felsen oben und unten
    const rock=(fn,edge,g0,g1)=>{c.beginPath();c.moveTo(x0,edge);for(let x=x0;x<=x1;x+=20)c.lineTo(x,fn(x));c.lineTo(x1,edge);c.closePath();c.fillStyle=lg(0,g0,0,g1,C.rk[0],C.rk[1]);c.fill();c.beginPath();for(let x=x0;x<=x1;x+=20)x===x0?c.moveTo(x,fn(x)):c.lineTo(x,fn(x));ink(13);c.stroke();ink(6,C.rim);c.stroke()};
    for(const b of this.bell)if(vis(b.x,130)){c.fillStyle='#e6fbff';c.fillRect(b.x-b.w,this.ceil(b.x)-10,b.w*2,b.y-this.ceil(b.x)+10);c.beginPath();for(let x=-b.w;x<=b.w;x+=14){const y=b.y+sin(x*.05+t*2.4)*4;x===-b.w?c.moveTo(b.x+x,y):c.lineTo(b.x+x,y)}ink(6,'#fff');c.stroke();c.fillStyle=lg(0,b.y,0,b.y+190,'rgba(220,250,255,.35)','rgba(220,250,255,0)');c.fillRect(b.x-b.w,b.y+4,b.w*2,190)}
    rock(x=>this.ceil(x),-200,this.mid(this.x)-160,-100);rock(x=>this.floor(x),this.H+300,this.mid(this.x)+160,this.H+100);
    c.fillStyle='rgba(0,0,0,.13)';for(let i=Math.floor(X/70);i<(X+W)/70+1;i++){const r=(i*7919%97)/97,x=i*70+r*50;c.beginPath();c.ellipse(x,this.floor(x)+34+r*130,10+r*14,6+r*6,0,0,TAU);c.ellipse(x+30,this.ceil(x+30)-34-r*120,10+r*12,6+r*6,0,0,TAU);c.fill()}
    for(const b of this.bell)if(vis(b.x,130))at(b.x,b.y-42+sin(t*2)*5,1.25,1.25,0,ICON.air);
    for(const d of this.dec)if(vis(d.x,60)){const y=d.side>0?this.floor(d.x)+4:this.ceil(d.x)-4;at(d.x,y,d.s,d.s*d.side,0,()=>{const f=GEM[d.g].f;if(d.k===0){path('M-14 0 L-10 -30 L-3 -36 L2 0Z',C.rk[0],3);path('M0 0 L6 -46 L15 -34 L16 0Z',C.rk[1],3)}else if(d.k===1){path('M-12 0 L-9 -18 L-2 -24 L2 0Z',f[1],2.5);path('M1 0 L6 -32 L13 -22 L12 0Z',f[0],2.5)}else{path('M-24 0 C-22 -18 22 -20 24 0Z',C.rk[1],3)}})}
    for(const g of this.gey)if(vis(g.x,60))at(g.x,g.y+8,1,1,0,()=>{path('M-38 0 L-18 -34 L18 -34 L38 0Z','#4a3042');el(0,-34,18,6,g.on?'#ffe14d':'#ff8a2b')});
    for(const q of this.dorn)if(vis(q.x,60))at(q.x,q.y+q.side*12,1,q.side,0,()=>{path('M-34 2 L-26 -36 L-15 -8 L-3 -52 L8 -10 L22 -40 L32 2Z','#ff8fb0',4);path('M-26 -28 L-22 -10 M-3 -42 L0 -14 M22 -32 L20 -12',null,3,'rgba(255,255,255,.8)')});
    // Edelstein-Brocken
    for(const q of this.rocks)if(q.on&&vis(q.x,70)){const w=q.w>0?sin(q.w*60)*5:0;if(q.w>0)q.w-=G.dt;const dm=1-q.hp/q.max;at(q.x+w,q.y+q.side*16,1.12,1.12*q.side,q.rot*q.side,()=>{if(q.k==='key'){c.fillStyle=rg(0,-34,80,'rgba(125,255,234,.75)','rgba(125,255,234,0)');c.fillRect(-80,-114,160,160)}
        path('M-44 6 C-50 -22 -34 -34 -22 -36 C-10 -46 14 -44 22 -34 C40 -30 50 -8 42 6Z',C.rk[1],4.5);path('M-32 -16 C-24 -30 -8 -32 0 -32',null,5,'rgba(255,255,255,.28)');
        const it=q.k==='key'?ICON.key:q.k==='erz'?ICON.metall:()=>gemDraw(q.g);at(-16,-24,.82,.82,-.35,it);at(17,-22,.7,.7,.4,it);at(1,-36,1.02,1.02,0,it);
        if(dm>.2)path('M-30 0 L-18 -12 L-22 -22',null,3);if(dm>.45)path('M30 2 L20 -10 L27 -20 M4 4 L0 -10',null,3);if(dm>.7)path('M-8 4 L-14 -8 L-6 -16',null,3)});
      if(Math.floor(t*1.5+q.sd)%3===0)star(q.x+20,q.y-q.side*42,7+sin(t*6)*2,'#fff',0)}
    // Geröllwände
    for(const q of this.walls)if(q.on&&vis(q.x,110)){const a=this.ceil(q.x)-10,b=this.floor(q.x)+10,n=Math.ceil((b-a)/66),dm=1-q.hp/q.max,r=seeded(q.sd);if(q.w>0)q.w-=G.dt;for(let i=0;i<n;i++)for(const o of[-1,1]){const x=q.x+o*30+r()*18-9+(q.w>0?sin(q.w*60+i)*4:0),y=a+33+i*66+r()*16-8;if(r()<dm*.55&&Math.abs(y-this.y)<130)continue;el(x,y,40+r()*8,37+r()*6,o>0?C.rk[1]:C.rk[0],4.5,r());arc(x-8,y-8,18,3.4,4.6,4,'rgba(255,255,255,.35)');if(dm>.3)path(`M${Math.round(x-14)} ${Math.round(y-10)} l10 12 l-6 12`,null,3)}}
    // Tor
    if(this.tor&&vis(this.tor.x,90)){const T=this.tor,a=this.ceil(T.x)-20,b=this.floor(T.x)+20,h=b-a;c.save();c.beginPath();c.rect(T.x-70,a,140,h);c.clip();at(T.x,a-ease(T.o)*h,1,1,0,()=>{rr(-42,-10,84,h+10,10,'#7f8fae',5);for(let i=0;i<h/70;i++){path(`M-40 ${i*70+30} L40 ${i*70+30}`,null,3.5,'#5b6b8c')}el(0,h/2,34,34,'#5b6b8c',5);at(0,h/2,1.15,1.15,0,()=>poly([[0,-24],[17,0],[0,24],[-17,0]],this.key?'#7dffea':'#2c3550',3.5))});c.restore()}
    // Schatzkiste
    {const q=this.chest;if(vis(q.x,140)){c.fillStyle=rg(q.x,q.y-30,170,'rgba(255,236,150,.55)','rgba(255,236,150,0)');c.fillRect(q.x-170,q.y-200,340,340);at(q.x,q.y+4,2.1,2.1,0,()=>{if(q.o){at(0,-20-q.o*4,1,1,0,()=>path('M-30 -8 C-30 -34 30 -34 30 -8 L26 2 L-26 2Z','#d18a42'));el(0,-14,22,8,'#ffd23f',3)}else path('M-29 -14 C-29 -40 29 -40 29 -14Z','#d18a42');rr(-29,-18,58,30,5,'#b9753a');path('M-29 -4 L29 -4',null,3);rr(-7,-22,14,15,3,'#ffc928',3)});if(q.on&&!q.o)for(let i=0;i<3;i++)star(q.x-70+i*70,q.y-100+sin(t*3+i)*10,10,'#fff6b0',0)}}
    for(const i of this.stein)if(i.st<3&&vis(i.x,60))at(i.x+(i.st===1?sin(t*50)*4:0),i.y,1,1,i.st===2?t*3:0,()=>{path('M-30 -8 L-14 -26 L16 -24 L32 -4 L20 24 L-18 26Z',C.rk[0],4.5);path('M-14 -14 L2 -16 M6 6 L18 0',null,4,'rgba(0,0,0,.25)')});
    for(const f of this.bat)if(vis(f.x,70)){const k=Math.floor(f.p*(f.st==='trap'?1:5))%4;put(spr('bat'+k+(f.st==='trap'?'z':''),130,90,()=>{const w=[-.5,0,.5,0][k];for(const d of[-1,1])at(d*14,-2,d,1,w,()=>path('M0 0 C10 -26 32 -28 46 -16 C40 -10 42 -2 38 4 C32 -2 28 4 24 8 C18 2 12 8 2 12Z','#8a6bd0',3.5));el(0,2,20,18,'#a588ea');path('M-14 -10 L-16 -26 L-4 -15Z M14 -10 L16 -26 L4 -15Z','#8a6bd0',3);if(f.st==='trap'){eye(-7,0,6,{bl:1});eye(7,0,6,{bl:1})}else{eye(-7,0,6);eye(7,0,6)}smile(0,10,4);path('M-3 12 L-2 16 L0 12',"#fff",1.5);blush(-13,8,4);blush(13,8,4)}),f.x,f.y);if(f.st==='trap')put(bubSpr(),f.x,f.y,2.5)}
    for(const b of this.shots)put(bubSpr(),b.x,b.y,.85);
    for(const b of this.bombs){const k=1+.12*sin(b.t*26);at(b.x,b.y,k,k,0,()=>{el(0,0,26,26,'#ff7eb6',4.5);el(-8,-9,7,5,'rgba(255,255,255,.7)',0,-.5);star(0,2,11,'#ffe14d',2.5);path('M10 -22 C14 -34 24 -30 26 -40',null,4);star(26,-42,8+sin(t*30)*3,'#ffc928',0)})}
    // Flitz
    if(this.dr)at(this.dr.x,this.dr.y,.72*this.face,.72,0,()=>drache(this.dr.p));
    if(has('schutz')&&!(this.sch2>0)&&this.st==='go')el(this.x,this.y,86,72,'rgba(160,235,255,.13)',3,0,'rgba(230,250,255,.75)');
    if(!(this.inv>0&&Math.floor(t*14)%2)){at(this.x,this.y,this.face*.92,.92,this.rot*this.face,()=>{flitzSwim(t,{air:Math.min(6,s.up.air),fin:s.up.fin,hat:'helm',fast:this.sp>120});const a=this.sw<.34?-1.2+ease(this.sw/.2)*2.1:.5;at(40,20,1,1,a,()=>at(16,-34,.95,.95,.25,()=>hacke(s.mine.hacke)));el(42,18,8,8,FUR,3)});if(this.st==='raus')put(bubSpr(),this.x,this.y,4.6)}
    this.p.draw();c.restore();
    this.dunkel();
    if(this.flash>0){c.fillStyle=`rgba(255,80,90,${this.flash*.6})`;c.fillRect(0,0,W,H)}
    this.hud();if(this.st==='res')this.result();else if(this.frag)this.frage()},
  dunkel(){const X=this.camX,Y=this.camY,C=this.C,al=C.dark?.88:.5,R=this.light();if(!this.dk||this.dk.width!==Math.ceil(G.W/3)||this.dk.height!==Math.ceil(G.H/3)){this.dk=document.createElement('canvas');this.dk.width=Math.ceil(G.W/3);this.dk.height=Math.ceil(G.H/3)}
    const d=this.dk.getContext('2d');d.setTransform(1/3,0,0,1/3,0,0);d.globalCompositeOperation='copy';d.fillStyle=`rgba(8,8,34,${al})`;d.fillRect(0,0,G.W+3,G.H+3);d.globalCompositeOperation='destination-out';const hole=(x,y,r,a=1)=>{x-=X;y-=Y;if(x<-r||x>G.W+r||y<-r||y>G.H+r)return;const g=d.createRadialGradient(x,y,r*.25,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(x-r,y-r,r*2,r*2)};
    hole(this.x,this.y,R);hole(this.x+this.face*180,this.y+this.rot*120,R*.85,.9);if(this.dr)hole(this.dr.x,this.dr.y,190,.8);for(const q of this.rocks)if(q.on)hole(q.x,q.y-q.side*20,q.k==='key'?190:110,.85);for(const b of this.bell)hole(b.x,b.y,200,.95);hole(this.chest.x,this.chest.y-30,260,1);for(const f of this.bat)hole(f.x,f.y,80,.7);for(const g of this.gey)hole(g.x,g.y-20,g.on?200:90,.8);for(const q of this.dorn)hole(q.x,q.y-q.side*20,80,.7);for(const q of this.stein)if(q.st&&q.st<3)hole(q.x,q.y,100,.8);
    c.imageSmoothingEnabled=true;c.drawImage(this.dk,0,0,this.dk.width*3,this.dk.height*3)},
  hud(){const W=G.W,H=G.H;if(this.st==='go'){const a=clamp(this.air/this.max,0,1),low=a<.28,bw=Math.min(300,W*.27),y=H-52,pu=low?1+.05*sin(G.t*12):1;
      at(W/2,y,pu,pu,0,()=>{rr(-bw/2,-17,bw,34,17,'rgba(14,30,66,.8)',4,'#fff');if(a>.02)rr(-bw/2+4,-13,Math.max(26,(bw-8)*a),26,13,low?'#ff5d6c':a<.5?'#ffc928':'#6fdcff',0);put(iconSpr('air'),-bw/2-6,0,1.05)});if(has('reserve'))put(xSpr('reserve'),W/2+bw/2+30,y,.42,0,1,this.resv?.3:1);
      // Weg zur Schatzkiste
      const L=Math.min(420,W*.4),x0=W/2-L/2;rr(x0-10,20,L+20,18,9,'rgba(16,16,50,.6)',3,'rgba(255,255,255,.6)');if(this.tor)rr(x0+L*this.tor.x/this.C.w-4,17,8,24,3,this.tor.op?'#5fd66f':'#cfd8e6',2.5);put(iconSpr('chest'),x0+L+4,28,.72);at(x0+L*clamp(this.x/this.C.w,0,1),28,.42,.42,0,()=>otterHead(G.t,{hat:'helm'}));
      if(this.tor&&!this.tor.op)at(38,132,1,1,0,()=>{rr(-28,-30,56,60,16,'rgba(16,36,70,.62)',3,'rgba(255,255,255,.55)');put(iconSpr('key'),0,0,.95,0,1,this.key?1:.28)});
      btn('raus',70,H-62,104,88,{icon:'raus',col:'blue',is:1.2,fn:()=>{this.frag=true;Snd.say('h_weg')}});
      btn('hack',W-84,H-76,124,116,{icon:'hacke',col:'org',is:2,r:58,pad:12,fn:()=>this.hackBtn()});
      if(this.kn>0)btn('knall',W-212,H-62,92,88,{col:'pur',r:44,draw:()=>{el(0,0,24,24,'#ff7eb6',4);star(0,2,10,'#ffe14d',2.5);el(26,22,15,15,'#fff',3);text(this.kn,26,23,20,INK)},fn:()=>this.knall()});
      if(low&&!this.inB){const b=this.bell.slice().sort((p,q)=>Math.abs(p.x-this.x)-Math.abs(q.x-this.x))[0],X=b.x-this.camX,Y=b.y-this.camY;if(X>40&&X<W-40)arrow(X,Math.max(150,Y+130),Math.PI);else at(X<40?64:W-64,H*.42,1,1,0,()=>arrow(0,0,X<40?Math.PI/2:-Math.PI/2))}
      if(this.torS&&!this.tor.op&&!this.key){const q=this.rocks.find(q=>q.k==='key'),X=q.x-this.camX;if(X<40||X>W-40)at(X<40?64:W-64,H*.36,1,1,0,()=>{arrow(0,0,X<40?Math.PI/2:-Math.PI/2);put(iconSpr('key'),0,-56,.9)});else arrow(X,q.y-this.camY-70)}
      if(G.save.mine.runs<2&&!this.ziel&&this.rocks[0].on&&this.x<900){const q=this.rocks.filter(q=>q.on)[0],X=q.x-this.camX;if(X<W-60)finger(X,q.y-this.camY)}}
    // Edelsteine rechts oben
    const E=Object.entries(this.got);if(E.length&&this.st!=='res'){const w=E.length*82+18,k=1+.12*Math.max(0,1-(G.t-(this.bagT||-9))*4);at(W-20-w/2,48,k,k,0,()=>{rr(-w/2,-28,w,56,20,'rgba(16,36,70,.66)',3,'rgba(255,255,255,.55)');E.forEach(([g,n],i)=>{const x=-w/2+34+i*82;put(gs(g),x,0,.68);text(n,x+36,2,26,'#fff')})})}
    for(const f of this.fly){if(f.t<0)continue;const q=ease(f.t);put(f.s,lerp(f.x,W-90,q),lerp(f.y,48,q)-sin(q*Math.PI)*70,1.1-.4*q)}},
  frage(){veil(.6);box(()=>{panel(282,150,460,300);at(420,290,1.7,1.7,0,ICON.raus);at(540,290,1.6,1.6,0,ICON.right);el(640,288,52,52,'#2b3d85',4);at(640,290,2,2,0,ICON.mond);btn('fja',420,530,170,92,{icon:'ok',col:'red',is:1.25,fn:()=>this.raus()});btn('fno',610,530,170,92,{icon:'x',col:'green',pulse:1,is:1.25,fn:()=>{this.frag=false;Snd.shut()}})})},
  result(){const q=G.t-this.resT,k=backOut(q*2.2);veil(.5);box(()=>{at(512,362,k,k,0,()=>{panel(-340,-250,680,480);if(this.fund){for(let i=0;i<10;i++)at(0,-130,1,1,G.t*.4+i*TAU/10,()=>path('M0 0 L-20 -120 L20 -120Z','rgba(255,210,63,.45)',0));put(treSpr(this.fund),0,-130,1.5)}else if(this.chest.o)at(0,-140,2.2,2.2,0,ICON.chest);else at(0,-130,1.2,1.2,0,()=>otterHead(G.t,{hat:'helm'}));
      const E=Object.entries(this.got);E.forEach(([g,n],i)=>{const b=backOut((q-.4-i*.15)*4);if(b>0)at((i-(E.length-1)/2)*128,22,b,b,0,()=>{put(gs(g),-20,0,1.15);text('×'+n,34,4,34,'#24365c')})});if(!E.length)text('0',0,22,54,'#24365c');if(this.coins){put(iconSpr('coin'),this.shell?-130:-40,120,1.1);text('+'+this.coins,this.shell?-66:26,122,36,'#24365c');if(this.shell){put(iconSpr('shell'),62,120,1.1);text('+'+this.shell,114,122,36,'#24365c')}}});
    if(q>.9)btn('ok',512,638,170,92,{icon:'ok',col:'green',pulse:1,is:1.25,fn:()=>{const s=G.save,m=s.mine;Hub.x=B.hoehle.x-40;Hub.cam=undefined;Hub.greeted=true;go(Hub);if(this.fund===5&&!m.dr){m.dr=1;Hub.nach='h_ei'}else if(this.fund)Hub.nach='tr'+this.fund}})})}
};
const b0=B=>B.y+8;
// ---------- Mats' Hütte: Edelsteine verkaufen, Ausrüstung kaufen ----------
const MICON={hacke:lv=>at(0,4,1,1,.6,()=>hacke(lv)),helm:lv=>{at(-4,16,1.35,1.35,0,HATS.helm);for(let i=0;i<lv;i++)path(`M${24+i*2} ${-26+i*11} l${22} ${-4+i*5}`,null,5,'#ffe14d')},luft:lv=>{const f=['#4bb8ff','#5fd66f','#ff9d3c','#c77dff'][clamp(lv,0,3)];for(const x of lv>1?[-15,15]:[0])at(x,4,1,1,0,()=>{rr(-14,-30,28,62,13,f,4);rr(-9,-24,7,44,3.5,'rgba(255,255,255,.5)',0);rr(-7,-42,14,13,3,'#cfd8e6',3)})},knall:lv=>{for(let i=0;i<=lv;i++)at([-14,16,0,24][i],[6,12,-18,-14][i],.72,.72,0,()=>{el(0,0,25,25,'#ff7eb6',4.5);star(0,2,11,'#ffe14d',2.5);path('M10 -22 C14 -34 24 -30 26 -38',null,4);star(26,-40,7,'#ffc928',0)})}};
function kann(q){const s=G.save;return!!q&&s.coins>=q.c&&Object.entries(q.g||{}).every(([g,n])=>(s.mine.gems[g]||0)>=n)}
const Mine={
  pausedByDialog:true,
  enter(){Snd.setTheme('hub');this.p=new Parts();this.sel=null;this.t=0;Dialog.clear();Dialog.tip('m_hi');if(Object.values(G.save.mine.gems).some(n=>n))Dialog.tip('m_sell',{once:1})},
  leave(){Dialog.clear();Save.now()},upd(dt){this.p.upd(dt);this.t+=dt},
  items(){const m=G.save.mine;return Object.keys(MG).map(id=>({id,lv:m[id],max:MG[id].length,q:MG[id][m[id]]}))},
  spare(){const m=G.save.mine,need={};for(const id in MG){const q=MG[id][m[id]];if(q&&q.g)for(const g in q.g)need[g]=(need[g]||0)+q.g[g]}const L={};for(let g=1;g<=6;g++){const n=(m.gems[g]||0)-(need[g]||0);if(n>0)L[g]=n}return L},
  sell(g,n){const s=G.save,m=s.mine;n=Math.min(n,m.gems[g]||0);if(n<1){Snd.sfx('no');return}m.gems[g]-=n;const v=n*gPreis(g);s.coins+=v;const x=G.ox+346+(g-1)*112;for(let i=0;i<Math.min(6,n+1);i++)this.p.add({x:x+rnd(-20,20),y:G.oy+500,vx:rnd(-80,80),vy:rnd(-420,-260),g:700,k:'img',img:iconSpr('coin'),life:1.1,sc:.8});this.p.add({x,y:G.oy+430,vy:-50,k:'txt',s:'+'+v,r:36,col:'#ffe14d',life:1.3});Snd.sfx('coin');Save.now()},
  draw(){const t=G.t,W=G.W,H=G.H,s=G.save,m=s.mine;c.fillStyle=lg(0,0,0,H,'#8a6a52','#5d4336');c.fillRect(0,0,W,H);for(let i=0;i<W/54;i++)for(let j=0;j<8;j++){const r=(i*31+j*17)%7;el(i*54+(j%2)*27,40+j*88,16+r*2,11+r,'rgba(0,0,0,.09)',0)}
    for(let x=60;x<W;x+=Math.max(300,W/3.2)){rr(x-13,-10,26,H,5,'#a8744a',4)}rr(-20,24,W+40,24,5,'#a8744a',4);c.fillStyle='#4a3329';c.fillRect(0,G.oy+606,W,H);line([[0,G.oy+606],[W,G.oy+606]],5);
    box(()=>{at(112,640,1.6,1.6,0,()=>NPC.m(t,{talk:Snd.sayId&&LINES[Snd.sayId][0]==='m'?Snd.level():0}));
      this.items().forEach((q,i)=>{const X=346+i*176,Y=176,full=!q.q,can=kann(q.q);rr(X-80,Y-96,160,214,22,'#fffaf0',4);at(X,Y-32,1,1,0,()=>MICON[q.id](Math.min(q.max,q.lv+(full?0:1))));for(let k=0;k<q.max;k++)el(X-(q.max-1)*9+k*18,Y+28,6,6,k<q.lv?'#5fd66f':'#e3d6b8',2.5);
        if(full)at(X,Y+78,.95,.95,0,()=>{el(0,0,22,22,'#4fc963',4);ICON.ok()});else{const g=Object.entries(q.q.g||{});rr(X-70,Y+44,140,32,16,s.coins>=q.q.c?'#5fd66f':'#c3ccdc',3);put(iconSpr('coin'),X-42,Y+60,.52);text(q.q.c,X+12,Y+61,22,'#fff','center',5);g.forEach(([k,n],j)=>{const x=X+(j-(g.length-1)/2)*68;rr(x-33,Y+80,66,32,14,(m.gems[k]||0)>=n?'#5fd66f':'#c3ccdc',3);put(gemSpr(k),x-14,Y+96,.44);text(n,x+14,Y+97,21,'#fff','center',5)})}
        if(can&&!this.sel)arrow(X,Y-104,0,.6);reg('mi_'+q.id,X-80,Y-96,160,214,()=>{this.sel=q.id;Dialog.clear();Snd.say(full?'m_full':'m_'+q.id)},2)});
      // Regal der Höhlenschätze
      rr(262,386,700,12,4,'#a8744a',3.5);for(let k=1;k<=5;k++){const X=326+(k-1)*142;if(m.tre[k])put(treSpr(k),X,348,.68);else{c.globalAlpha=.35;put(spr('treq'+k,110,110,()=>{TREAS[k]();c.globalCompositeOperation='source-atop';c.fillStyle='#2a1a14';c.fillRect(-60,-60,120,120)}),X,348,.68);c.globalAlpha=1}if(m.tre[k])reg('tr'+k,X-50,306,100,82,()=>Snd.say('tr'+k),2)}
      // Edelsteine verkaufen
      for(let g=1;g<=6;g++){const X=346+(g-1)*112,n=m.gems[g]||0;rr(X-50,414,100,176,20,n?'#e9f6ff':'rgba(255,255,255,.18)',4);put(gemSpr(g),X,458,1.05,0,1,n?1:.4);text('×'+n,X,512,26,n?'#24365c':'rgba(255,255,255,.6)');rr(X-40,538,80,34,17,n?'#ffc928':'rgba(255,255,255,.2)',3);put(iconSpr('coin'),X-20,555,.5);text(gPreis(g),X+14,556,22,'#fff','center',5);reg('ge'+g,X-50,414,100,176,()=>{this.sell(g,1);if(!G.save.seen.m_sold){G.save.seen.m_sold=1;Snd.say('m_sold')}},2)}
      const L=this.spare(),v=Object.entries(L).reduce((a,[g,n])=>a+n*gPreis(g),0);if(v)btn('alle',800,640,300,70,{col:'yel',draw:()=>{put(iconSpr('gem'),-108,0,.8);at(-66,0,.8,.8,0,ICON.right);put(iconSpr('coin'),-20,0,.8);text('+'+v,50,2,32,'#fff','center',7)},fn:()=>{for(const g in L)this.sell(+g,L[g]);Snd.say('m_alle')}})});
    const w1=58+String(s.coins).length*17;pill(W-w1-20,30,'coin',s.coins);if(!Dialog.on)btn('back',62,H-50,96,80,{icon:'x',col:'red',is:.95,fn:()=>go(Hub)});this.p.draw();if(this.sel)this.detail()},
  detail(){const s=G.save,q=this.items().find(q=>q.id===this.sel);veil(.55);box(()=>{const full=!q.q,can=kann(q.q);panel(222,110,580,430);
      if(full){rr(412,170,200,190,24,'#fff0b0',4);at(512,265,1.5,1.5,0,()=>MICON[q.id](q.lv));at(512,430,1.6,1.6,0,()=>{el(0,0,24,24,'#4fc963',4);ICON.ok()})}
      else{rr(282,166,180,170,24,'#fff',4);if(q.lv)at(372,254,1.25,1.25,0,()=>MICON[q.id](q.lv));else text('?',372,254,80,'#c9d3e2');at(512,250,1.3,1.3,0,ICON.right);rr(562,166,180,170,24,'#fff0b0',4);at(652,254,1.4,1.4,0,()=>MICON[q.id](q.lv+1));
        const g=Object.entries(q.q.g||{}),w=180+g.length*130;btn('buy',512,432,w,100,{col:can?'green':'gray',pulse:can,draw:()=>{let x=-w/2+50;put(iconSpr('coin'),x,0,1);text(q.q.c,x+56,2,36,'#fff','center',7);x+=140;for(const[k,n]of g){put(gemSpr(k),x,0,.85);text((s.mine.gems[k]||0)<n?(s.mine.gems[k]||0)+'/'+n:n,x+54,2,(s.mine.gems[k]||0)<n?28:36,'#fff','center',7);x+=130}},fn:()=>this.buy(q)})}
      btn('sx',800,114,70,66,{icon:'x',col:'red',is:.8,fn:()=>{this.sel=null}})})},
  buy(q){const s=G.save,m=s.mine;if(!kann(q.q)){Snd.sfx('no');Snd.say('m_poor');return}s.coins-=q.q.c;for(const g in q.q.g||{})m.gems[g]-=q.q.g[g];m[q.id]++;Snd.sfx('buy');Snd.say('m_yes');this.p.burst(G.W/2,G.H*.4,40,'star',CONF,420,{life:1.2});this.sel=null;Save.now()}
};
// ---------- Höhlenkarte ----------
const CaveMap={draw(close){veil(.55);const m=G.save.mine;box(()=>{panel(42,112,940,440);const best=[5,4,3,2,1].find(k=>caveOpen(k)&&!caveToday(k));for(let k=1;k<=5;k++){const C=HOEHLE[k],X=150+(k-1)*181,Y=336,op=caveOpen(k),td=caveToday(k);if(k===best)rr(X-92,Y-172,184,338,30,'#ffd23f',4);
      at(X,Y,1,1,0,()=>{c.save();c.beginPath();c.roundRect(-82,-162,164,318,24);c.fillStyle=lg(0,-160,0,160,...C.bg);c.fill();c.clip();path('M-90 -170 L-90 -80 L-60 -110 L-30 -70 L4 -112 L40 -76 L90 -110 L90 -170Z',C.rk[0],3.5);path('M-90 170 L-90 78 L-50 100 L-10 72 L40 104 L90 80 L90 170Z',C.rk[1],3.5);
          C.gem.forEach(([g],j)=>put(gemSpr(g),[0,-40,42][j],[36,72,74][j],j?.72:1.1));if(m.tre[k])put(treSpr(k),0,-46,.72);else at(0,-46,.95,.95,0,ICON.chest);for(let i=0;i<5;i++)star(-48+i*24,130,9,i<k?'#ffc928':'rgba(255,255,255,.3)',2.5);c.restore();
        rr(-82,-162,164,318,24,!op?'rgba(14,16,50,.74)':td?'rgba(20,28,80,.6)':null,4.5);if(!op){at(0,-20,1.15,1.15,.6,()=>hacke(k));at(34,42,1.2,1.2,0,ICON.lock)}else if(td){at(0,-10,2.4,2.4,0,ICON.mond)}
        if(k===best)finger(16,30)});reg('hc'+k,X-82,Y-162,164,318,()=>{if(!op){Snd.sfx('no');Snd.say('h_zu')}else if(td){Snd.sfx('no');Snd.say('h_heute')}else{close();Dialog.clear();Snd.sfx('splash');Cave.k=k;Cave.banked=false;Cave.cs=false;Cave.torT=0;go(Cave)}},2)}
    btn('mx',950,128,66,62,{icon:'x',col:'red',is:.75,fn:close})})}};
