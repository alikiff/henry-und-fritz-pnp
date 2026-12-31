// Extended: drei neue Casinospiele (Perlenfall, Muscheltrick, Höher oder tiefer) und Fionas Schatztruhe
'use strict';
const GOLD='#ffc928';
// ---------- Figuren und Bilder ----------
function pips(t){ // kleiner Delfin, Blick nach rechts
  const w=sin(t*6)*.28;at(-42,2,1,1,w,()=>path('M8 -3 C-8 -4 -20 -18 -34 -20 C-26 -8 -26 8 -34 20 C-20 16 -8 8 8 6Z','#5fb6e6'));
  path('M-8 -26 C-8 -42 -18 -50 -28 -52 C-26 -42 -28 -32 -24 -20Z','#5fb6e6');
  path('M-46 2 C-32 -28 10 -38 34 -20 C44 -13 52 -8 64 -3 C68 2 62 8 50 9 C36 24 -12 28 -46 2Z','#86d4fa');path('M-18 13 C2 21 30 20 47 9 C34 5 4 5 -18 13Z','#eefaff',0);
  at(2,14,1,1,w,()=>path('M8 -2 C2 12 -10 22 -22 24 C-20 12 -14 2 -8 -4Z','#5fb6e6'));eye(29,-8,6.5,{bl:blink(t,2)});blush(20,4,6);arc(47,0,7,.5,2.1,3)}
const pipsSpr=n=>spr('pips'+n,170,120,()=>pips(n/8*TAU/6));
const claw=(x,y,r,s=1)=>at(x,y,s,s,r,()=>path('M-15 12 C-34 -4 -26 -34 -5 -36 C-11 -24 -8 -16 0 -11 C8 -16 11 -24 5 -36 C26 -34 34 -4 15 12 C8 19 -8 19 -15 12Z','#ff5f45',4));
function knips(t,o={}){ // Krabbe hinter dem Tisch, l/r = Ziele der Scheren
  const L=o.l||[-128,34+sin(t*2)*7],R=o.r||[128,34-sin(t*2)*7];
  for(const[s,q]of[[-1,L],[1,R]]){limb([[s*52,6],[(s*52+q[0])/2+s*26,Math.min(6,q[1])-34],[q[0],q[1]]],13,'#ff8a5c');claw(q[0],q[1]-4,s*.15)}
  for(const s of[-1,1]){limb([[s*20,-30],[s*24,-58]],7,'#ff8a5c');}
  path('M-70 12 C-76 -46 76 -46 70 12 C54 48 -54 48 -70 12Z','#ff7a52',4.5);path('M-44 -20 C-30 -30 -12 -33 2 -32',null,5,'rgba(255,255,255,.5)');
  for(const s of[-1,1])eye(s*24,-66,13,{bl:blink(t,1),lx:o.lx??.1,ly:.5});blush(-40,8,9);blush(40,8,9);smile(0,6,13,o.happy?.6:0);path('M0 34 L-22 24 L-22 46Z M0 34 L22 24 L22 46Z','#6a4bd8',3);el(0,34,5,5,'#ffc928',2.5)}
const bigShell=()=>spr('bigshell',180,160,()=>{path('M0 66 L-28 48 C-98 22 -78 -60 0 -64 C78 -60 98 22 28 48Z','#ff8fc7',5);path('M0 50 L0 -44 M-13 44 L-42 -30 M13 44 L42 -30 M-26 36 L-64 -4 M26 36 L64 -4',null,5,'#d9569b');path('M-44 -36 C-30 -48 -14 -51 -4 -51',null,6,'rgba(255,255,255,.6)');path('M-28 50 C-10 60 10 60 28 50',null,4)});
const XI={ // Bilder der Schatztruhe, Ursprung Mitte, etwa 90 groß
  kompass(){el(0,2,40,40,'#ffc928',4.5);el(0,2,30,30,'#fffaf0',3.5);for(let i=0;i<4;i++)at(0,2,1,1,i*TAU/4,()=>path('M0 -27 L0 -21',null,4));at(0,2,1,1,.7+sin(G.t*1.6)*.15,()=>{path('M0 -24 L8 0 L-8 0Z','#ff4d5e',3);path('M0 24 L8 0 L-8 0Z','#cfd8e6',3)});el(0,2,4.5,4.5,'#ffc928',2.5);rr(-8,-50,16,12,5,'#ffc928',3.5)},
  loeffel(){at(0,0,1,1,.6,()=>{limb([[0,-4],[0,44]],9,GOLD,4);el(0,-24,19,25,GOLD,4.5);el(0,-22,12,17,'#ffe27a',0);el(-6,-31,4,7,'#fff',0,.3)});star(-28,-26,9,'#fff6b0',2.5);star(30,26,7,'#fff6b0',2.5)},
  schutz(){c.fillStyle='rgba(150,225,255,.45)';c.beginPath();c.arc(0,0,42,0,TAU);c.fill();at(0,6,.66,.66,0,()=>otterHead(1.2,{hat:''}));arc(0,0,42,0,TAU,7);arc(0,0,42,0,TAU,3,'#c9f4ff');arc(0,0,33,3.5,4.6,6,'#fff')},
  uhr(){path('M-34 -6 L-42 -44 L34 -44 L40 -6Z','#a86f3c',4);rr(-40,-6,80,44,8,'#c98644',4.5);rr(-30,4,60,24,5,'#7a4423',3);for(let i=0;i<5;i++)rr(-24+i*10,9+(i%2)*4,6,14,2,'#ffe27a',2);path('M40 16 L54 16 L54 2',null,8);path('M40 16 L54 16 L54 2',null,3.5,GOLD);el(54,0,5,5,'#ff4d5e',3);at(-6,-26,.72,.72,-.1,ICON.music)},
  schluessel(){at(0,0,1,1,.75,()=>{path('M0 -6 L0 42 M0 40 L16 40 M0 27 L13 27',null,17);path('M0 -6 L0 42 M0 40 L16 40 M0 27 L13 27',null,9,GOLD);arc(0,-24,17,0,TAU,17);arc(0,-24,17,0,TAU,9,GOLD);arc(0,-24,17,3.6,4.8,3.5,'#fff')})},
  reserve(){at(-6,4,1.05,1.05,.25,()=>{rr(-15,-28,30,58,14,'#4fd18b',4);rr(-9,-22,7,42,3.5,'rgba(255,255,255,.5)',0);rr(-7,-39,14,12,3,'#cfd8e6',3)});el(26,22,17,17,'#ff5d6c',4);path('M26 13 L26 31 M17 22 L35 22',null,6,'#fff')},
  laterne(){path('M-14 -38 C-14 -54 14 -54 14 -38',null,5);c.fillStyle=rg(0,2,56,'rgba(255,240,140,.85)','rgba(255,230,120,0)');c.fillRect(-56,-54,112,112);rr(-22,-38,44,10,4,'#6a4bd8',4);path('M-26 -28 L26 -28 L20 34 L-20 34Z','rgba(255,250,210,.85)',4);star(0,4,17,'#ffc928',3.5);rr(-24,32,48,11,4,'#6a4bd8',4)},
  pips(){at(-4,4,.86,.86,-.12,()=>pips(1.1))},
  korb(){at(-18,-12,.62,.62,-.2,ING.tomate);at(16,-14,.62,.62,.2,ING.karotte);at(0,-20,.62,.62,0,ING.kaese);path('M-40 -2 L40 -2 L30 38 L-30 38Z','#d9a05b',4.5);path('M-36 11 L36 11 M-33 24 L33 24 M-18 0 L-14 36 M0 0 L0 36 M18 0 L14 36',null,3,'#a86f3c');rr(-44,-9,88,13,6,'#c98644',4)},
  beutel(){path('M-16 -22 C-46 -4 -46 40 0 40 C46 40 46 -4 16 -22Z','#c98644',4.5);path('M-18 -24 C-24 -40 -8 -34 0 -42 C8 -34 24 -40 18 -24Z','#d9a05b',4);path('M-19 -22 L19 -22',null,8);path('M-19 -22 L19 -22',null,3.5,'#ff5d6c');at(0,11,.95,.95,0,ICON.coin)}
};

const xSpr=k=>spr('xi_'+k,124,124,XI[k]);

Object.assign(Casino,{
  // ---- Runden pro Abend: hält die Preise wertvoll und das Spielen kurz ----
  lim(){const l=G.save.lim;return l===undefined?RUNDEN:l},
  left(){const s=G.save,l=this.lim();if(!l)return Infinity;if(!s.cas||s.cas.day!==s.day)s.cas={day:s.day,n:0};return Math.max(0,l-s.cas.n)},
  lamps(){const l=this.lim();if(!l)return;const n=this.left(),k=l>12?3:2,R=Math.ceil(l/k);rr(16,52,k*32+14,R*32+14,20,'rgba(30,14,70,.5)',3,'rgba(255,255,255,.35)');
    for(let i=0;i<l;i++){const x=39+(i%k)*32,y=75+Math.floor(i/k)*32,on=i>=l-n;if(on){c.fillStyle='rgba(255,232,120,.35)';c.beginPath();c.arc(x,y,15,0,TAU);c.fill()}el(x,y,9.5,9.5,on?'#ffe14d':'#4a3a78',3)}},
  down(x,y){if(this.g&&this[this.g+'Dn'])this[this.g+'Dn'](x-G.ox,y-G.oy)},
  move(x,y){if(this.g&&this[this.g+'Mv'])this[this.g+'Mv'](x-G.ox,y-G.oy)},
  up(){if(this.g&&this[this.g+'Up'])this[this.g+'Up']()},
  coinBtn(x,y,fn,w=230){btn('spin',x,y,w,100,{col:'green',pulse:!this.busy,off:this.busy,draw:()=>{put(iconSpr('shell'),-46,0,1.1);at(44,0,1.5,1.5,0,ICON.right)},fn})},

  // ---------- Perlenfall ----------
  PX0:300,PX1:820,
  plinkRoll(){this.pk.c=shuffle(PLINK);this.pk.ct=G.t},
  plinkI(){this.busy=false;this.pk={x:560,st:'ziel',hot:{}};this.plinkRoll();const g=this.pegs=[];for(let r=0;r<8;r++)for(let i=0;i<(r%2?7:8);i++)g.push([this.PX0+(r%2?65:32.5)+i*65,176+r*40])},
  plinkDn(x,y){const k=this.pk;if(k.st!=='ziel'||this.busy||x<this.PX0-60||x>this.PX1+60||y<40||y>600)return;k.drag=true;k.x=clamp(x,this.PX0+18,this.PX1-18)},
  plinkMv(x){const k=this.pk;if(k.drag)k.x=clamp(x,this.PX0+18,this.PX1-18)},
  plinkUp(){const k=this.pk;if(!k.drag)return;k.drag=false;this.plinkDrop(k.x)},
  plinkDrop(x){const k=this.pk;if(k.st!=='ziel'||this.busy||!this.pay())return;this.busy=true;this.wn=null;k.st='fall';k.t=0;k.my=0;k.mt=0;k.p={x,y:112,vx:rnd(-14,14),vy:0};k.idx=-1;Snd.sfx('shoot')},
  plinkU(dt){const k=this.pk;if(k.st==='fall'){k.t+=dt;const p=k.p,N=3,h=dt/N;if(p.y>k.my+3){k.my=p.y;k.mt=k.t}else if(k.t-k.mt>.6){k.mt=k.t;p.vx=rnd(-150,150);p.vy=-140}for(let s=0;s<N;s++){p.vy=Math.min(560,p.vy+820*h);p.x+=p.vx*h;p.y+=p.vy*h;p.vx*=1-.35*h;
        if(p.x<this.PX0+11){p.x=this.PX0+11;p.vx=Math.abs(p.vx)*.6}if(p.x>this.PX1-11){p.x=this.PX1-11;p.vx=-Math.abs(p.vx)*.6}
        if(p.y<480)for(const[a,b]of this.pegs){const dx=p.x-a,dy=p.y-b,d=hyp(dx,dy);if(d<19&&d>0){const nx=dx/d,ny=dy/d,v=p.vx*nx+p.vy*ny;p.x=a+nx*19;p.y=b+ny*19;if(v<0){p.vx-=1.5*v*nx;p.vy-=1.5*v*ny;p.vx+=rnd(-34,34);if(v<-60)Snd.sfx('tick',1+(b-176)/400);k.hot[a+','+b]=G.t}}}
        if(p.y>488&&k.idx<0)k.idx=clamp(Math.floor((p.x-this.PX0)/65),0,7);if(k.idx>=0){const m=this.PX0+32.5+k.idx*65;p.x+=(m-p.x)*Math.min(1,h*14);p.vx*=.9}
        if(p.y>540||k.t>12){p.y=540;if(k.idx<0)k.idx=clamp(Math.floor((p.x-this.PX0)/65),0,7);k.st='da';k.t=0;const n=k.c[k.idx];this.busy=false;if(n)this.win(n,n>=5);else this.lose();break}}}
    else if(k.st==='da'){k.t+=dt;if(k.t>1.5){k.st='ziel';this.plinkRoll()}}},
  plinkD(){const k=this.pk,X0=this.PX0,X1=this.PX1,t=G.t;rr(X0-30,54,X1-X0+60,532,36,'#6a4bd8',6);rr(X0-8,74,X1-X0+16,498,22,'#241a4d',5);c.fillStyle=lg(0,74,0,560,'rgba(120,190,255,.30)','rgba(120,120,255,.05)');c.fillRect(X0-6,78,X1-X0+12,486);
    line([[X0+10,112],[X1-10,112]],4,'rgba(255,255,255,.35)');
    k.c.forEach((n,i)=>{const x=X0+i*65,b=backOut((t-k.ct-i*.04)*4),f={0:'#5b5f8f',1:'#4bb8ff',2:'#4fc963',3:'#ff9d3c',5:'#ffd23f'}[n],on=k.st==='da'&&k.idx===i;rr(x+4,506,57,62,12,on&&Math.floor(t*8)%2?'#fff':f,4);at(x+32.5,538,b,b,0,()=>{if(n){text(n,-9,1,30,'#fff','center',6);put(iconSpr('shell'),14,1,.42)}else at(0,0,.5,.5,0,()=>path('M-14 6 C-8 -4 8 -4 14 6 M-14 -12 L-10 -12 M10 -12 L14 -12',null,7,'rgba(255,255,255,.6)'))});if(n===5&&b>=1)star(x+32.5,500,11+sin(t*5)*1.5,'#ffe14d',3)});
    for(const[a,b]of this.pegs){const h=k.hot[a+','+b],q=h?clamp(1-(t-h)*3,0,1):0;el(a,b,7+q*4,7+q*4,q>0?'#fff6b0':'#ffb3d9',2.5)}
    const pearl=(x,y,s=1)=>at(x,y,s,s,0,()=>{el(0,0,12,12,'#fff6cf',3.5);el(-3,-4,4,2.8,'#fff',0)});
    if(k.st==='ziel'){const x=k.drag?k.x:k.x+sin(t*1.6)*(this.left()>0?10:0);c.setLineDash([5,12]);line([[x,136],[x,500]],4,'rgba(255,255,255,.4)');c.setLineDash([]);claw(x,92,Math.PI,.62);pearl(x,114);if(!k.drag&&!(G.save.seen.c_pl)&&this.left()>0)finger(x+4,130);at(x-50,112,.6,.6,0,()=>path('M8 -14 L-14 0 L8 14Z','#ffd23f',5));at(x+50,112,.6,.6,0,()=>path('M-8 -14 L14 0 L-8 14Z','#ffd23f',5))}
    else{pearl(k.p.x,k.p.y);if(k.st==='da')G.save.seen.c_pl=1}},

  // ---------- Muscheltrick ----------
  CX:[330,560,790],
  cupsI(){this.busy=false;this.cp={st:'start',pos:[0,1,2],pearl:1,t:0,lift:[0,0,0]}},
  cupsLv(){return clamp(G.save.cup||1,1,5)},
  cupsGo(){if(this.busy||!this.pay())return;const k=this.cp;this.busy=true;this.wn=null;k.lv=this.cupsLv();k.st='zeig';k.t=0;k.pos=[0,1,2];k.lift=[0,0,0];k.pearl=irnd(0,2);k.n=[3,4,5,6,8][k.lv-1];k.d=[.78,.64,.52,.43,.36][k.lv-1];k.done=0;k.sel=null;k.last=null;Snd.sfx('buy')},
  cupsNext(){const k=this.cp;let a,b;do{a=irnd(0,2);b=(a+irnd(1,2))%3}while(k.last===a+b&&Math.random()<.6);k.last=a+b;k.sw={a,b,q:0};Snd.sfx('shoot',.7+Math.random()*.3)},
  cupsPick(i){const k=this.cp;if(k.st!=='rate')return;k.sel=i;k.st='auf';k.t=0;Snd.sfx('pop')},
  cupsU(dt){const k=this.cp;k.t+=dt;
    if(k.st==='zeig'){k.lift[k.pearl]=k.t<1.35?ease(k.t*3.4):1-ease((k.t-1.35)*4);if(k.t>1.7){k.lift=[0,0,0];k.st='misch';this.cupsNext()}}
    else if(k.st==='misch'){const w=k.sw;w.q+=dt/k.d;if(w.q>=1){const o=k.pos[w.a];k.pos[w.a]=k.pos[w.b];k.pos[w.b]=o;k.sw=null;if(++k.done>=k.n){k.st='rate';k.t=0;Snd.sfx('ding')}else this.cupsNext()}}
    else if(k.st==='auf'){const ok=k.sel===k.pearl;k.lift[k.sel]=ease(k.t*4);if(!ok)k.lift[k.pearl]=ease((k.t-.7)*4);if(k.t>(ok?.5:1.2)&&this.busy){this.busy=false;if(ok){this.win([2,2,3,3,4][k.lv-1],k.lv===5);G.save.cup=Math.min(5,k.lv+1)}else{G.save.cup=Math.max(1,k.lv-1);this.lose()}k.st='start';Save.now()}}},
  cupsXY(i){const k=this.cp,X=this.CX;let x=X[k.pos[i]],y=440;const w=k.sw;if(w&&(w.a===i||w.b===i)){const o=w.a===i?w.b:w.a,q=ease(w.q);x=lerp(X[k.pos[i]],X[k.pos[o]],q);y+=sin(q*Math.PI)*(w.a===i?52:-44)}return[x,y]},
  cupsD(){const k=this.cp,t=G.t,lv=k.st==='start'?this.cupsLv():k.lv,w=k.sw;
    for(let i=0;i<5;i++)star(432+i*64,92,22,i<lv?'#ffc928':'rgba(255,255,255,.18)',3.5);
    at(560,300,1.35,1.35,0,()=>{const rel=i=>{const[x,y]=this.cupsXY(i);return[(x-560)/1.35,(y-300)/1.35-40]};let l,r;if(w){const p=rel(w.a),q=rel(w.b);[l,r]=p[0]<q[0]?[p,q]:[q,p]}else if(k.st==='zeig'){const p=rel(k.pearl);p[1]-=k.lift[k.pearl]*70;if(k.pearl===0)l=p;else r=p}knips(t,{l,r,lx:w?sin(t*9)*.6:0,happy:k.st==='rate'||this.wn&&t-this.wn.t<2})});
    path('M150 420 L970 420 L1010 566 L110 566Z','#c98644',5);path('M150 420 L970 420 L976 444 L144 444Z','#e0a35e',0);path('M150 420 L970 420 L1010 566 L110 566Z',null,5);
    [0,1,2].map(i=>({i,p:this.cupsXY(i)})).sort((a,b)=>a.p[1]-b.p[1]).forEach(({i,p:[x,y]})=>{const L=k.lift[i]||0;el(x,y+56,72,15,'rgba(70,36,16,.3)',0);if(i===k.pearl&&L>.02)at(x,y+34,1.35,1.35,0,()=>ICON.pearl(1));put(bigShell(),x,y-L*104,1+(y-440)/900,L*-.12+(k.st==='rate'?sin(t*3+i*2)*.025:0));
      if(k.st==='rate'){reg('cu'+i,x-84,y-80,168,160,()=>this.cupsPick(i),2);if(k.t>1)arrow(x,y-84,0,.55)}});
    if(k.st==='start'){this.coinBtn(560,610,()=>this.cupsGo());at(780,610,1,1,0,()=>{rr(-66,-32,132,64,22,'rgba(255,255,255,.14)',3,'rgba(255,255,255,.4)');put(iconSpr('shell'),-28,0,.9);text('+'+[2,2,3,3,4][lv-1],24,2,34,'#fff','center',7)})}},

  // ---------- Höher oder tiefer ----------
  karteI(){this.busy=false;this.kk={st:'start',cur:irnd(3,7),n:0,t:0,ct:G.t}},
  karteGo(){if(this.busy||!this.pay())return;this.wn=null;Object.assign(this.kk,{st:'wahl',cur:irnd(2,8),n:0,nx:null,ct:G.t});Snd.sfx('buy')},
  karteTip(up){const k=this.kk;if(k.st!=='wahl'||this.busy||(up?k.cur===9:k.cur===1))return;let v;do v=irnd(1,9);while(v===k.cur);k.nx=v;k.up=up;k.st='dreh';k.t=0;k.sh=false;this.busy=true;Snd.sfx('chop')},
  karteNimm(){const k=this.kk;if(k.st!=='wahl'||!k.n||this.busy)return;const n=STUFE[k.n-1];k.st='start';k.n=0;this.win(n,n>=5)},
  karteU(dt){const k=this.kk;k.t+=dt;if(k.st!=='dreh')return;const ok=(k.nx>k.cur)===k.up;if(k.t>.55&&!k.sh){k.sh=true;Snd.sfx(ok?'good':'hit')}
    if(k.t>1.5){this.busy=false;k.cur=k.nx;k.nx=null;k.ct=G.t;if(!ok){k.st='start';k.n=0;this.lose()}else if(++k.n>=5){k.st='start';k.n=0;this.win(STUFE[4],true)}else{k.st='wahl';if(k.n===1&&!G.save.seen.c_take){G.save.seen.c_take=1;Snd.say('c_take')}}}},
  karte1(v,x,y,s=1,sx=1){at(x,y,s*sx,s,0,()=>{rr(-88,-120,176,240,22,'#fffdf6',5);rr(-76,-108,152,216,14,null,3,'#f0d9a8');text(v,-54,-78,46,'#ff4d5e');at(54,80,1,1,Math.PI,()=>text(v,0,2,46,'#ff4d5e'));put(fishSpr(KFISCH[v],Math.floor(G.t*8)%8),0,2,1.05)})},
  karteR(x,y,sx=1){at(x,y,sx,1,0,()=>{rr(-88,-120,176,240,22,'#6a4bd8',5);rr(-74,-106,148,212,14,'#8a6bf0',3);for(let i=0;i<5;i++)at([-40,40,0,-40,40][i],[-64,-64,0,64,64][i],i===2?1.5:.75,i===2?1.5:.75,0,ICON.shell)})},
  karteD(){const k=this.kk,t=G.t,on=k.st==='wahl';
    const b=backOut((t-k.ct)*4);this.karte1(k.cur,376,222,.9+.1*b);const q=k.st==='dreh'?k.t/.55:0;if(q>=1)this.karte1(k.nx,636,222,1,Math.max(.03,Math.min(1,(q-1)*3)));else this.karteR(636,222,k.st==='dreh'?Math.max(.03,1-Math.max(0,q*1.6-.6)):1);
    if(k.st==='dreh'){const ok=(k.nx>k.cur)===k.up;at(506,222,.9,.9,k.up?0:Math.PI,()=>path('M0 -38 L34 0 L14 0 L14 34 L-14 34 L-14 0 L-34 0Z',k.up?'#5fd66f':'#4bb8ff',5));if(k.sh)at(636,112,1.4,1.4,0,()=>{el(0,0,22,22,ok?'#4fc963':'#ff6b6b',4);ok?ICON.ok():ICON.x()})}
    for(let v=1;v<=9;v++){const X=288+(v-1)*54,me=v===k.cur;rr(X-23,366,46,46,12,me?'#ffd23f':v>k.cur?'rgba(95,214,111,.75)':'rgba(75,184,255,.75)',me?5:3);text(v,X,390,28,'#fff','center',6)}
    if(k.st==='start')this.coinBtn(506,512,()=>this.karteGo());
    else{const up=(id,x,u,off)=>btn(id,x,506,150,118,{col:u?'green':'blue',off:off||!on,pulse:on&&!off,draw:()=>at(0,0,1.15,1.15,u?0:Math.PI,()=>path('M0 -36 L34 0 L14 0 L14 32 L-14 32 L-14 0 L-34 0Z','#fff',5)),fn:()=>this.karteTip(u)});up('hoch',330,true,k.cur===9);up('tief',500,false,k.cur===1);
      if(k.n)btn('nimm',686,506,176,118,{col:'yel',off:!on,draw:()=>{put(iconSpr('shell'),-40,-6,1.1);text('+'+STUFE[k.n-1],34,-4,42,'#fff','center',8);at(0,36,.8,.8,0,()=>path('M-26 0 L26 0',null,5,'rgba(255,255,255,.7)'))},fn:()=>this.karteNimm()})}
    STUFE.forEach((n,i)=>{const y=470-i*88,on=i<k.n,nxt=i===k.n&&k.st!=='start';rr(826,y-36,150,74,20,on?'#ffd23f':nxt?'rgba(255,255,255,.32)':'rgba(255,255,255,.12)',on||nxt?5:3,on?INK:'rgba(255,255,255,.5)');put(iconSpr('shell'),866,y,.85);text('+'+n,924,y+2,34,'#fff','center',7)})},

  // ---------- Fionas Schatztruhe ----------
  schatzI(){this.sel=null;this.loot=null},
  schatzList(){return Object.keys(XTRA)},
  schatzD(){const s=G.save;at(96,612,1.5,1.5,0,()=>NPC.f(G.t,{talk:Snd.sayId&&LINES[Snd.sayId][0]==='f'?Snd.level():0}));
    this.schatzList().forEach((k,i)=>{const Q=XTRA[k],X=300+(i%5)*150,Y=182+Math.floor(i/5)*232,own=!Q.n&&s.x[k],can=s.shells>=Q.p;rr(X-67,Y-100,134,206,22,own?'#c9f3ce':Q.n?'#e3f3ff':'#fffaf0',4);put(xSpr(k),X,Y-28,1);
      if(own)at(X,Y+72,.95,.95,0,()=>{el(0,0,22,22,'#4fc963',4);ICON.ok()});else{rr(X-50,Y+51,100,40,20,can?'#5fd66f':'#c3ccdc',3);put(iconSpr('shell'),X-24,Y+71,.64);text(Q.p,X+18,Y+72,25,'#fff','center',5)}
      reg('x_'+k,X-67,Y-100,134,206,()=>{this.sel=k;Snd.say(own?'x_own':'x_'+k)},2)})},
  schatzX(){const s=G.save;if(this.loot){veil(.6);box(()=>{const L=this.loot;panel(242,150,540,330);if(L.coins){put(iconSpr('coin'),430,300,2.6);text('+'+L.coins,570,304,76,'#24365c')}else L.L.forEach((k,i)=>{const b=backOut((G.t-L.t-i*.14)*4);if(b>0)put(ingSpr(k),352+(i%3)*160,250+Math.floor(i/3)*120,1.35*b)});btn('lok',512,560,170,92,{icon:'ok',col:'green',pulse:1,is:1.25,fn:()=>{this.loot=null}})});return}
    const k=this.sel;if(!k)return;const Q=XTRA[k],own=!Q.n&&s.x[k],can=s.shells>=Q.p;veil(.6);box(()=>{panel(232,96,560,440);rr(282,150,210,210,26,'#fff0b0',4);put(xSpr(k),387,255,1.55);this.schatzHilft(k);
      if(own)at(512,456,1.7,1.7,0,()=>{el(0,0,24,24,'#4fc963',4);ICON.ok()});else btn('xbuy',512,456,270,104,{col:can?'green':'gray',pulse:can,draw:()=>{put(iconSpr('shell'),-62,0,1.4);text(Q.p,28,2,46,'#fff','center',8)},fn:()=>this.schatzBuy(k)});
      btn('xx',790,100,70,66,{icon:'x',col:'red',is:.8,fn:()=>{this.sel=null}})})},
  schatzHilft(k){ // kleines Bild rechts: wobei es hilft
    const t=G.t;rr(532,150,210,210,26,'#dff4ff',4);c.save();c.beginPath();c.roundRect(534,152,206,206,24);c.clip();at(637,255,1,1,0,()=>{
      const sea=()=>{c.fillStyle=lg(0,-105,0,105,'#8fe6f2','#2fa9d6');c.fillRect(-110,-110,220,220)},kit=()=>{c.fillStyle='#ffd9a0';c.fillRect(-110,-110,220,220);c.fillStyle='#c98644';c.fillRect(-110,56,220,60)},fl=(x,y,s=.62)=>at(x,y,s,s,0,()=>flitzSwim(t,{air:2,fin:2,gun:2,hat:G.save.hat}));
      if(k==='kompass'){sea();fl(-34,16,.55);at(56,-46,.7,.7,0,ICON.chest);at(20,-18,.6,.6,-2.3,()=>path('M-15 -46 L15 -46 L15 -14 L32 -14 L0 20 L-32 -14 L-15 -14Z','#ffd23f',5))}
      if(k==='schutz'){sea();fl(-24,14,.55);arc(-24,12,62+sin(t*4)*2,0,TAU,4,'#fff');put(spr('jelx',90,130,()=>{for(let i=0;i<4;i++)path(`M${-18+i*12} 4 C${-14+i*12} 20 ${-24+i*12} 34 ${-18+i*12} 50`,null,4,'#ffc2ef');path('M-34 8 C-38 -44 38 -44 34 8 C24 14 -24 14 -34 8Z','#ff7ed6');eye(-9,-9,5.5);eye(10,-9,5.5)}),72,-6,.8)}
      if(k==='reserve'){sea();fl(-6,24,.6);const q=(t*.5)%1;rr(-80,-80,160,26,13,'rgba(14,30,66,.7)',3.5);rr(-76,-76,Math.max(20,152*q),18,9,q<.25?'#ff5d6c':'#6fdcff',0)}
      if(k==='laterne'){sea();fl(-40,30,.5);[[40,-46],[62,10],[-10,-62]].forEach(([x,y],i)=>put(fishSpr('gold',Math.floor(t*8+i*3)%8),x,y+sin(t*2+i)*6,.62,0,-1))}
      if(k==='pips'){sea();fl(-44,34,.5);const q=.5+.5*sin(t*1.4);at(lerp(70,0,q),-30,.62,.62,0,()=>{c.scale(-1,1);pips(t)});put(fishSpr('tomate',0),lerp(26,-44,q),-28,.55);put(bubSpr(),lerp(26,-44,q),-28,1.35)}
      if(k==='schluessel'){sea();at(0,40,2.2,2.2,0,ICON.chest);for(let i=0;i<4;i++)put(iconSpr(i===1?'shell':'coin'),-54+i*36,-40+sin(t*3+i)*8,.85)}
      if(k==='loeffel'){kit();for(let i=0;i<3;i++)star((i-1)*56,-52,24,'#ffc928',4);put(dishSpr('suppe'),0,36,1)}
      if(k==='uhr'){kit();at(-34,96,.95,.95,0,()=>guest('katze',t,{happy:1}));at(48,96,.95,.95,0,()=>guest('frosch',t,{happy:1}));at(8,-66+sin(t*3)*5,.8,.8,0,ICON.music)}
      if(k==='korb'){kit();this.korbWant().slice(0,3).forEach((q,i)=>put(ingSpr(q),(i-1)*58,-10+(i%2)*20,1.1))}
      if(k==='beutel'){kit();put(iconSpr('coin'),-44,0,1.3);text('+'+beutelN(),34,2,42,'#24365c')}});c.restore();rr(532,150,210,210,26,null,4)},
  korbWant(){ // zuerst, was heute in der Küche fehlt, dann Zutaten aus den besten bekannten Gebieten
    const s=G.save,L=[],inv={...s.inv};Task.list().forEach((t,i)=>{if(t.k==='cook'&&!Task.done(t,i))for(let k=Task.have(t,i);k<t.n;k++)for(const q in REC[t.id].need)for(let j=0;j<REC[t.id].need[q];j++){if((inv[q]||0)>0)inv[q]--;else L.push(q)}});
    const P=[...new Set(known().slice(-6).flatMap(r=>Object.keys(REC[r].need)))].sort((a,b)=>(s.inv[a]||0)-(s.inv[b]||0));for(let i=0;L.length<6;i++)L.push(P[i%Math.min(4,P.length)]);return L.slice(0,6)},
  schatzBuy(k){const s=G.save,Q=XTRA[k];if(!Q.n&&s.x[k])return;if(s.shells<Q.p){Snd.sfx('no');Snd.say('c_poor');return}s.shells-=Q.p;Snd.sfx('buy');this.sel=null;
    if(k==='korb'){const L=this.korbWant();for(const q of L)s.inv[q]=(s.inv[q]||0)+1;this.loot={L,t:G.t}}else if(k==='beutel'){const n=beutelN();s.coins+=n;this.loot={coins:n,t:G.t};Snd.sfx('coin')}else{s.x[k]=1;burstScreen();Snd.say('x_yes')}Save.now()}
});
// ---------- Wirkung beim Tauchen ----------
const Pips={
  start(D){D.pp={x:D.x-90,y:D.y-50,dir:1,f:null,p:0}},
  upd(D,dt){const q=D.pp;q.p+=dt;if(q.f&&(q.f.st!=='trap'||D.n>=D.cap))q.f=null;
    if(!q.f&&D.n<D.cap&&!D.end)q.f=D.fish.filter(f=>f.st==='trap'&&hyp(f.x-D.x,f.y-D.y)<950).sort((a,b)=>hyp(a.x-q.x,a.y-q.y)-hyp(b.x-q.x,b.y-q.y))[0]||null;
    let tx=D.x-D.face*92,ty=D.y-62+sin(G.t*2)*10,v=0;if(q.f){const f=q.f,d=hyp(f.x-q.x,f.y-q.y);if(d<46||q.c===f){q.c=f;f.t=Math.min(f.t,5);tx=D.x;ty=D.y;v=360;f.x=lerp(f.x,q.x+q.dir*40,Math.min(1,dt*9));f.y=lerp(f.y,q.y+4,Math.min(1,dt*9))}else{tx=f.x;ty=f.y;v=470}}else q.c=null;
    const dx=tx-q.x,dy=ty-q.y,d=hyp(dx,dy)||1;if(!v)v=Math.min(620,d*3.2);const m=Math.min(d,v*dt);q.x+=dx/d*m;q.y+=dy/d*m;if(Math.abs(dx)>14)q.dir=dx<0?-1:1;else if(!q.f)q.dir=D.face},
  draw(D){const q=D.pp;put(pipsSpr(Math.floor(q.p*9)%8),q.x,q.y,.74,0,q.dir)}
};
function compass(D){ // zeigt Truhen und Sternenfische am Bildrand
  const W=G.W,H=G.H,L=[];const q=D.chests.filter(q=>!q.o).sort((a,b)=>hyp(a.x-D.x,a.y-D.y)-hyp(b.x-D.x,b.y-D.y))[0];if(q)L.push([q.x,q.y-20,'chest']);const f=D.fish.find(f=>f.id==='gold'&&f.st==='swim');if(f)L.push([f.x,f.y,'star']);
  for(const[x,y,ic]of L){const X=x-D.camX,Y=y-D.camY;if(X>30&&X<W-30&&Y>30&&Y<H-30)continue;const a=Math.atan2(Y-H/2,X-W/2),rx=W/2-74,ry=H/2-150,k=Math.min(rx/Math.max(.001,Math.abs(cos(a))),ry/Math.max(.001,Math.abs(sin(a)))),px=W/2+cos(a)*k,py=H/2-20+sin(a)*k;
    at(px,py,1,1,0,()=>{at(0,0,1,1,a,()=>path('M30 -15 L54 0 L30 15Z','#ffd23f',4));el(0,0,31,31,'rgba(16,36,70,.72)',3.5,0,'#fff');put(iconSpr(ic),0,0,.68)})}}
