// Tauchen: Welt, Fische, Blasen, Luft
'use strict';
const DECO={ // Ursprung am Boden, nach oben negativ; [0],[1] erscheinen auch auf der Karte
 gras:[t=>{for(const[x,h,k]of[[-26,90,-.2],[-12,130,-.05],[4,150,.05],[18,110,.15],[30,80,.3]])path(`M${x-7} 0 C${x-10} ${-h*.5} ${x+k*60-12} ${-h*.7} ${x+k*90} ${-h} C${x+k*60+10} ${-h*.6} ${x+12} ${-h*.4} ${x+8} 0Z`,x%4?'#46b86a':'#6fd36b',3)},
  t=>{path('M-52 0 C-56 -40 -30 -58 -4 -54 C28 -60 54 -34 52 0Z','#a7b4c9');path('M-30 -36 C-16 -46 0 -46 8 -42',null,4,'rgba(255,255,255,.5)');star(20,-18,15,'#ff8f5c',3,.3)},
  t=>at(0,-18,.8,.8,0,()=>ICON.shell()),
  t=>{for(const[x,h]of[[-16,70],[0,96],[16,60]])path(`M${x-5} 0 C${x-16} ${-h*.4} ${x+10} ${-h*.6} ${x} ${-h} C${x+16} ${-h*.6} ${x} ${-h*.4} ${x+6} 0Z`,'#8be05a',3)}],
 koralle:[t=>{const d='M0 0 L0 -50 M0 -30 C-10 -50 -34 -48 -36 -84 M0 -46 C6 -70 30 -62 34 -100 M-30 -66 C-46 -72 -48 -84 -50 -96 M0 -50 C-4 -80 -8 -94 -4 -122 M24 -76 C40 -78 50 -78 54 -88';path(d,null,20);path(d,null,13,'#ff6f91')},
  t=>{path('M-6 0 L-6 -20 C-60 -34 -64 -104 -20 -118 C20 -132 66 -100 56 -54 C50 -30 30 -24 6 -20 L6 0Z','#b57bf2');path('M0 -18 L-34 -84 M0 -18 L-6 -108 M0 -18 L30 -96 M0 -18 L46 -62',null,3.5,'#8a51cf')},
  t=>{path('M-46 0 C-50 -56 50 -56 46 0Z','#ffb35c');path('M-30 -10 C-24 -30 -10 -14 -6 -32 M4 -8 C8 -28 20 -14 26 -26 M-14 -4 C-8 -14 4 -10 2 -20',null,4,'#d97b2a')},
  t=>{for(const[x,h]of[[-22,70],[2,104],[24,58]]){rr(x-13,-h,26,h+4,11,'#ffe14d');el(x,-h+3,11,5.5,'#c99a1a',2.5)}}],
 wrack:[t=>{rr(-28,-62,56,62,14,'#b9753a');path('M-30 -46 L30 -46 M-30 -16 L30 -16',null,7,'#5b6b8c');path('M-10 -60 L-10 -2 M10 -60 L10 -2',null,2.5,'#8a5a2b')},
  t=>{path('M0 -96 L0 -10 M-26 -74 L26 -74 M-44 -34 C-36 -4 36 -4 44 -34',null,19);path('M0 -96 L0 -10 M-26 -74 L26 -74 M-44 -34 C-36 -4 36 -4 44 -34',null,11,'#8d9bb5');arc(0,-106,12,0,TAU,12);arc(0,-106,12,0,TAU,5,'#8d9bb5')},
  t=>{at(0,0,1,1,.2,()=>{path('M-9 6 L-7 -170 L7 -170 L9 6Z','#8a5a3b');path('M-50 -138 L50 -138',null,14);path('M-50 -138 L50 -138',null,7,'#a86f45');path('M-44 -132 C-30 -90 -36 -70 -40 -56 C-20 -70 0 -60 10 -52 C16 -80 38 -100 42 -132Z','#efe6cf')})},
  t=>{path('M-40 0 C-46 -30 -26 -44 0 -42 C30 -44 46 -24 42 0Z','#8d9aa8');path('M-10 -40 C-14 -66 -2 -72 0 -86 C8 -70 12 -60 8 -40',"#4fae6c",3)}],
 eis:[t=>{path('M-40 0 L-30 -66 L-16 -84 L-6 -40 L2 -118 L18 -130 L26 -56 L38 -74 L48 0Z','#bfeaff');path('M2 -112 L8 -10 M-28 -62 L-20 -8 M30 -54 L32 -8',null,3,'#fff')},
  t=>{el(0,-22,34,28,'#fff');el(0,-66,25,22,'#fff');el(-8,-70,3,3.6,INK,0);el(8,-70,3,3.6,INK,0);path('M0 -64 L22 -60 L0 -57Z','#ff8a2b',2.5);path('M-22 -48 C-8 -40 8 -40 22 -48',null,9);path('M-22 -48 C-8 -40 8 -40 22 -48',null,5,'#4bb8ff');rr(-16,-108,32,22,3,'#3b2a5c',3);path('M-26 -86 L26 -86',null,6);el(0,-26,3,3,INK,0);el(0,-14,3,3,INK,0)},
  t=>{path('M-60 0 C-50 -40 -20 -46 0 -38 C24 -52 54 -30 60 0Z','#fff');path('M-34 -18 C-20 -26 -6 -26 4 -22',null,4,'#cfe9f8')},
  t=>{for(const[x,h,f]of[[-20,54,'#9fdcff'],[4,86,'#c8f0ff'],[26,46,'#9fdcff']])path(`M${x-12} 0 L${x-8} ${-h*.7} L${x} ${-h} L${x+9} ${-h*.65} L${x+12} 0Z`,f,3)}],
 tang:[t=>{path('M-6 0 C-22 -70 16 -130 -4 -200 C-10 -240 6 -262 4 -290 C24 -250 10 -220 16 -190 C30 -120 -4 -70 8 0Z','#3f8f55');for(let i=0;i<6;i++){const y=-36-i*42,s=i%2?1:-1;path(`M${s*4} ${y} C${s*30} ${y-24} ${s*54} ${y-14} ${s*62} ${y+4} C${s*40} ${y+10} ${s*20} ${y+12} ${s*4} ${y+8}Z`,'#5fb860',3)}},
  t=>{for(const[a,k]of[[-1,.8],[-.5,1],[0,1.1],[.5,1],[1,.8]])at(0,0,k,k,a,()=>path('M-6 0 C-16 -40 -10 -80 0 -110 C10 -80 16 -40 6 0Z','#6fd36b',3))},
  t=>{path('M-50 0 C-54 -34 -26 -52 0 -48 C30 -54 56 -30 50 0Z','#7f8a5a');path('M-34 -34 C-20 -52 20 -56 38 -30 C20 -36 -10 -40 -34 -34Z','#6fd36b',3)},
  t=>{for(const[x,h]of[[-18,46],[10,70],[30,38]]){path(`M${x-5} 0 L${x-4} ${-h} L${x+4} ${-h} L${x+5} 0Z`,'#ffeccb',3);path(`M${x-20} ${-h+4} C${x-18} ${-h-28} ${x+18} ${-h-28} ${x+20} ${-h+4}Z`,'#c77dff',3)}}],
 leucht:[t=>{for(const[x,h,f]of[[-24,60,'#52f0d0'],[4,100,'#7ad7ff'],[30,50,'#ff8fe0']]){path(`M${x-5} 0 C${x-2} ${-h*.5} ${x-6} ${-h*.7} ${x-4} ${-h} L${x+4} ${-h} C${x+2} ${-h*.6} ${x+8} ${-h*.5} ${x+6} 0Z`,'#3b4aa8',3);path(`M${x-22} ${-h+6} C${x-20} ${-h-28} ${x+20} ${-h-28} ${x+22} ${-h+6}Z`,f,3);el(x-6,-h-6,4,3,'#fff',0);el(x+8,-h-4,3,2.4,'#fff',0)}},
  t=>{for(const[x,h,r,f]of[[-18,70,-.25,'#8f7bff'],[6,110,.05,'#b9a6ff'],[28,60,.35,'#8f7bff']])at(x,0,1,1,r,()=>{path(`M-12 0 L-12 ${-h*.75} L0 ${-h} L12 ${-h*.75} L12 0Z`,f,3);path(`M-4 -8 L-4 ${-h*.7}`,null,3,'rgba(255,255,255,.7)')})},
  t=>{path('M0 0 C-10 -40 10 -60 0 -90 C-10 -110 -34 -100 -28 -82 C-24 -72 -10 -76 -12 -86',null,12);path('M0 0 C-10 -40 10 -60 0 -90 C-10 -110 -34 -100 -28 -82 C-24 -72 -10 -76 -12 -86',null,6,'#52f0d0')},
  t=>{path('M-54 0 C-50 -40 -20 -50 0 -44 C28 -54 56 -30 54 0Z','#5a5fb8');el(-16,-22,6,5,'#52f0d0',0);el(14,-28,5,4,'#ff8fe0',0);el(26,-12,4,3,'#7ad7ff',0)}],
 feuer:[t=>{path('M-46 0 L-40 -60 L-18 -96 L4 -70 L22 -110 L44 -50 L52 0Z','#5a3b4f');path('M-20 -90 L-12 -50 L-24 -20 M22 -100 L14 -60 L28 -30 L20 0',null,6,'#ff8a2b');path('M-20 -90 L-12 -50 L-24 -20 M22 -100 L14 -60 L28 -30 L20 0',null,2.5,'#ffe14d')},
  t=>{for(const[x,h]of[[-34,70],[-12,110],[12,86],[34,54]]){rr(x-12,-h,24,h+4,4,'#6d4c63');el(x,-h+2,11,5,'#8d6a82',2.5)}},
  t=>{const d='M0 0 C-4 -30 -30 -30 -32 -70 M0 -20 C6 -50 28 -46 30 -84 M0 -24 C-2 -56 -6 -70 -2 -100';path(d,null,18);path(d,null,11,'#ff5a3c')},
  t=>{path('M-34 0 L-20 -54 L20 -54 L34 0Z','#4a3042');el(0,-54,20,7,'#ff8a2b')}]
};
const Dive={
  pausedByDialog:true,
  enter(){
    const s=G.save,Z=this.Z=ZONES[this.zone],r=this.r=seeded(this.zone*977);Snd.setTheme(Z.theme);
    this.p=new Parts();this.x=330;this.y=170;this.vx=60;this.vy=120;this.rot=.6;this.face=1;this.air=AIR[s.up.air-1]+6*mb('bett');this.maxAir=this.air;this.hz=0;this.cd=0;this.inv=0;this.got={};this.n=0;this.cap=BAG[s.up.bag-1];this.shots=[];this.out=0;this.end=false;this.t=0;this.coins=0;this.shells=0;this.ink=[];this.q=null;this.steer=false;this.fly=[];this.warn=false;this.chase=null;this.flash=0;
    this.floor=x=>Z.h-250+sin(x*.0021+this.zone)*90+sin(x*.0057+this.zone*2)*38*(x<Z.w-1100?1:0);
    this.ceil=Z.deco==='eis'?x=>x<760?-9999:190+sin(x*.004)*60+Math.min(0,(x-1000)*1.2):()=>-9999;
    // Felsen
    this.blocks=[];for(let i=0;i<Math.round(Z.w/520);i++){for(let k=0;k<12;k++){const b={x:750+r()*(Z.w-2050),y:430+r()*(Z.h-1000),rx:90+r()*120,ry:46+r()*46};if(this.blocks.every(q=>hyp(q.x-b.x,(q.y-b.y)*1.4)>420)){b.d=[0,1,2].map(()=>[r()*1.4-.7,Math.floor(r()*DECO[Z.deco].length),.45+r()*.4]);this.blocks.push(b);break}}}
    // Deko am Boden
    this.dec=[];for(let x=60;x<Z.w-40;x+=70+r()*130){if(x>Z.w-700&&x<Z.w-180)continue;this.dec.push({x,k:Math.floor(r()*DECO[Z.deco].length),s:.7+r()*.65,f:r()<.5?-1:1,p:r()*9})}
    // Blubberquellen
    this.vents=[];const nv=Math.round(Z.w/950);for(let i=0;i<nv;i++){const x=900+i*(Z.w-1500)/(nv-1||1)+r()*160-80;this.vents.push({x,y:this.floor(x),t:0})}
    this.pearlDay=!s.done&&Task.list().some((t,i)=>t.k==='pearl'&&!Task.done(t,i))&&DAYS[s.ch].z===this.zone;
    // Gefahren (steigern sich mit den Tagen)
    const R=Math.random,free=()=>{for(let k=0;k<30;k++){const x=850+R()*(Z.w-2050),y=260+R()*(this.floor(x)-420);if(this.open(x,y,70))return{x,y}}return{x:1200,y:400}};this.free=free;
    this.jel=[];const nj=Z.jelly+(s.ch>=3&&Z.id===1?2:0);for(let i=0;i<nj;i++){const q=free();this.jel.push({...q,y0:q.y,p:R()*9,a:60+R()*70})}
    this.urc=[];for(let i=0;i<Z.urch;i++){const x=1000+R()*(Z.w-2200);if(this.vents.some(v=>Math.abs(v.x-x)<110))continue;this.urc.push({x,y:this.floor(x)-14,p:R()*9})}
    this.cur=[];for(let i=0;i<(Z.cur||0);i++){const q=free();this.cur.push({x:q.x,y:q.y,w:460,h:190,d:R()<.5?-1:1})}
    this.gey=[];for(let i=0;i<(Z.gey||0);i++){const x=1100+i*(Z.w-2400)/Z.gey+R()*120;if(this.vents.some(v=>Math.abs(v.x-x)<120))continue;this.gey.push({x,y:this.floor(x),p:R()*5})}
    this.icy=[];for(let i=0;i<(Z.ice||0);i++){const x=1300+i*(Z.w-2600)/Z.ice+R()*200;this.icy.push({x,y:0,st:0,t:0})}
    this.chests=[];for(let i=0;i<Z.chest;i++){const x=1100+R()*(Z.w-2300);this.chests.push({x,y:this.floor(x)-6,o:0,c:4+Math.round(s.ch*1.6)+irnd(0,5)})}
    // Fische
    this.fish=[];this.kinds=Z.fish.filter(f=>f[1]<=(s.done?99:s.ch));this.maxF=17+Math.round(Z.w/700);
    if(s.ch===1&&!s.seen.t_yay){for(let i=0;i<3;i++)this.spawn('tomate',560+i*170,260+i*70)}
    for(let i=0;i<this.maxF;i++)this.spawnRandom(true);
    for(let i=0;i<(has('laterne')?3:1);i++)if(i<2&&has('laterne')||R()<(s.ch<4?.35:.65)){const q=free();this.spawn('gold',q.x,q.y)}
    if(has('pips'))Pips.start(this);
    this.pl=[];if(s.ch>=Z.plant[0]||s.done)for(let i=0;i<Z.plant[1];i++){const x=700+R()*(Z.w-1900);this.pl.push({x,y:this.floor(x)+4,on:true,p:R()*9})}
    this.wd=[];if(s.haus.on)for(let i=0;i<8;i++){const x=620+(i+R())*(Z.w*.72-620)/8,y=260+R()*Math.max(60,this.floor(x)-420);this.wd.push({x,y:this.open(x,y,50)?y:this.floor(x)-34,p:R()*9,on:true})}
    this.sch=0;this.resv=false;this.lt=40;this.babies=null;this.boss=null;this.bx=Z.w-430;this.by=this.floor(this.bx);
    if(this.pearlDay){this.boss=Object.create(BOSS[this.zone]);this.boss.start(this)}
    this.camX=0;this.camY=0;this.cam(1);
    if(s.ch===1){this.tut=s.seen.t_yay?9:0;if(this.tut===0)Dialog.tip('t_swim')}else this.tut=9;
    if(this.pearlDay)Dialog.tip('t_right',{});
    this.bg();
  },
  open(x,y,r){return y<this.floor(x)-r&&y>this.ceil(x)+r&&this.blocks.every(b=>((x-b.x)/(b.rx+r))**2+((y-b.y)/(b.ry+r))**2>1)},
  spawn(id,x,y,o={}){const F=FISH[id],s=G.save,big=!F.sw&&id!=='gold'&&id!=='pilz'&&Math.random()<.1+s.ch*.008&&s.ch>2;const f={id,F,x,y,y0:y,vx:(Math.random()<.5?-1:1)*F.s,vy:0,hits:F.hits+(big?2:0),big,sc:big?1.5:1,p:rnd(9),st:'swim',t:rnd(3),a:1,...o};f.max=f.hits;this.fish.push(f);return f},
  spawnRandom(first){let tot=this.kinds.reduce((a,k)=>a+k[2],0),q=Math.random()*tot,id=this.kinds[0][0];
    const want=Task.list().filter((t,i)=>t.k==='col'&&!Task.done(t,i)).map(t=>t.id);for(const k of this.kinds){q-=k[2]*1;if(q<=0){id=k[0];break}}
    const w=this.kinds.find(k=>want.includes(k[0]));if(w&&Math.random()<.35)id=w[0];
    let p;for(let k=0;k<20;k++){p=this.free();if(first||hyp(p.x-this.x,p.y-this.y)>800)break}
    if(FISH[id].floor){const x=p.x;this.spawn(id,x,this.floor(x)-24)}else if(FISH[id].sw){const g={x:p.x,y:p.y,vx:FISH[id].s*(Math.random()<.5?-1:1)};for(let i=0;i<FISH[id].sw;i++)this.spawn(id,p.x+rnd(-60,60),p.y+rnd(-40,40),{vx:g.vx})}else this.spawn(id,p.x,p.y)},
  resize(){this.bg&&this.Z&&this.bg()},
  bg(){},
  leave(){Dialog.clear();G.save.seen.dived=1},
  // ---- Steuerung ----
  targets(){const L=this.fish.filter(f=>f.st==='swim');if(this.boss&&this.boss.targets)L.push(...this.boss.targets());return L},
  down(x,y){if(this.end||this.out)return;const wx=x+this.camX,wy=y+this.camY;
    if(this.boss&&this.boss.tap&&this.boss.tap(wx,wy))return;
    let b=null,bd=78;for(const f of this.targets()){const d=hyp(f.x-wx,f.y-wy)-(f.r||0);if(d<bd){bd=d;b=f}}
    if(b){this.chase=b;this.chT=G.t+3;this.steer=false}else{this.steer=true;this.chase=null}},
  up(){this.steer=false},
  fire(){if(this.end||this.out)return;let b=null,bd=GUN[G.save.up.gun-1].r+60;for(const f of this.targets()){const d=hyp(f.x-this.x,f.y-this.y)-(f.r||0);if(d<bd){bd=d;b=f}}if(b){this.chase=b;this.chT=G.t+1.2}else this.shoot(this.x+this.face*300,this.y+this.rot*200*this.face,null)},
  shoot(tx,ty,tg){const g=GUN[G.save.up.gun-1];if(this.cd>0)return false;this.cd=g.cd;const a=Math.atan2(ty-this.y,tx-this.x);this.face=cos(a)<0?-1:1;
    for(let i=0;i<g.n;i++){const q=a+(i-(g.n-1)/2)*.16;this.shots.push({x:this.x+cos(a)*50,y:this.y+sin(a)*40,vx:cos(q)*g.v,vy:sin(q)*g.v,l:g.r/g.v,tg})}
    this.sh=.2;Snd.sfx('shoot',rnd(.9,1.15));return true},
  hurt(n,fx=0,fy=0){if(this.inv>0||this.end)return;if(has('schutz')&&!(this.sch>0)){this.sch=20;this.inv=1.1;Snd.sfx('pop',.7);this.p.burst(this.x,this.y,22,'bub','#fff',260);return}this.inv=1.3;this.air=Math.max(1,this.air-n);this.vx+=fx;this.vy+=fy;this.flash=.35},
  addIng(id,n=1){let k=Math.min(n,this.cap-this.n);if(k<=0)return 0;this.got[id]=(this.got[id]||0)+k;this.n+=k;Task.add('col',id,k);if(this.n>=this.cap)Dialog.tip('t_full');return k},
  collect(f){const s=G.save;if(f.id==='gold'){if(s.ch>=4){this.shells+=3}else this.coins+=12;s.book.gold=(s.book.gold||0)+1;Snd.sfx('win');this.p.burst(f.x,f.y,18,'star','#ffe14d',240);for(let i=0;i<3;i++)this.fly.push({s:iconSpr(s.ch>=4?'shell':'coin'),x:f.x-this.camX+i*14,y:f.y-this.camY,t:-i*.1,to:'coin'})}
    else{const n=f.big?3:1;if(this.n>=this.cap){if(G.t>(this.fullT||0)){this.fullT=G.t+3;Snd.sfx('no');Dialog.tip('t_full')}return}
      const k=this.addIng(f.F.ing,n);s.book[f.id]=(s.book[f.id]||0)+1;for(let i=0;i<k;i++)this.fly.push({s:ingSpr(f.F.ing),x:f.x-this.camX+i*16,y:f.y-this.camY,t:-i*.12,to:'bag'});Snd.sfx('get')}
    Snd.sfx('pop');this.p.burst(f.x,f.y,12,'bub','#fff',190);this.p.burst(f.x,f.y-10,4,'heart','#ff6f91',90,{vy:-90,life:1});f.st='free';f.t=0;f.vx=(f.x>this.x?1:-1)*320;f.vy=-60;
    if(this.tut===2){this.tut=3;Dialog.tip('t_yay',{once:1});Dialog.tip('t_air',{once:1})}else if(Math.random()<.16)Dialog.quick(pick(['l1','l2','l3']))},
  finish(){if(this.end)return;this.end=true;this.endT=0;this.steer=false;this.chase=null;Dialog.clear();Snd.sfx('air');const s=G.save;for(const k in this.got)s.inv[k]=(s.inv[k]||0)+this.got[k];s.coins+=this.coins;s.shells+=this.shells;s.haus.holz+=this.hz;s.phase='evening';s.dives=(s.dives||0)+1;Hub.greeted=false;Hub.x=560;Hub.cam=undefined;Save.now()},
  pearl(){const s=G.save;s.pearls++;Task.add('pearl');this.p.burst(this.x,this.y,30,'star',['#fff6cf','#ffe14d'],320);burstScreen();Snd.sfx('fan');this.pearlT=G.t;this.pearlDay=false;Save.now()},
  // ---- Ablauf ----
  cam(k){const Z=this.Z,tx=clamp(this.x-G.W/2+this.face*70,0,Math.max(0,Z.w-G.W)),ty=clamp(this.y-G.H/2,-90,Math.max(-90,Z.h-G.H));this.camX=lerp(this.camX,tx,k);this.camY=lerp(this.camY,ty,k)},
  upd(dt){
    this.t+=dt;this.p.upd(dt);const s=G.save,Z=this.Z;
    for(const f of this.fly){f.t+=dt*1.7}this.fly=this.fly.filter(f=>{if(f.t>=1){Snd.sfx('tap',1.4);this.bagT=G.t;return false}return true});
    this.flash=Math.max(0,this.flash-dt);this.ink=this.ink.filter(i=>(i.t-=dt)>0);
    if(this.end){this.endT+=dt;this.y-=Math.min(520,200+this.endT*500)*dt;this.x+=sin(G.t*3)*20*dt;this.cam(1-Math.pow(.01,dt));if(!this.res&&(this.y<40||this.endT>1.6)){this.res=true;this.resT=G.t;Snd.sfx('splash')}return}
    this.res=false;
    // Luft
    const calm=this.boss&&this.boss.active&&!this.boss.useAir;
    if(!calm&&!Dialog.on&&this.tut>1&&!(this.y<60))this.air-=dt;if(this.y<60)this.air=Math.min(this.maxAir,this.air+dt*30);if(calm)this.air=Math.min(this.maxAir,this.air+dt*4);
    if(this.air<this.maxAir*.22&&!this.warn){this.warn=true;Dialog.tip('t_low')}if(this.air>this.maxAir*.5)this.warn=false;
    if(this.air<=0&&has('reserve')&&!this.resv){this.resv=true;this.air=this.maxAir*.45;this.warn=false;Snd.sfx('air');this.p.burst(this.x,this.y,20,'bub','#fff',220);Dialog.clear();Dialog.tip('t_resv')}
    if(this.sch>0&&(this.sch-=dt)<=0)Snd.sfx('trap',1.2);
    if(has('laterne')&&(this.lt-=dt)<0){this.lt=50;if(!this.fish.some(f=>f.id==='gold')){const q=this.free();this.spawn('gold',q.x,q.y)}}
    if(this.pp)Pips.upd(this,dt);
    if(this.air<=0){Dialog.clear();this.finish();Dialog.tip('t_out');return}
    // Schwimmen
    this.cd-=dt;this.inv-=dt;this.sh=(this.sh||0)-dt;const sp=SPEED[s.up.fin-1]*(1+.04*mb('kamin'));let ax=0,ay=0,want=false;
    if(this.steer&&G.ptr.down){const dx=G.ptr.x+this.camX-this.x,dy=G.ptr.y+this.camY-this.y,d=hyp(dx,dy);if(d>26){const k=Math.min(1,d/130);ax=dx/d*k;ay=dy/d*k;want=true}}
    else if(this.chase){const f=this.chase,ok=f.st==='swim'||f.alive;if(!ok||G.t>this.chT)this.chase=null;else{const dx=f.x-this.x,dy=f.y-this.y,d=hyp(dx,dy)-(f.r||0),g=GUN[s.up.gun-1];if(d>g.r*.86){ax=dx/hyp(dx,dy);ay=dy/hyp(dx,dy);want=true}else if(this.cd<=0){const tt=d/g.v;if(this.shoot(f.x+(f.vx||0)*tt*.8,f.y+(f.vy||0)*tt*.8,f))this.chase=null}}}
    const acc=want?5.5:2.2;this.vx+=(ax*sp-this.vx)*Math.min(1,acc*dt);this.vy+=(ay*sp-this.vy)*Math.min(1,acc*dt);
    for(const q of this.cur)if(Math.abs(this.x-q.x)<q.w/2&&Math.abs(this.y-q.y)<q.h/2)this.vx+=q.d*560*dt;
    this.x+=this.vx*dt;this.y+=(this.vy+sin(G.t*2)*7)*dt;this.solid(this,34);
    this.x=clamp(this.x,50,Z.w-50);this.y=Math.max(18,this.y);
    if(Math.abs(this.vx)>24)this.face=this.vx<0?-1:1;const tr=clamp(Math.atan2(this.vy,Math.abs(this.vx)+40),-1.1,1.1);this.rot=lerp(this.rot,tr,Math.min(1,dt*6));this.sp=hyp(this.vx,this.vy);
    if(this.sp>90&&Math.random()<dt*5)this.p.add({x:this.x-this.face*50,y:this.y+rnd(-6,14),vy:-60,k:'bub',r:rnd(3,7),life:1.1});if(Math.random()<dt*1.4)this.p.add({x:this.x+this.face*62,y:this.y-22,vy:-90,k:'bub',r:rnd(4,8),life:1.3});
    this.cam(1-Math.pow(.004,dt));
    // Einführung
    if(this.tut===0&&this.x>470){this.tut=1;Dialog.tip('t_shoot',{once:1})}
    if(this.tut===3&&this.n>=6){this.tut=4;Dialog.tip('t_boat',{once:1})}
    if(s.ch>1&&!s.seen.t_big&&this.fish.some(f=>f.max>1&&f.id!=='gold'&&f.st==='swim'&&hyp(f.x-this.x,f.y-this.y)<330))Dialog.tip('t_big',{once:1});
    if(s.ch>=3&&!s.seen.t_plant&&this.pl.some(f=>f.on&&hyp(f.x-this.x,f.y-this.y)<420))Dialog.tip('t_plant',{once:1});
    if(!s.seen.t_jelly&&this.jel.some(f=>hyp(f.x-this.x,f.y-this.y)<360))Dialog.tip('t_jelly',{once:1});
    if(!s.seen.t_chest&&this.chests.some(f=>hyp(f.x-this.x,f.y-this.y)<420))Dialog.tip('t_chest',{once:1});
    // Fische
    const dif=1+Math.min(.45,s.ch*.018);
    for(const f of this.fish){f.t+=dt;f.p+=dt*(4+Math.abs(f.vx)*.05);
      if(f.st==='swim'){const F=f.F,dx=f.x-this.x,dy=f.y-this.y,d=hyp(dx,dy);
        if(F.floor){f.x+=f.vx*dt*(d<200?1.9:1)*dif;f.y=this.floor(f.x)-24;if(f.t>3){f.t=rnd(1);if(Math.random()<.5)f.vx*=-1}}
        else{let sp=F.s*dif*(f.big?.7:1);const fl=F.flee&&d<210&&this.tut>2;
          if(fl){f.vx=lerp(f.vx,dx/d*sp*(1+F.flee),dt*3);f.vy=lerp(f.vy,dy/d*sp*(1+F.flee)*.7,dt*3)}
          else{const dir=f.vx<0?-1:1;let v=sp;if(F.dash)v=sp*(.35+1.5*Math.max(0,sin(f.t*1.6))**3);f.vx=lerp(f.vx,dir*v,dt*2);f.vy=lerp(f.vy,(f.y0-f.y)*.5+(F.wav?sin(f.t*2.6)*70:sin(f.t*1.3)*14)+(F.ver?sin(f.t*.8)*50:0),dt*3)}
          f.x+=f.vx*dt;f.y+=f.vy*dt;const ox=f.x,oy=f.y;if(this.solid(f,30*f.sc,true)){if(Math.abs(f.x-ox)>.4)f.vx=Math.sign(f.x-ox)*Math.abs(f.vx||40);f.y0=f.y+Math.sign(f.y-oy)*40}
          if(f.y<90){f.y=90;f.y0=160}}
        if(f.x<420&&s.ch>1||f.x<120){f.vx=Math.abs(f.vx)}if(f.x>Z.w-(this.boss?900:90))f.vx=-Math.abs(f.vx);
        if(f.wob>0)f.wob-=dt}
      else if(f.st==='trap'){f.y-=26*dt;f.x+=sin(f.t*2)*10*dt;if(f.y<70)f.y=70;const R=72+f.sc*22;if(hyp(f.x-this.x,f.y-this.y)<R)this.collect(f);else if(hyp(f.x-this.x,f.y-this.y)<R+90&&this.n<this.cap){f.x+=(this.x-f.x)*dt*2.2;f.y+=(this.y-f.y)*dt*2.2}
        if(f.t>14){f.st='swim';f.hits=1;f.y0=f.y+60;Snd.sfx('pop');this.p.burst(f.x,f.y,8,'bub','#fff',120)}}
      else if(f.st==='free'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.a=1-f.t/1.3}}
    this.fish=this.fish.filter(f=>f.a>0);if(this.fish.length<this.maxF*.75&&Math.random()<dt*.8)this.spawnRandom(false);
    for(const q of this.pl)if(q.on&&hyp(q.x-this.x,q.y-20-this.y)<82){if(this.n>=this.cap)continue;q.on=false;this.addIng('salat');s.book.salat=(s.book.salat||0)+1;Snd.sfx('get');this.fly.push({s:ingSpr('salat'),x:q.x-this.camX,y:q.y-20-this.camY,t:0,to:'bag'});this.p.burst(q.x,q.y-20,10,'dot',['#7ed957','#b7f07e'],150)}
    for(const q of this.wd)if(q.on){q.p+=dt;const d=hyp(q.x-this.x,q.y-this.y);if(d<380&&!s.seen.t_holz)Dialog.tip('t_holz',{once:1});if(d<84){q.on=false;this.hz++;Snd.sfx('get');Snd.sfx('chop',1.4);this.fly.push({s:iconSpr('holz'),x:q.x-this.camX,y:q.y-this.camY,t:0,to:'bag'});this.p.burst(q.x,q.y,10,'dot',['#c98644','#f2cf98'],160)}}
    // Schüsse
    for(const b of this.shots){b.l-=dt;if(b.tg&&(b.tg.st==='swim'||b.tg.alive)){const dx=b.tg.x-b.x,dy=b.tg.y-b.y,d=hyp(dx,dy)||1,v=hyp(b.vx,b.vy);b.vx=lerp(b.vx,dx/d*v,Math.min(1,dt*7));b.vy=lerp(b.vy,dy/d*v,Math.min(1,dt*7))}
      b.x+=b.vx*dt;b.y+=b.vy*dt;let hit=null;for(const f of this.fish)if(f.st==='swim'&&hyp(f.x-b.x,f.y-b.y)<f.F.r*f.sc+15){hit=f;break}
      if(hit){b.l=0;hit.hits--;hit.wob=.3;if(hit.hits<=0){hit.st='trap';hit.t=0;Snd.sfx('trap');if(this.tut===1){this.tut=2;Dialog.tip('t_grab',{once:1})}}else Snd.sfx('hit');this.p.burst(b.x,b.y,6,'bub','#fff',110)}
      else if(this.boss&&this.boss.shot&&this.boss.shot(b)){b.l=0;this.p.burst(b.x,b.y,7,'bub','#fff',120)}
      else if(b.l<=0||b.y>this.floor(b.x)){b.l=0;this.p.burst(b.x,b.y,4,'bub','#fff',70)}}
    this.shots=this.shots.filter(b=>b.l>0);
    // Quellen, Truhen
    for(const v of this.vents){v.t-=dt;if(v.t<=0){if(Math.random()<dt*7)this.p.add({x:v.x+rnd(-14,14),y:v.y-20,vy:rnd(-130,-80),vx:rnd(-8,8),k:'bub',r:rnd(5,12),life:rnd(1,1.7)});if(Math.abs(v.x-this.x)<64&&this.y>v.y-210&&this.air<this.maxAir-3){v.t=22;this.air=Math.min(this.maxAir,this.air+this.maxAir*.38);Snd.sfx('air');this.p.burst(this.x,this.y,16,'bub','#fff',200);this.airT=G.t}}}
    for(const q of this.chests){if(!q.o&&hyp(q.x-this.x,q.y-30-this.y)<88){q.o=.01;if(has('schluessel')){q.c*=2;this.shells++;this.fly.push({s:iconSpr('shell'),x:q.x-this.camX,y:q.y-60-this.camY,t:-.5,to:'coin'})}this.coins+=q.c;Task.add('chest');Snd.sfx('coin');Snd.sfx('good');this.p.burst(q.x,q.y-40,14,'star','#ffd23f',220,{g:200});this.p.add({x:q.x,y:q.y-80,vy:-50,k:'txt',s:'+'+q.c,r:36,col:'#ffe14d',life:1.5});for(let i=0;i<4;i++)this.fly.push({s:iconSpr('coin'),x:q.x-this.camX,y:q.y-50-this.camY,t:-i*.1,to:'coin'})}if(q.o)q.o=Math.min(1,q.o+dt*3)}
    // Gefahren
    for(const j of this.jel){j.p+=dt;j.y=j.y0+sin(j.p*.9)*j.a;if(hyp(j.x-this.x,j.y-this.y)<62&&this.inv<=0){this.hurt(7,(this.x-j.x)*5,(this.y-j.y)*5);Snd.sfx('zap');this.p.burst(this.x,this.y,8,'star','#ffe14d',200)}}
    for(const j of this.urc)if(hyp(j.x-this.x,j.y-this.y)<54&&this.inv<=0){this.hurt(5,(this.x-j.x)*4,-260);Snd.sfx('ouch')}
    for(const g of this.gey){const q=(this.t+g.p)%5;g.on=q>3.4;if(g.on){if(Math.random()<dt*30)this.p.add({x:g.x+rnd(-24,24),y:g.y-10,vy:rnd(-520,-360),k:'bub',r:rnd(6,14),life:rnd(.6,1)});if(Math.abs(g.x-this.x)<52&&this.y>g.y-420){this.vy-=1700*dt;if(this.inv<=0){this.hurt(6);Snd.sfx('ouch')}}}else if(q>2.6&&Math.random()<dt*14)this.p.add({x:g.x+rnd(-12,12),y:g.y-8,vy:-80,k:'bub',r:4,life:.6})}
    for(const i of this.icy){const top=this.ceil(i.x)+6;if(i.st===0){i.y=top;if(Math.abs(i.x-this.x)<150&&this.y>top){i.st=1;i.t=.75;Snd.sfx('tick')}}else if(i.st===1){i.t-=dt;if(i.t<=0){i.st=2;i.v=60}}else if(i.st===2){i.v+=620*dt;i.y+=i.v*dt;if(hyp(i.x-this.x,i.y+50-this.y)<56&&this.inv<=0){this.hurt(6,0,200);Snd.sfx('ouch');i.st=3}if(i.y>this.floor(i.x)-60)i.st=3;if(i.st===3){i.t=9;Snd.sfx('chop');this.p.burst(i.x,i.y+50,12,'dot',['#dff6ff','#9fdcff'],200)}}else{i.t-=dt;if(i.t<=0)i.st=0}}
    if(this.boss)this.boss.upd(this,dt);
  },
  solid(o,r,fish){let hit=false;const f=this.floor(o.x)-r;if(o.y>f){o.y=f;if(o.vy>0)o.vy*=-.2;hit=true}const q=this.ceil(o.x)+r;if(o.y<q){o.y=q;if(o.vy<0)o.vy*=-.2;hit=true}
    for(const b of this.blocks){const dx=(o.x-b.x)/(b.rx+r),dy=(o.y-b.y)/(b.ry+r),d=dx*dx+dy*dy;if(d<1&&d>0){const k=1/Math.sqrt(d);o.x=b.x+dx*k*(b.rx+r);o.y=b.y+dy*k*(b.ry+r);hit=true}}return hit},
  // ---- Bild ----
  draw(){
    const Z=this.Z,t=G.t,X=this.camX,Y=this.camY,W=G.W,H=G.H,s=G.save;
    const q0=clamp(Y/Z.h,0,1),mixTop=Y<0?0:q0;c.fillStyle=lg(0,-Y*.55,0,-Y*.55+Z.h*.8,Z.top,Z.mid,Z.bot);c.fillRect(0,0,W,H);
    // ferne Kulisse
    for(const[k,al,ofs]of[[.18,.16,150],[.36,.24,60]]){c.fillStyle=Z.dark?`rgba(10,16,60,${al+.15})`:Z.deco==='feuer'?`rgba(60,16,50,${al+.12})`:`rgba(10,60,110,${al})`;c.beginPath();c.moveTo(-10,H+10);const by=H-ofs-(Y-(Z.h-H))*k*.55;for(let x=-10;x<=W+40;x+=40){const w=x+X*k;c.lineTo(x,by-sin(w*.004+k*9)*70-sin(w*.011+k*3)*36-Math.max(0,sin(w*.0023+k*40))*120)}c.lineTo(W+40,H+10);c.fill()}
    // Lichtstrahlen
    if(!Z.dark&&Y<900){c.save();c.globalAlpha=clamp(1-Y/900,0,1)*(Z.deco==='feuer'?.12:.2);for(let i=0;i<5;i++){const x=((i*330-X*.3)%(W+500)+W+500)%(W+500)-200+sin(t*.4+i)*30;c.fillStyle=lg(0,-Y-20,0,760-Y*.6,'#fff','rgba(255,255,255,0)');c.beginPath();c.moveTo(x,-10);c.lineTo(x+90,-10);c.lineTo(x-90,760);c.lineTo(x-260,760);c.fill()}c.restore()}
    // Schwebeteilchen
    c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<26;i++){const x=((i*173-X*.6+sin(t+i)*12)%W+W)%W,y=((i*97-Y*.6-t*9)%H+H)%H;c.fillRect(x,y,3,3)}
    c.save();c.translate(-X,-Y);
    if(Y<120)this.surface();
    if(this.zone===3)this.ship();
    const vis=(x,w)=>x+w>X&&x-w<X+W;
    for(const q of this.cur)if(vis(q.x,q.w))for(let i=0;i<9;i++){const u=((i*61+t*300)%q.w);const xx=q.x+(q.d>0?-q.w/2+u:q.w/2-u),yy=q.y-q.h/2+(i*47%q.h);c.globalAlpha=.5*sin(u/q.w*Math.PI);line([[xx,yy],[xx-q.d*60,yy]],6,'#fff');line([[xx-q.d*12,yy-10],[xx,yy],[xx-q.d*12,yy+10]],5,'#fff');c.globalAlpha=1}
    for(const b of this.blocks)if(vis(b.x,b.rx+60)){for(const[u,k,sc]of b.d)this.deco(k,b.x+u*b.rx*.8,b.y-b.ry*Math.sqrt(1-(u*.8)**2)+7,sc,1,u*9);put(spr('blk'+this.zone+Math.round(b.rx),b.rx*2+20,b.ry*2+20,()=>{const r=seeded(b.rx);c.beginPath();for(let i=0;i<=26;i++){const a=i/26*TAU,k=1-.05*sin(a*5+b.rx);c.lineTo(cos(a)*b.rx*k,sin(a)*b.ry*k)}c.closePath();c.fillStyle=lg(0,-b.ry,0,b.ry,Z.gnd,Z.gnd2);c.fill();ink(4);c.stroke();for(let i=0;i<7;i++)el((r()-.5)*b.rx*1.3,(r()-.3)*b.ry*.9,6+r()*10,4+r()*5,Z.gnd2,0)}),b.x,b.y)}
    // Decke (Eishöhle)
    if(this.ceil(2000)>-999&&Y<420){c.beginPath();c.moveTo(X-20,-400);for(let x=X-20;x<=X+W+30;x+=30)c.lineTo(x,Math.max(-400,this.ceil(x)));c.lineTo(X+W+30,-400);c.closePath();c.fillStyle=lg(0,-100,0,280,'#8fd0f2','#eefaff');c.fill();ink(4);c.stroke()}
    for(const i of this.icy)if(i.st<3&&vis(i.x,40))at(i.x+(i.st===1?sin(t*50)*4:0),i.y,1,1,0,()=>path('M-26 -8 L26 -8 L4 96Z','#c8f0ff'));
    for(const d of this.dec)if(vis(d.x,140))this.deco(d.k,d.x,this.floor(d.x)+10,d.s*(1+0),d.f,d.p);
    for(const v of this.vents)if(vis(v.x,60)){at(v.x,v.y+8,1,1,0,()=>{path('M-44 0 C-36 -20 -26 -34 -20 -36 L20 -36 C26 -34 36 -20 44 0Z','#8ea3c4');el(0,-36,20,7,v.t>0?'#5b6b8c':'#c9f4ff')});if(v.t<=0)put(bubSpr(),v.x,v.y-84+sin(t*3)*7,1.75);if(v.t<=0)at(v.x,v.y-84+sin(t*3)*7,1,1,0,()=>text('O₂',0,2,24,'#fff','center',5))}
    for(const g of this.gey)if(vis(g.x,60))at(g.x,g.y+8,1,1,0,()=>{path('M-40 0 L-20 -38 L20 -38 L40 0Z','#4a3042');el(0,-38,20,7,g.on?'#ffe14d':'#ff8a2b')});
    for(const q of this.chests)if(vis(q.x,60))at(q.x,q.y,1.15,1.15,0,()=>{if(q.o){at(0,-20,1,1,0,()=>path('M-30 -8 C-30 -34 30 -34 30 -8 L26 2 L-26 2Z','#d18a42'));el(0,-14,22,8,'#ffd23f',3)}rr(-29,-18,58,30,5,'#b9753a');path('M-29 -4 L29 -4',null,3);rr(-7,-22,14,15,3,'#ffc928',3);if(!q.o){c.fillStyle='rgba(255,240,150,.25)';if(Math.floor(t*2)%2)star(24,-40,9,'#fff6b0',0)}});
    for(const u of this.pl)if(u.on&&vis(u.x,60))at(u.x,u.y,1.05,1.05,0,()=>salat(t+u.p));
    for(const u of this.wd)if(u.on&&vis(u.x,60))put(iconSpr('holz'),u.x,u.y+sin(u.p*1.6)*6,1.25,sin(u.p)*.15);
    this.ground();
    if(this.boss&&this.boss.drawBack)this.boss.drawBack(this);
    for(const j of this.urc)if(vis(j.x,60))put(spr('urch',90,90,()=>{for(let i=0;i<16;i++)at(0,0,1,1,i*TAU/16,()=>path('M-5 -16 L0 -37 L5 -16Z','#6a3fa8',3));el(0,0,22,20,'#8a5ad0');eye(-7,-3,5.5);eye(8,-3,5.5);arc(0,11,5,Math.PI+.4,TAU-.4,3)}),j.x,j.y);
    for(const f of this.fish)if(vis(f.x,90)&&f.y>Y-90&&f.y<Y+H+90)this.fishDraw(f);
    for(const j of this.jel)if(vis(j.x,60)){const k=1+.08*sin(j.p*4);at(j.x,j.y,k,2-k,0,()=>put(spr('jel'+Math.floor((j.p*3)%4),110,150,()=>{const f=Math.floor((j.p*3)%4);for(let i=0;i<5;i++){const x=-24+i*12;path(`M${x} 4 C${x+(f-1.5)*6} 24 ${x-(f-1.5)*7} 40 ${x+(f-1.5)*4} 62`,null,7);path(`M${x} 4 C${x+(f-1.5)*6} 24 ${x-(f-1.5)*7} 40 ${x+(f-1.5)*4} 62`,null,3,'#ffc2ef')}path('M-38 8 C-42 -50 42 -50 38 8 C28 16 20 2 10 10 C2 16 -6 2 -14 10 C-24 16 -30 2 -38 8Z','rgba(255,126,214,.92)');el(-14,-24,9,5,'rgba(255,255,255,.55)',0,-.5);eye(-10,-10,6);eye(11,-10,6);smile(1,2,4)}),0,0))}
    if(this.boss)this.boss.draw(this);
    for(const b of this.shots)put(bubSpr(),b.x,b.y,.82+.1*sin(t*30));
    // Flitz
    if(this.pp)Pips.draw(this);
    if(has('schutz')&&!(this.sch>0)&&!this.end){const k=1+.03*sin(t*4);el(this.x,this.y,84*k,70*k,'rgba(160,235,255,.13)',3,0,'rgba(230,250,255,.75)');arc(this.x,this.y,66,3.6,4.4,5,'rgba(255,255,255,.7)')}
    if(!(this.inv>0&&Math.floor(t*14)%2)){const su=Z.need==='warm'?'warm':Z.need==='fire'?'fire':Z.need==='lamp'?'lamp':null;
      const r=this.rot*this.face;at(this.x,this.y,this.face*.92,.92,r,()=>flitzSwim(t,{air:Math.min(6,s.up.air),fin:s.up.fin,gun:s.up.gun,hat:s.hat,suit:su,shoot:this.sh>0,fast:this.sp>120}));
      if(this.end)put(bubSpr(),this.x,this.y,4.6)}
    this.p.draw();
    c.restore();
    if(Z.dark)this.darkness();
    if(this.pearlT&&G.t-this.pearlT<2.4){const q=(G.t-this.pearlT)/2.4,k=backOut(q*3);at(W/2,H*.36,k*2.4,k*2.4,0,()=>{for(let i=0;i<10;i++)at(0,0,1,1,t+i*TAU/10,()=>path('M0 0 L-9 -80 L9 -80Z','rgba(255,240,150,.5)',0));ICON.pearl(1)})}
    for(const i of this.ink){c.globalAlpha=Math.min(1,i.t)*.86;at(i.x*W,i.y*H,i.s,i.s,i.r,()=>path('M0 -80 C40 -110 60 -50 96 -40 C120 0 70 20 84 64 C50 100 20 60 -10 92 C-60 90 -40 40 -92 34 C-110 -10 -60 -20 -66 -60 C-40 -96 -20 -60 0 -80Z','#4b2a7a',0));c.globalAlpha=1}
    if(this.flash>0){c.fillStyle=`rgba(255,80,90,${this.flash*.6})`;c.fillRect(0,0,W,H)}
    this.hud();
    if(this.end&&this.res)this.result();
  },
  deco(k,x,y,s,f,p){const n=this.Z.deco,L=DECO[n];const sway=(n==='gras'&&k!==1&&k!==2||n==='tang'&&k<2||n==='koralle'&&k===1)?sin(G.t*1.1+p)*.07:0;const sp=spr('dc_'+n+k,190,640,()=>L[k](0),.95);put(sp,x,y,s,sway,f)},
  fishDraw(f){const k=f.sc,dir=f.vx<0?-1:1,wb=f.wob>0?sin(f.wob*50)*6:0;
    if(f.st==='free'){put(fishSpr(f.id,Math.floor(f.p*2.4)%8),f.x,f.y,k,0,dir,f.a);return}
    if(f.F.glow&&f.st==='swim'){const R=70+8*sin(G.t*4+f.p);c.globalAlpha=.55;put(spr('gl'+f.F.glow,160,160,()=>{c.fillStyle=rg(0,0,78,f.F.glow,'rgba(255,230,120,0)');c.fillRect(-80,-80,160,160)}),f.x,f.y,R/78);c.globalAlpha=1}
    const tr=f.st==='trap',n=Math.floor(f.p*(tr?3:1.7))%8;put(fishSpr(f.id,n),f.x+wb,f.y,k,tr?sin(G.t*3+f.p)*.25:clamp((f.vy||0)/300,-.4,.4)*dir,dir);
    if(tr){const s=(f.F.sw?1.75:2.35)*k;put(bubSpr(),f.x,f.y,s*(f.t>11&&Math.floor(G.t*8)%2?1.06:1))}
    else if(f.max>1&&f.hits<f.max){for(let i=0;i<f.max;i++)el(f.x-(f.max-1)*9+i*18,f.y-46*k,6,6,i<f.max-f.hits?'#8fe3ff':'rgba(255,255,255,.35)',2.5)}},
  ground(){const Z=this.Z,X=this.camX,W=G.W,Y=this.camY;if(Y+G.H<Z.h-520)return;const x0=Math.floor(X/28)*28-28;c.beginPath();c.moveTo(x0,Z.h+60);for(let x=x0;x<=X+W+56;x+=28)c.lineTo(x,this.floor(x));c.lineTo(X+W+56,Z.h+60);c.closePath();c.fillStyle=lg(0,Z.h-380,0,Z.h,Z.gnd,Z.gnd2);c.fill();ink(4.5);c.stroke();
    c.fillStyle=Z.gnd2;for(let i=Math.floor(X/90);i<(X+W)/90+1;i++){const r=(i*7919%97)/97,x=i*90+r*60,y=this.floor(x)+26+r*110;c.beginPath();c.ellipse(x,y,9+r*13,5+r*5,0,0,TAU);c.fill()}},
  surface(){const X=this.camX,W=G.W,t=G.t;c.fillStyle=this.Z.deco==='feuer'?'#ffd9a8':'#d5f4ff';c.fillRect(X,-200,W,206);c.fillStyle='#fff';c.beginPath();c.moveTo(X-10,-6);for(let x=X-10;x<=X+W+20;x+=20)c.lineTo(x,sin(x*.02+t*2)*6-2);c.lineTo(X+W+20,12);for(let x=X+W+20;x>=X-10;x-=20)c.lineTo(x,sin(x*.02+t*2)*6+8);c.fill();
    if(X<700)at(300,-2+sin(t*1.6)*5,1.2,1.2,sin(t)*.03,()=>{path('M-90 -30 L90 -30 C78 24 -78 24 -90 -30Z','#ff6b57');path('M-84 -14 L84 -14',null,5,'#fff');at(-58,-28,.42,.42,0,()=>NPC.p(t,{talk:0}))})},
  ship(){const x=this.Z.w-430,y=this.floor(x)+10;if(x-700>this.camX+G.W)return;put(spr('ship',1240,900,()=>{c.translate(0,300);path('M-80 -120 L-74 -560 L-54 -560 L-50 -120Z','#7a5032');path('M200 -100 L212 -430 L230 -428 L226 -100Z','#7a5032');path('M-190 -470 L70 -486',null,18);path('M-190 -470 L70 -486',null,11,'#8f6240');path('M-180 -462 C-150 -380 -170 -320 -190 -260 C-120 -300 -90 -250 -40 -280 C0 -250 30 -290 60 -270 C40 -340 60 -400 60 -476Z','#cfc7ae');
      path('M-560 -170 C-540 40 -420 70 -300 74 L330 74 C460 60 540 -40 580 -230 L470 -190 L440 -110 L-430 -110 L-470 -190Z','#8a5a3b');path('M-500 -60 L500 -60 M-470 -10 L480 -10 M-420 36 L430 36',null,4,'#6a4228');for(let i=0;i<5;i++)el(-300+i*150,-36,24,24,i===2?'#2a4a6f':'#3a628c',5,0,'#5f3d24');path('M-60 -110 L-20 -30 L30 -60 L70 20 L130 74 L330 74 L330 -110Z','#234a70',5)},.8),x-110,y-290+0,1)},
  darkness(){const s=G.save,X=this.x-this.camX,Y=this.y-this.camY,lit=this.boss&&this.boss.light?this.boss.light:0,R=s.gear.lamp?360:210;
    if(!this.dk||this.dk.width!==Math.ceil(G.W/3)||this.dk.height!==Math.ceil(G.H/3)){this.dk=document.createElement('canvas');this.dk.width=Math.ceil(G.W/3);this.dk.height=Math.ceil(G.H/3)}
    const d=this.dk.getContext('2d');d.setTransform(1/3,0,0,1/3,0,0);d.globalCompositeOperation='copy';d.fillStyle=`rgba(6,9,40,${.86-.6*lit})`;d.fillRect(0,0,G.W+3,G.H+3);d.globalCompositeOperation='destination-out';
    const hole=(x,y,r,a=1)=>{const g=d.createRadialGradient(x,y,r*.25,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(x-r,y-r,r*2,r*2)};
    hole(X,Y,R);if(s.gear.lamp){const a=this.rot*this.face+(this.face<0?Math.PI:0);hole(X+cos(a)*230,Y+sin(a)*230,270,.9)}
    for(const f of this.fish)if(f.F.glow)hole(f.x-this.camX,f.y-this.camY,120,.9);for(const v of this.vents)if(v.t<=0)hole(v.x-this.camX,v.y-84-this.camY,110,.8);
    for(const q of this.dec)if(q.k!==3)if(q.x>this.camX-80&&q.x<this.camX+G.W+80)hole(q.x-this.camX,this.floor(q.x)-60*q.s-this.camY,120*q.s,.62);
    for(const j of this.jel)hole(j.x-this.camX,j.y-this.camY,90,.7);for(const q of this.chests)hole(q.x-this.camX,q.y-20-this.camY,80,.6);
    if(this.boss&&this.boss.holes)this.boss.holes(hole,this);
    c.imageSmoothingEnabled=true;c.drawImage(this.dk,0,0,this.dk.width*3,this.dk.height*3)},
  hud(){
    const W=G.W,H=G.H,a=clamp(this.air/this.maxAir,0,1),low=a<.22,s=G.save;
    if(!this.end){
      // Luft
      const bw=Math.min(300,W*.27),x=W/2-bw/2,y=G.H-52;const pu=low?1+.05*sin(G.t*12):1;
      at(W/2,y,pu,pu,0,()=>{rr(-bw/2,-17,bw,34,17,'rgba(14,30,66,.7)',4);if(a>.02)rr(-bw/2+4,-13,Math.max(26,(bw-8)*a),26,13,low?'#ff5d6c':a<.45?'#ffc928':'#6fdcff',0);rr(-bw/2+14,-9,Math.max(8,(bw-30)*a),6,3,'rgba(255,255,255,.55)',0);put(iconSpr('air'),-bw/2-6,0,1.05)});
      // Tasche
      const k=1+.25*Math.max(0,1-(G.t-(this.bagT||-9))*4);at(G.W-88,52,k,k,0,()=>{rr(-66,-32,132,64,20,this.n>=this.cap?'#ff9d3c':'rgba(16,36,70,.62)',3.5,'#fff');put(iconSpr('bag'),-36,0,.8);text(this.n+'/'+this.cap,24,1,25,'#fff')});
      Task.draw(20,16);if(has('kompass')&&!(this.boss&&this.boss.active))compass(this);if(has('reserve'))put(xSpr('reserve'),W/2+bw/2+30,y,.42,0,1,this.resv?.3:1);
      btn('boat',70,H-62,104,88,{icon:'boat',col:'blue',is:1.25,pulse:this.n>=this.cap||low,fn:()=>this.finish()});
      btn('fire',W-84,H-76,124,116,{icon:'bub',col:'green',is:1.75,r:58,fn:()=>this.fire(),pad:12});
      if(this.pearlDay&&this.boss&&!this.boss.active&&this.x<this.bx-620&&!this.boss.own){at(W-62,H*.42,1,1,0,()=>{const q=Math.abs(sin(G.t*4))*10;at(q,0,1,1,0,()=>{el(0,0,38,38,'rgba(16,36,70,.7)',4,0,'#fff');ICON.pearl(1);path('M44 -14 L62 0 L44 14Z','#ffd23f',4)})})}
      if(this.boss&&this.boss.hud)this.boss.hud(this);
      if(this.tut===1){const f=this.fish.filter(f=>f.st==='swim').sort((p,q)=>hyp(p.x-this.x,p.y-this.y)-hyp(q.x-this.x,q.y-this.y))[0];if(f)finger(f.x-this.camX,f.y-this.camY)}
      if(this.tut===2){const f=this.fish.find(f=>f.st==='trap');if(f)arrow(f.x-this.camX,f.y-this.camY-64)}
      if(this.tut===0){const x=this.x-this.camX+230,y=this.y-this.camY+70;finger(x,y)}
      if(this.tut===4)arrow(70,H-150)
    }
    for(const f of this.fly){if(f.t<0)continue;const q=ease(f.t),tx=f.to==='bag'?G.W-120:W/2,ty=f.to==='bag'?52:40;put(f.s,lerp(f.x,tx,q),lerp(f.y,ty,q)-sin(q*Math.PI)*70,1-.35*q)}
  },
  result(){const q=G.t-this.resT,k=backOut(q*2.2);veil(.5);box(()=>{at(512,330,k,k,0,()=>{panel(-330,-240,660,480);at(0,-176,1.25,1.25,0,ICON.bag);
      const L=Object.entries(this.got);if(!L.length)text('0',0,0,60,'#24365c');L.forEach(([id,n],i)=>{if(q<.35+i*.16)return;const X=((i%4)-(Math.min(4,L.length)-1)/2)*140,Y=-66+Math.floor(i/4)*116,b=backOut((q-.35-i*.16)*4);at(X,Y,b,b,0,()=>{put(ingSpr(id),-16,0,1.15);text('×'+n,38,8,32,'#24365c')})});
      const X_=[['coin',this.coins],['shell',this.shells],['holz',this.hz]].filter(z=>z[1]);X_.forEach(([i,v],j)=>{const x=(j-(X_.length-1)/2)*170;put(iconSpr(i),x-30,(L.length>8?186:140),1);text('+'+v,x+28,(L.length>8?187:141),32,'#24365c')})});
    if(q>.7)btn('ok',512,600,170,92,{icon:'ok',col:'green',pulse:1,is:1.25,fn:()=>go(Hub)})})}
};
