// Dorf am Strand: herumlaufen, Häuser betreten, schlafen
'use strict';
const isDay=()=>G.save.phase==='day', isNight=()=>G.save.phase==='night';
const maxZone=()=>{const s=G.save;let z=1;for(let i=1;i<=Math.min(s.ch,LASTDAY);i++)z=Math.max(z,DAYS[i].z);return z};
const known=()=>Object.keys(REC).filter(r=>REC[r].sp?G.save.rez[r]:REC[r].ch<=G.save.ch&&(r!=='torte'||G.save.ch>=22));
function cookable(){ // wie viele Gerichte mit dem Vorrat möglich sind (gierig, teuerste zuerst)
  const inv={...G.save.inv},rs=known().sort((a,b)=>REC[b].p-REC[a].p);let n=0;for(let go=1;go;){go=0;for(const r of rs)if(Object.entries(REC[r].need).every(([k,v])=>(inv[k]||0)>=v)){for(const k in REC[r].need)inv[k]-=REC[r].need[k];n++;go=1}if(n>40)break}return n}
const minDishes=()=>Math.min(3+Math.floor(G.save.ch/7),5);
function zoneHint(){ // Zonen, die für die offenen Aufgaben gebraucht werden
  const s=G.save;if(s.done)return[];const L=Task.list().filter((t,i)=>!Task.done(t,i)),D=DAYS[s.ch];if(L.some(t=>t.k==='pearl'))return[D.z];if(D.z&&L.some(t=>t.k==='col'))return[D.z];
  const miss=new Set();L.filter(t=>t.k==='cook').forEach(t=>{for(const k in REC[t.id].need)if((s.inv[k]||0)<REC[t.id].need[k]*Task.need(t))miss.add(k)});
  if(!miss.size)return D.z?[D.z]:[];const has=(z,k)=>ZONES[z].fish.some(f=>f[0]===k&&f[1]<=s.ch);let best=0,bn=0;for(let z=maxZone();z>=1;z--){const n=[...miss].filter(k=>has(z,k)).length;if(n>bn){bn=n;best=z}}return best?[best]:[]}
const SKY={day:['#5cc4f5','#c9f1ff'],evening:['#ff8a6b','#ffe0a3'],night:['#141c4d','#3c4a94']};
const B={ // Häuser
  steg:{x:330,icon:'dive',w:220},kueche:{x:860,icon:'cook',w:300},hut:{x:1300,icon:'bed',w:230},shop:{x:1730,icon:'shop',w:270},casino:{x:2200,icon:'dice',w:290},turm:{x:2700,icon:'book',w:240},
 angel:{x:92,icon:'angel',w:150},mine:{x:3190,icon:'hacke',w:260},hoehle:{x:3700,icon:'gem',w:330}};
function drawBeachHouse(k){
  if(k==='angel'){for(const x of[-56,56])rr(x-6,-30,12,30,3,'#5b3a24');rr(-70,-118,140,92,6,'#ffd76b');for(let i=0;i<5;i++)path(`M${-50+i*25} -114 L${-50+i*25} -30`,null,2.5,'#d9a640');path('M-88 -112 L0 -172 L88 -112Z','#4bb8ff');path('M-52 -126 L52 -126 M-26 -146 L26 -146',null,3,'#2a86d1');rr(-22,-88,44,62,16,'#7a4423');el(12,-56,4,4,'#ffc928',2);at(0,-196,.72,.72,0,()=>{rr(-46,-30,92,58,14,'#fff4dc');at(0,0,.95,.95,0,ICON.angel)});at(-52,-70,.5,.5,Math.PI/2,()=>FF.nudel(.3));path('M58 -112 C70 -96 52 -84 62 -66 C70 -52 54 -46 60 -34',null,3,'#fff')}
  if(k==='mine'){path('M-156 0 C-150 -120 -84 -190 0 -190 C84 -190 150 -120 156 0Z','#8a6a52');path('M-120 -60 C-90 -120 -50 -150 0 -156',null,6,'rgba(255,255,255,.22)');for(const[x,y]of[[-104,-34],[98,-52],[70,-128],[-66,-142]])el(x,y,13,8,'#6b4f3c',0);path('M-40 -186 C-34 -206 -20 -210 -12 -196 C-4 -214 12 -210 14 -194 C26 -206 40 -198 40 -182Z','#5fcf6a',3.5);rr(-46,-112,92,112,40,'#5d4336');rr(-36,-102,72,102,32,'#ffd76b');path('M0 -102 L0 0',null,3);el(10,-46,4.5,4.5,'#b9742a',2);for(const s of[-1,1]){rr(s*62-7,-108,14,108,4,'#a8744a')}rr(-82,-124,164,18,6,'#c98644');at(0,-150,.95,.95,0,()=>{rr(-40,-26,80,48,12,'#fff4dc');at(0,-2,.9,.9,0,ICON.hacke)});at(102,-14,.62,.62,0,()=>gemDraw(2));at(126,-10,.44,.44,.3,()=>gemDraw(5));at(-112,-12,.6,.6,0,()=>gemDraw(1));el(-62,-118,9,11,'#ffe14d',3)}
  if(k==='hoehle'){path('M-190 0 C-196 -90 -150 -150 -110 -176 C-90 -232 -20 -262 34 -240 C96 -236 130 -190 146 -150 C190 -120 200 -60 190 0Z','#8d93ad');path('M-150 -60 C-140 -120 -100 -150 -80 -160 M60 -218 C100 -206 116 -176 122 -152',null,6,'rgba(255,255,255,.35)');path('M-120 -30 L-100 -12 M130 -80 L150 -58 M60 -200 L74 -184',null,4,'#666c8a');path('M-84 0 C-90 -90 -50 -150 0 -150 C50 -150 90 -90 84 0Z','#231d4a');c.save();c.clip(P('M-84 0 C-90 -90 -50 -150 0 -150 C50 -150 90 -90 84 0Z'));c.fillStyle=rg(0,-30,110,'rgba(125,215,255,.7)','rgba(125,215,255,0)');c.fillRect(-110,-150,220,160);at(-44,-6,.8,.8,0,()=>gemDraw(1));at(40,-4,.95,.95,0,()=>gemDraw(4));at(4,0,.6,.6,.2,()=>gemDraw(3));c.restore();path('M-84 0 C-90 -90 -50 -150 0 -150 C50 -150 90 -90 84 0Z',null,5);for(const[x,y,r,g]of[[-128,-104,-.4,2],[120,-120,.35,5],[-30,-226,-.1,1],[150,-20,.3,3],[-160,-24,-.3,4]])at(x,y,.62,.62,r,()=>gemDraw(g))}
  if(k==='kueche'){rr(-150,-150,300,150,10,'#e8b06a');for(let i=0;i<7;i++)path(`M${-128+i*43} -146 L${-128+i*43} -4`,null,2.5,'#b9823f');
    path('M-186 -140 C-150 -190 -110 -262 0 -266 C110 -262 150 -190 186 -140 C140 -156 120 -130 90 -146 C60 -130 30 -156 0 -140 C-30 -156 -60 -130 -90 -146 C-120 -130 -140 -156 -186 -140Z','#f2c94c');path('M-100 -190 L-112 -160 M-50 -220 L-58 -170 M0 -230 L0 -170 M50 -220 L58 -170 M100 -190 L112 -160',null,3,'#c99a2a');
    rr(-120,-108,130,60,6,'#7a4423');rr(-114,-102,118,48,4,'#ffe9a8',0);rr(-132,-52,154,16,6,'#c98644');rr(46,-112,72,112,10,'#4bb8ff');el(104,-54,4,4,'#ffc928',2.5);
    at(0,-285,1,1,0,()=>{rr(-62,-34,124,58,14,'#fff4dc');at(0,-3,.82,.82,0,ICON.cook)});at(-88,-66,.42,.42,0,DISH.suppe);at(-26,-66,.4,.4,0,DISH.salat)}
  if(k==='hut'){rr(-90,-118,180,118,8,'#7ec8f2');for(let i=0;i<4;i++)path(`M-88 ${-94+i*26} L88 ${-94+i*26}`,null,2.5,'#4f9fce');path('M-116 -112 L0 -198 L116 -112Z','#ff6b57');path('M-60 -134 L60 -134 M-30 -156 L30 -156',null,3,'#c94639');rr(-28,-82,56,82,22,'#fff4dc');el(16,-40,4,4,'#ffc928',2.5);el(0,-144,15,15,'#ffe9a8');path('M0 -159 L0 -129 M-15 -144 L15 -144',null,3);at(0,-216,.8,.8,0,()=>{rr(-42,-26,84,50,12,'#fff4dc');at(0,4,.8,.8,0,G.save&&G.save.haus.on?ICON.haus:ICON.bed)});
    const st=G.save?G.save.haus.st:0;if(st>0)for(const x of[-62,62]){rr(x-24,-50,48,34,4,'#bff0ff',3.5);path(`M${x} -50 L${x} -16`,null,3);rr(x-28,-16,56,12,3,'#8a5a3b',3);for(let i=0;i<4;i++)el(x-21+i*14,-20,7,7,['#ff7eb6','#ffe14d','#ff5d6c','#fff'][i],2)}if(st>1){rr(58,-208,26,66,4,'#c94639',4);rr(53,-214,36,12,4,'#9a3830',3.5);for(const x of[-122,122])for(let i=0;i<3;i++)path(`M${x-16+i*13} 0 L${x-16+i*13} -34 L${x-10+i*13} -42 L${x-4+i*13} -34 L${x-4+i*13} 0Z`,'#fff',3)}if(st>2){path('M-104 -104 C-60 -84 -40 -84 0 -100 C40 -84 60 -84 104 -104',null,3);for(let i=0;i<9;i++)el(-92+i*23,-94+(i%2)*6,6.5,6.5,CONF[i%6],2)}if(st>3){star(0,-262,24,'#ffc928',4);for(const s of[-1,1])star(s*114,-120,13,'#ffc928',3)}}
  if(k==='shop'){path('M-140 -30 C-130 0 130 0 140 -30 L150 -90 L-150 -90Z','#8a5a3b');path('M-144 -62 L144 -62',null,4,'#5b3a24');rr(-110,-176,220,90,6,'#ffe3ad');rr(-92,-154,100,62,5,'#7a4423');rr(-86,-148,88,50,3,'#bff0ff',0);rr(34,-158,54,70,8,'#4fd18b');
    path('M-134 -210 L134 -210 L122 -166 C108 -150 90 -166 81 -166 C68 -150 50 -166 41 -166 C28 -150 10 -166 0 -166 C-10 -150 -28 -166 -41 -166 C-50 -150 -68 -166 -81 -166 C-90 -150 -108 -166 -122 -166Z','#ff5d6c');path('M-90 -208 L-81 -168 M-45 -208 L-41 -168 M0 -208 L0 -168 M45 -208 L41 -168 M90 -208 L81 -168',null,3,'#fff');
    at(-62,-116,.62,.62,-.4,()=>rr(-12,-26,24,52,10,'#ff9d3c'));at(-24,-114,.6,.6,.2,()=>path('M-8 -30 L8 -30 L18 26 C6 34 -6 34 -18 26Z','#4bb8ff'));path('M0 -210 L0 -290',null,8);path('M0 -210 L0 -290',null,3,'#c98644');path('M2 -288 L54 -270 L2 -250Z','#4bb8ff')}
  if(k==='casino'){path('M-150 0 C-190 -150 -90 -250 0 -250 C90 -250 190 -150 150 0Z','#ff8fc7');path('M-104 -4 C-130 -120 -70 -200 -40 -226 M-50 -4 C-60 -120 -30 -200 -12 -240 M50 -4 C60 -120 30 -200 12 -240 M104 -4 C130 -120 70 -200 40 -226',null,5,'#d9569b');
    rr(-46,-104,92,104,40,'#6a4bd8');rr(-34,-92,68,92,30,'#ffe14d');path('M0 -92 L0 0',null,3);el(-8,-44,3.5,3.5,'#d9701a',0);el(8,-44,3.5,3.5,'#d9701a',0);
    rr(-88,-176,176,50,18,'#3b2a5c');star(-58,-151,14,'#ffe14d',3);star(58,-151,14,'#ffe14d',3);at(0,-151,.7,.7,0,ICON.shell)}
  if(k==='turm'){path('M-190 40 C-170 -40 -120 -70 -60 -78 L70 -78 C130 -70 200 -30 230 40Z','#9aa4b8');path('M-120 -30 L-96 -8 M90 -40 L120 -12 M20 -50 L34 -24',null,4,'#6f7a92');
    path('M-62 -76 L-42 -400 L42 -400 L62 -76Z','#fff');c.save();c.clip(P('M-62 -76 L-42 -400 L42 -400 L62 -76Z'));path('M-80 -130 L80 -170 L80 -115 L-80 -75Z M-80 -240 L80 -280 L80 -225 L-80 -185Z M-80 -350 L80 -390 L80 -335 L-80 -295Z','#ff4d5e',0);c.restore();path('M-62 -76 L-42 -400 L42 -400 L62 -76Z',null);
    rr(-22,-140,44,64,20,'#7a4423');el(10,-108,4,4,'#ffc928',2);el(0,-215,11,13,'#bff0ff');el(0,-315,10,12,'#bff0ff');rr(-58,-416,116,18,6,'#ff4d5e');rr(-34,-476,68,60,6,'#ccd8ee');path('M-12 -476 L-12 -416 M12 -476 L12 -416',null,3);path('M-46 -474 L0 -524 L46 -474Z','#ff4d5e');el(0,-528,7,7,'#ffc928')}
}
function palm(t,s){at(0,0,1,1,sin(t*.8+s)*.03,()=>{path('M-10 0 C-6 -70 4 -120 16 -170 L30 -166 C20 -110 14 -60 14 0Z','#b9804a');path('M-6 -30 L13 -34 M-2 -70 L17 -74 M6 -112 L22 -114',null,3,'#7a4f28');for(const[a,k]of[[-2.75,1],[-2.2,.85],[-.95,.85],[-.35,1],[.25,.8],[-3.4,.8]])at(23,-168,1,1,a+sin(t+a+s)*.05,()=>path(`M0 0 C${30*k} -26 ${80*k} -22 ${112*k} 12 C${74*k} 8 ${40*k} 10 0 0Z`,'#4fc963'));el(16,-160,9,9,'#8a5a3b',3);el(32,-156,9,9,'#8a5a3b',3)})}

const Hub={
  pausedByDialog:true,
  enter(){
    const s=G.save;Snd.setTheme(isNight()?'night':'hub');this.p=this.p||new Parts();this.w=4020;
    if(this.x==null)this.x=s.phase==='day'?1180:560;
    this.tx=null;this.cam=this.cam??this.x-G.W/2;this.sky=s.phase;this.skyT=1;this.map=false;this.book=false;this.set=false;this.cmap=false;this.wahl=false;this.idle=0;
    const D=DAYS[s.ch];
    if(s.phase==='day'&&!s.seen['am'+s.ch]&&!s.done){s.seen['am'+s.ch]=1;this.x=700;this.cam=this.x-G.W/2;
      if(s.ch===2)s.seen.shop=1;
      Dialog.say(D.am,()=>this.fresh())}
    else if(s.phase==='evening'&&!this.greeted){this.greeted=true;Dialog.tip(cookable()>=minDishes()?'t_evening':'t_more')}
    else if(s.phase==='night'){const g=this.goal();if(!s.done)Dialog.tip(g==='hut'?(Task.all()?'t_bed':'t_bed2'):g==='shop'?'t_shop':'t_cas')}
    else if(s.phase==='day'&&this.again){this.again=false;if(!s.done)Dialog.tip('t_again')}
    Save.now();
  },
  fresh(){const s=G.save,n=Object.keys(REC).filter(r=>REC[r].ch===s.ch);if(n.length&&!s.seen['rec'+s.ch]){s.seen['rec'+s.ch]=1;this.newRec=n[0];this.newT=G.t;Snd.sfx('fan');later(.5,()=>{if(this.newRec)Snd.say('t_new')})}},
  get ov(){return this.map||this.book||this.newRec||this.set||this.cmap||this.wahl},
  neues(){ // neue Rezepte, Schätze und nacheinander die neuen Spielteile vorstellen
    const s=G.save;if(this.rezL&&this.rezL.length){this.newRec=this.rezL.shift();this.newT=G.t;Snd.sfx('fan');later(.5,()=>{if(this.newRec)Snd.say('t_new')});return}
    if(Dialog.hint||G.t<Snd.talkEnd)return;if(this.nach){const n=this.nach;this.nach=null;Dialog.say([n]);return}
    if(s.ch===22&&!s.done)return;const L=s.neu,ok=!L||s.neuD!==s.day||(L==='mine'?s.mine.runs>0:L==='haus'?herzen()>0:true);if(!ok)return;const neu=(k,ids,f)=>{s.neu=k;s.neuD=s.day;f();Save.now();Snd.sfx('good');Dialog.say(ids)};
    if(mineReady())neu('mine',['m1','m2'],()=>{s.mine.on=1});else if(hausReady())neu('haus',['z1','z2'],()=>{s.haus.on=1;s.haus.holz+=6});else if(angelReady()&&isDay())neu('angel',['w1','w2'],()=>{s.angel.on=1})},
  open(k){const s=G.save;
    if(k==='angel')return!!s.angel.on;if(k==='mine')return!!s.mine.on;if(k==='hoehle')return!!s.mine.on&&s.mine.hacke>0;
    if(k==='steg')return s.phase!=='night'&&!(s.ch===22&&!s.done&&cookable()>=6&&0);
    if(k==='kueche')return s.phase!=='night'&&cookable()>=1&&(s.phase==='evening'||cookable()>=minDishes());
    if(k==='shop')return s.ch>=2;if(k==='casino')return s.ch>=4&&s.phase!=='day';if(k==='hut')return s.phase==='night'||!!s.haus.on;return true},
  goal(){const s=G.save,m=s.mine;if(m.on&&!m.hacke&&s.coins>=MG.hacke[0].c)return'mine';if(m.hacke&&!m.runs)return'hoehle';if(s.haus.on&&!herzen()&&hausKann(MOEBEL.bett.k[0]))return'hut';
    if(s.done)return s.phase==='night'?'hut':s.phase==='evening'?(cookable()>=minDishes()?'kueche':'steg'):'steg';
    const T=Task.list(),bt=T.findIndex((t,i)=>t.k==='buy'&&!Task.done(t,i));
    if(bt>=0){const t=T[bt];const price=t.id?GEAR[t.id].p:Math.min(...Object.keys(UP).map(u=>UP[u][s.up[u]-1]||9999));if(s.coins>=price&&(t.id||s.phase!=='day'||s.ch>2))return'shop'}
    if(s.phase==='day')return'steg';
    if(s.phase==='evening')return cookable()>=minDishes()?'kueche':'steg';
    if(T.some((t,i)=>t.k==='cas'&&!Task.done(t,i))||s.ch>=4&&!s.seen.c_neu)return'casino';return'hut'},
  use(k){const s=G.save;
    if(!this.open(k)){Snd.sfx('no');if(k==='kueche'&&!isNight())Dialog.tip('t_more');if(k==='steg')Dialog.tip('t_bed2');if(k==='hoehle'&&s.mine.on)Dialog.tip('h_zu');return}
    if(k==='angel')go(AShop);if(k==='mine')go(Mine);if(k==='hoehle'){this.cmap=true;Snd.sfx('good');Dialog.clear();Dialog.tip('h_wahl')}
    if(k==='steg'&&s.angel.on&&s.phase==='day'){this.wahl=true;Snd.sfx('good');Dialog.clear();Dialog.tip('w_wahl');return}
    if(k==='steg'){if(maxZone()>1){this.map=true;Snd.sfx('good');Dialog.tip('t_map')}else this.dive(1)}
    if(k==='kueche'){const D=DAYS[s.ch];s.phase='evening';const f=()=>go(Kitchen);if(!s.done&&!s.seen['pm'+s.ch]){s.seen['pm'+s.ch]=1;Dialog.say(D.pm,f)}else f()}
    if(k==='shop')go(Shop);if(k==='casino')go(Casino);if(k==='turm'){this.book=true;this.bi=null;Snd.sfx('door')}
    if(k==='hut'){if(s.haus.on)go(Home);else this.sleep()}},
  dive(z){const Z=ZONES[z];if(z>maxZone()){Snd.sfx('no');return}if(Z.need&&!G.save.gear[Z.need]){Snd.sfx('no');Dialog.tip('t_gear');return}this.map=false;Dialog.clear();Snd.sfx('splash');Dive.zone=z;go(Dive)},
  sleep(){const s=G.save,D=DAYS[s.ch];const f=()=>{Snd.sfx('sleep');go(Night)};
    if(!s.done&&Task.all()&&!D.fest)Dialog.say(D.end,f);else f()},
  resize(){},
  strand(){const s=G.save;if(!s.haus.on)return[];const h=s.haus;if(h.sd!==s.day){h.sd=s.day;h.sg=[]}const r=seeded(s.day*31+7);return[0,1,2,3].map(i=>({i,x:730+i*640+r()*420,y:46+r()*26,r:r()*.6-.3})).filter(q=>!h.sg.includes(q.i))}, // angeschwemmtes Treibholz, jeden Tag neu
  upd(dt){
    this.p.upd(dt);const s=G.save;if(!this.ov)for(const q of this.strand())if(Math.abs(q.x-this.x)<44){s.haus.sg.push(q.i);s.haus.holz++;Snd.sfx('get');Snd.sfx('chop',1.4);this.p.burst(q.x,G.H-150+q.y,8,'dot',['#fff4dc','#c98644'],150);this.p.add({x:q.x,y:G.H-150+q.y-60,vy:-60,k:'txt',s:'+1',r:38,col:'#ffe14d',life:1.3});if(!s.seen.t_holz)Dialog.tip('t_holz',{once:1})}
    if(this.ov)return;if(!G.fadeDir)this.neues();
    this.run=this.v?(this.run||0)+dt:0;let v=0;const sp=360+240*clamp(this.run-.7,0,1);
    if(G.ptr.down&&this.hold){const wx=G.ptr.x+this.cam;if(Math.abs(wx-this.x)>24)v=Math.sign(wx-this.x);this.tx=null}
    else if(this.tx!=null){if(Math.abs(this.tx-this.x)>Math.max(8,sp*dt))v=Math.sign(this.tx-this.x);else{this.tx=null;if(this.goTo){const k=this.goTo;this.goTo=null;this.use(k)}}}
    this.x=clamp(this.x+v*sp*dt,70,this.w-150);this.v=v;if(v){this.dir=v;this.idle=0;if((this.st=(this.st||0)+dt)>.3){this.st=0;Snd.sfx('step')}}else this.idle+=dt;
    this.cam=lerp(this.cam,clamp(this.x-G.W/2+(this.dir||1)*60,0,Math.max(0,this.w-G.W)),1-Math.pow(.02,dt));this.cam=clamp(this.cam,0,Math.max(0,this.w-G.W));
  },
  down(x,y){if(this.ov)return;const wx=x+this.cam,gy=G.H-150;this.goTo=null;this.hold=true;
    for(const k in B)if(Math.abs(wx-B[k].x)<B[k].w/2+10&&y>gy-(k==='turm'?500:300)&&y<gy+30){this.hold=false;this.tx=B[k].x;this.goTo=k;Snd.sfx('tap');return}},
  up(){if(this.hold){this.hold=false}},
  draw(){
    const s=G.save,gy=G.H-150,cam=this.cam,t=G.t,S=SKY[s.phase],nt=isNight(),ev=s.phase==='evening';
    c.fillStyle=lg(0,0,0,G.H-190,...S);c.fillRect(0,0,G.W,G.H);
    if(nt){const r=seeded(7);for(let i=0;i<70;i++){const X=r()*G.W,Y=r()*G.H*.55;c.globalAlpha=.4+.6*Math.abs(sin(t*1.3+i));c.fillStyle='#fff';c.fillRect(X,Y,3,3)}c.globalAlpha=1;at(G.W*.8,110,1,1,0,()=>{el(0,0,42,42,'#fff6cf',0);el(16,-8,36,36,S[0],0)})}
    else{const X=G.W*.78,Y=ev?G.H*.42:110;c.fillStyle=rg(X,Y,190,ev?'rgba(255,240,180,.9)':'rgba(255,255,220,.95)','rgba(255,240,180,0)');c.fillRect(X-190,Y-190,380,380);el(X,Y,48,48,ev?'#ffd76b':'#fff3a6',0)}
    for(let i=0;i<5;i++){const X=((i*420+t*9-cam*.12)%(G.W+500)+G.W+500)%(G.W+500)-250,Y=70+(i*67)%150;put(spr('cloud'+(i%2),280,120,()=>{c.fillStyle='#fff';for(const[x,y,r]of[[-60,14,34],[-20,-6,44],[30,-2,40],[70,16,28]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.fillRect(-88,14,184,28)}),X,Y,.8+.2*(i%3),0,1,nt?.18:ev?.6:.92)}
    // Meer und Inseln
    const hy=gy-120;c.fillStyle=nt?'#26356f':ev?'#c8769a':'#3aa9dc';c.fillRect(0,hy,G.W,G.H-hy);
    for(let i=0;i<3;i++){const X=i*900+300-cam*.25;at(X,hy,1,1,0,()=>{path('M-170 4 C-120 -70 -60 -40 -20 -90 C30 -60 90 -60 160 4Z',nt?'#1f2a5e':ev?'#a45a86':'#6cc6a0',0)})}
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;for(let j=0;j<3;j++){c.beginPath();for(let i=0;i<9;i++){const X=((i*170+j*70-cam*(.3+j*.1)+t*12)%(G.W+200)+G.W+200)%(G.W+200)-100;c.moveTo(X,hy+22+j*30);c.quadraticCurveTo(X+22,hy+12+j*30,X+44,hy+22+j*30)}c.stroke()}
    if(s.pearls>=5||s.done)at(1700-cam*.4,hy+16,1,1,sin(t)*.03,()=>{path('M-70 0 L70 0 L52 34 L-52 34Z','#ff6b57');rr(-30,-30,70,30,5,'#fff');rr(4,-62,20,34,3,'#4bb8ff');});
    c.save();c.translate(-cam,0);
    // Lichtkegel des Leuchtturms
    const pw=s.pearls/7;if(pw>0&&(nt||ev)){const X=B.turm.x,Y=gy-446;for(const d of[0,Math.PI]){const a=t*.5+d,L=500+pw*1700,sp=.1+pw*.1;const q=cos(a);c.fillStyle=lg(X,Y,X+q*L,Y,`rgba(255,244,170,${(.25+.45*pw)*Math.abs(q)})`,'rgba(255,244,170,0)');c.beginPath();c.moveTo(X,Y);c.lineTo(X+q*L,Y-L*sp*.7+sin(a)*60);c.lineTo(X+q*L,Y+L*sp*.7+sin(a)*60);c.closePath();c.fill()}}
    // Strand
    const sand=nt?'#8d86a8':ev?'#f2bf86':'#ffe2a0',sd=nt?'#6d6790':ev?'#d99a63':'#eabf70';
    // Steg
    for(let x=60;x<=430;x+=92){rr(x-8,gy-4,16,170,5,'#8a5a3b')}rr(-40,gy-10,520,22,7,'#c98644');for(let x=0;x<470;x+=44)path(`M${x} ${gy-8} L${x} ${gy+10}`,null,2.5,'#8a5a3b');
    at(150,gy+58+sin(t*1.6)*5,1,1,sin(t*1.2)*.04,()=>{path('M-90 -20 L90 -20 C78 26 -78 26 -90 -20Z','#ff6b57');path('M-84 -6 L84 -6',null,5,'#fff');text('FLITZ',0,6,20,'#fff','center',4)});
    c.fillStyle=nt?'rgba(38,53,111,.85)':ev?'rgba(150,80,130,.75)':'rgba(47,160,214,.8)';c.beginPath();c.moveTo(-50,G.H+20);for(let x=-50;x<=520;x+=26)c.lineTo(x,gy+72+sin(x*.03+t*2)*6);c.lineTo(520,G.H+20);c.fill();
    c.beginPath();c.moveTo(330,G.H+20);c.bezierCurveTo(400,gy+90,470,gy+2,640,gy-6);for(let x=700;x<=this.w+100;x+=100)c.lineTo(x,gy-6+sin(x*.01)*5);c.lineTo(this.w+100,G.H+20);c.closePath();c.fillStyle=lg(0,gy,0,G.H,sand,sd);c.fill();ink(4);c.stroke();
    const r=seeded(3);for(let i=0;i<40;i++){const X=620+r()*(this.w-640),Y=gy+30+r()*100;if(X<cam-40||X>cam+G.W+40)continue;const k=i%4;if(k===0)at(X,Y,.32,.32,r(),ICON.shell);else if(k===1)star(X,Y,9,'#ff9d6b',2,r());else el(X,Y,7,3.5,sd,0)}
    const vis=(x,w)=>x+w>cam&&x-w<cam+G.W;
    for(const[x,sx]of[[620,1],[1090,-1],[1500,1],[1980,-1],[2440,1],[2950,1],[3440,-1]])if(vis(x,170))at(x,gy+4,sx*.95,.95,0,()=>palm(t,x));
    for(const k in B)if(k!=='steg'&&vis(B[k].x,300)){const b=B[k],h=k==='turm'?620:340;put(spr('bh_'+k+(k==='hut'?s.haus.st+'_'+s.haus.on:''),k==='turm'?470:420,h*2,()=>drawBeachHouse(k),k==='turm'?.8:1),b.x,gy+(k==='turm'?-34:k==='angel'?-8:2));
      if(k==='casino'&&(nt||ev)&&s.ch>=4)for(let i=0;i<11;i++){const a=Math.PI+i*Math.PI/10;el(b.x+cos(a)*132,gy-86+sin(a)*140,7,7,(Math.floor(t*4)+i)%2?'#ffe14d':'#fff',2.5)}
      if((nt||ev)&&k==='hut'){c.fillStyle=rg(b.x,gy-142,60,'rgba(255,235,150,.7)','rgba(255,235,150,0)');c.fillRect(b.x-60,gy-202,120,120)}
      if(k==='shop'&&s.ch<2||k==='casino'&&s.ch<4||(k==='angel'||k==='mine'||k==='hoehle')&&!this.open(k))at(b.x,gy-60,1.1,1.1,0,ICON.lock);
      if(k==='turm'&&s.pearls>0){for(let i=0;i<7;i++){const a=i*TAU/7;at(b.x+cos(a)*20,gy-34-446+sin(a)*17,.24,.24,0,()=>ICON.pearl(i<s.pearls))}c.fillStyle=rg(b.x,gy-480,120,`rgba(255,246,170,${.25+.6*pw})`,'rgba(255,246,170,0)');c.fillRect(b.x-120,gy-600,240,240)}}
    if(nt||ev)for(let x=540;x<2600;x+=220){const Y=gy-236+Math.abs(((x/220)%2)-1)*10;if(!vis(x,140))continue;c.beginPath();c.moveTo(x,Y);c.quadraticCurveTo(x+110,Y+54,x+220,gy-236+Math.abs((((x+220)/220)%2)-1)*10);ink(3,'#3a3357');c.stroke();for(let i=1;i<5;i++){const q=i/5,yy=Y+4*27*q*(1-q)*1;el(x+220*q,yy+10,9,11,CONF[(i+x/220|0)%6],2.5)}}
    for(const q of this.strand())if(vis(q.x,60))put(iconSpr('holz'),q.x,gy+q.y+4,1.15,q.r);
    // Bewohner
    const talk=0;if(vis(980,120))at(990,gy+14,.95,.95,0,()=>NPC.o(t,{talk}));
    if(s.ch>=2&&vis(1890,140))at(1890,gy+14,-.95,.95,0,()=>NPC.p(t,{talk}));
    if(s.ch>=4&&!isDay()&&vis(2370,140))at(2380,gy+14,-.95,.95,0,()=>NPC.f(t,{talk}));
    if((s.ch>=22||s.done)&&vis(1110,140))at(1130,gy+16,.85,.85,0,()=>NPC.k(t,{talk}));
    if(s.done){if(vis(2540,120))at(2530,gy-10,.8,.8,0,()=>robbe(t,{}));at(210,gy+110+sin(t)*8,.8,.8,0,()=>puffi(t,1))}
    if(s.mine.on&&vis(3380,140))at(3370,gy+14,-.95,.95,0,()=>NPC.m(t,{talk}));if(s.angel.on&&vis(200,140))at(196,gy-8,.9,.9,0,()=>NPC.wi(t,{talk}));if(s.haus.on&&vis(1430,140))at(1432,gy+16,-.92,.92,0,()=>NPC.bo(t,{talk}));
    if((s.ch===5||s.ch===8||s.ch===14)&&nt)at(455,gy+78+sin(t*1.5)*10,.6,.6,0,()=>NPC.k(t,{talk:0}));
    // Ziel-Pfeil
    const g=this.goal(),gb=B[g];if(!Dialog.on&&!this.ov)arrow(gb.x,gy-(g==='mine'?230:g==='hoehle'?290:g==='turm'?560:g==='steg'?200:g==='kueche'?345:g==='shop'?320:g==='casino'?285:270));
    // Hier gibt es heute noch etwas
    if(!Dialog.on&&!this.ov)for(const[k,on,ic,h]of[['hoehle',s.mine.hacke>0&&[1,2,3,4,5].some(q=>caveOpen(q)&&!caveToday(q)),'gem',290],['hut',s.haus.on&&!nt&&hausDa(),'geschenk',262]])if(on&&g!==k&&vis(B[k].x,60))at(B[k].x,gy-h+Math.abs(sin(t*3))*-8,.9,.9,0,()=>{path('M-10 26 L0 42 L10 26Z','#fff');el(0,0,32,32,'#fff',4);put(iconSpr(ic),0,0,.8)});
    if(s.mine.dr){const q=this.dx=lerp(this.dx??this.x,this.x-(this.dir||1)*80,.06);at(q,gy-96+sin(t*2.4)*10,.8*(this.dir||1),.8,0,()=>drache(t))}
    // Flitz
    at(this.x,gy+22,(this.dir||1)*1.05,1.05,0,()=>flitzStand(t,{walk:this.v,hat:s.hat,up:!this.v&&this.idle>4&&(t%5<1.6)}));
    this.p.draw();
    // Türknopf in der Nähe
    for(const k in B)if(Math.abs(this.x-B[k].x)<(k==='steg'||k==='angel'?105:130)&&!Dialog.on&&!this.ov){const o=this.open(k);btn('do_'+k,B[k].x,gy-(k==='steg'?120:155),104,96,{icon:o?(k==='hut'&&!nt?'haus':B[k].icon):'lock',col:o?'green':'gray',pulse:o&&g===k,is:1.15,fn:()=>this.use(k)})}
    c.restore();
    if(gb.x<cam-20||gb.x>cam+G.W+20){const l=gb.x<cam;if(!Dialog.on)at(l?64:G.W-64,G.H*.42,1,1,0,()=>{arrow(0,0,l?Math.PI/2:-Math.PI/2);})}
    this.hud();
    if(this.newRec)this.drawNew();if(this.map)this.drawMap();if(this.book)Book.draw(()=>{this.book=false});if(this.set)this.drawSet();if(this.cmap)CaveMap.draw(()=>{this.cmap=false});if(this.wahl)Wahl.draw();
  },
  hud(){const s=G.save;let x=G.W-24;const w1=58+String(s.coins).length*17;pill(x-w1,38,'coin',s.coins);if(s.ch>=4){const w2=58+String(s.shells).length*17;pill(x-w1-w2-12,38,'shell',s.shells)}
    if(!Dialog.on){Task.draw(20,18);btn('set',G.W-54,96,56,52,{icon:'gear',col:'gray',is:.62,fn:()=>{this.set=true}})}},
  drawNew(){const id=this.newRec,k=backOut((G.t-this.newT)*2.2);veil(.62);box(()=>{at(512,320,k,k,0,()=>{panel(-270,-230,540,440);for(let i=0;i<10;i++)at(0,-60,1,1,G.t*.3+i*TAU/10,()=>path('M0 0 L-22 -150 L22 -150Z','rgba(255,210,63,.35)',0));put(dishSpr(id),0,-66,1.7);const N=Object.entries(REC[id].need).flatMap(([a,n])=>Array(n).fill(a));N.forEach((a,i)=>{const X=(i-(N.length-1)/2)*96;rr(X-40,62,80,80,18,'#fff',3.5);put(ingSpr(a),X,102,1)});});
    btn('nr',512,590,150,84,{icon:'ok',col:'green',pulse:1,fn:()=>{this.newRec=null;Dialog.clear();if(G.save.ch===1)Dialog.tip('t_walk',{once:1})}})})},
  drawMap(){veil(.55);box(()=>{panel(42,34,940,610);const mz=maxZone(),st=zoneHint();for(let i=1;i<=7;i++){const Z=ZONES[i],col=(i-1)%4,row=Math.floor((i-1)/4),X=160+col*224+(row?112:0)+(0),Y=206+row*266,lk=i>mz,ng=!lk&&Z.need&&!G.save.gear[Z.need];
      const hl=st.includes(i)&&!lk;if(hl)rr(X-108,Y-122,216,246,28,'#ffd23f',4);
      at(X,Y,1,1,0,()=>{c.save();c.beginPath();c.roundRect(-98,-112,196,226,22);c.fillStyle=lg(0,-112,0,114,Z.top,Z.mid,Z.bot);c.fill();c.clip();
        if(!lk){path('M-110 76 C-60 50 -10 84 40 62 C70 50 90 60 110 56 L110 130 L-110 130Z',Z.gnd,3);at(-54,74,.55,.55,0,()=>DECO[Z.deco][0](G.t));at(52,72,.5,.5,0,()=>DECO[Z.deco][1](G.t));
          Z.fish.filter(f=>f[1]<=G.save.ch).slice(0,4).forEach((f,j)=>put(fishSpr(f[0],Math.floor(G.t*8+j*2)%8),-44+(j%2)*88,-66+Math.floor(j/2)*62,.8))}
        c.restore();rr(-98,-112,196,226,22,lk?'rgba(20,32,70,.75)':null,4.5);if(lk)at(0,0,1.7,1.7,0,ICON.lock);
        if(ng){c.fillStyle='rgba(20,32,70,.5)';c.beginPath();c.roundRect(-98,-112,196,226,22);c.fill();put(gearSpr(Z.need),0,0,1.1);at(44,36,.8,.8,0,ICON.lock)}
        if(hl&&!ng)finger(20,30)});
      reg('z'+i,X-98,Y-112,196,226,()=>this.dive(i),2)}
    btn('mx',950,60,66,62,{icon:'x',col:'red',is:.75,fn:()=>{this.map=false}})})},
  drawSet(){veil(.6);box(()=>{panel(212,120,600,430);text('Pause',512,178,38,'#24365c');
      btn('s_m',342,290,130,110,{icon:'music',col:Snd.mus?'green':'gray',is:1.2,fn:()=>Snd.music(!Snd.mus)});btn('s_v',512,290,130,110,{icon:'spk',col:Snd.on?'green':'gray',is:1.2,fn:()=>{Snd.on=!Snd.on;if(!Snd.on)Snd.shut()}});
      btn('s_t',682,290,130,110,{icon:'tower',col:'blue',is:1.2,fn:()=>{Save.now();G.save=null;this.x=null;this.cam=undefined;go(Title)}});
      btn('s_x',512,450,170,92,{icon:'right',col:'green',is:1.1,fn:()=>{this.set=false}})})}
};
// ---------- Fischbuch im Leuchtturm ----------
const BOOK=['tomate','kartoffel','salat','nudel','kaese','brot','ei','milch','beere','reis','karotte','pilz','zitrone','honig','chili','schoko','mais','gurke','erdbeere','banane','melone','ananas','gold'];
const Book={draw(close){veil(.6);const s=G.save;box(()=>{panel(42,30,940,620);
  for(let i=0;i<7;i++)at(150+i*62,78,.95,.95,0,()=>ICON.pearl(i<s.pearls));
  BOOK.forEach((f,i)=>{const X=110+(i%8)*115,Y=186+Math.floor(i/8)*162,n=s.book[f]||0,sel=Hub.bi===f;rr(X-53,Y-70,106,146,18,sel?'#ffe9a8':'#fff',sel?5:3.5);
    if(n){if(f==='salat')at(X,Y+18,1,1,0,()=>salat(G.t));else put(fishSpr(f,sel?Math.floor(G.t*10)%8:0),X,Y-10,.84);text('×'+n,X+42,Y+56,20,'#24365c','right')}else{c.save();c.globalAlpha=.28;text('?',X,Y,70,'#24365c');c.restore()}
    reg('bk'+f,X-53,Y-70,106,146,()=>{if(n){Hub.bi=f;Snd.say('f_'+f)}else Snd.sfx('no')},2)});
  btn('bx',948,58,66,62,{icon:'x',col:'red',is:.75,fn:()=>{Snd.shut();close()}})})}};
// ---------- Nacht: Tagesabschluss ----------
const Night={
  enter(){this.t=0;Snd.setTheme('night');const s=G.save;this.up=!s.done&&Task.all();this.said=false;this.long=(G.sess||0)>720;
    if(this.up){if(DAYS[s.ch].fest){s.done=true}else{s.ch++;s.prog={}}}
    s.day++;s.phase='day';Hub.greeted=false;Hub.again=!this.up;Hub.x=1300;Hub.cam=undefined;Save.now()},
  upd(dt){this.t+=dt;if(!this.said&&this.t>1){this.said=true;Snd.say('t_pause')}},
  draw(){const s=G.save;c.fillStyle=lg(0,0,0,G.H,'#0f1642','#34408c');c.fillRect(0,0,G.W,G.H);const r=seeded(5);for(let i=0;i<90;i++){c.globalAlpha=.3+.7*Math.abs(sin(G.t+i));c.fillStyle='#fff';c.fillRect(r()*G.W,r()*G.H*.8,3,3)}c.globalAlpha=1;
    box(()=>{el(820,120,60,60,'#fff6cf',0);el(842,108,52,52,'#1b2458',0);
      rr(232,330,560,150,26,'#8a5a3b');rr(252,270,190,90,34,'#fff');at(370,300,1.5,1.5,-.3,()=>otterHead(.05,{bl:1,hat:''}));rr(360,320,410,130,34,'#4bb8ff');for(let i=0;i<4;i++)star(440+i*84,386,17,'#ffe14d',0);path('M362 340 C480 322 640 322 768 340',null,16,'#fff');path('M250 480 L250 520 M774 480 L774 520',null,14);
      for(let i=0;i<3;i++){const q=(G.t*.4+i/3)%1;c.globalAlpha=1-q;text('z',430+q*90+i*8,240-q*120,30+q*26,'#fff');c.globalAlpha=1}
      at(512,96,1,1,0,()=>{rr(-150,-44,300,88,28,'rgba(255,255,255,.16)',3,'rgba(255,255,255,.5)');put(spr('sun',84,84,()=>{for(let i=0;i<8;i++)at(0,0,1,1,i*TAU/8,()=>path('M-5 -24 L0 -36 L5 -24Z','#ffd23f',3));el(0,0,20,20,'#ffe27a')}),-88,0,.95);text('Tag '+s.day,30,2,42,'#fff')});
      if(this.t>1.6)btn('nx',512,600,210,96,{icon:'right',col:'green',is:1.25,pulse:!this.long,fn:()=>{if(s.done&&!s.seen.fin){s.seen.fin=1;go(Finale)}else go(Hub)}});
    })}
};
