// Extended: Angeln am Steg mit Willi, dem Walross. Seifenblase statt Haken, danach dem Fisch im Balken folgen
'use strict';
FACE.wi=[0,-96,.95];
const ACH=9; // ab diesem Tag der Geschichte darf geangelt werden
const AFISCH={ // d = Schwierigkeit 1 bis 5, ab = Tag der Geschichte, n = Häufigkeit, sp = besonderes Gericht
 tomate:{d:1,ab:1,n:4},kartoffel:{d:1,ab:2,n:4},nudel:{d:2,ab:4,n:3},kaese:{d:2,ab:5,n:3},brot:{d:2,ab:7,n:3},ei:{d:3,ab:8,n:3},milch:{d:2,ab:10,n:3},karotte:{d:4,ab:13,n:2},zitrone:{d:4,ab:16,n:2},chili:{d:5,ab:19,n:2},gold:{d:4,ab:4,n:.5},
 mais:{d:1,ab:8,n:3,sp:'maiskolben'},gurke:{d:2,ab:8,n:3,sp:'gurkensalat'},erdbeere:{d:3,ab:10,n:2.5,sp:'erdbeertoertchen'},banane:{d:3,ab:12,n:2.5,sp:'bananenmilch'},melone:{d:4,ab:14,n:2.2,sp:'melonensalat'},ananas:{d:5,ab:17,n:2.2,sp:'ananaspizza'}};
for(const f of['mais','gurke','erdbeere','banane','melone','ananas'])FISH[f]={ing:f,s:60,hits:1,r:30};
const ANG={rute:[60,220,560],koeder:[50,180,480],eimer:[70,240,520]};
const angelReady=()=>{const s=G.save;return!s.angel.on&&(s.ch>=ACH||s.done)};
const rute=(lv,s=1)=>at(0,0,s,s,0,()=>{const f=['#c98644','#5fd66f','#4bb8ff','#c77dff'][clamp(lv,0,3)];path('M-34 38 L30 -40',null,11);path('M-34 38 L30 -40',null,5.5,f);path('M-36 40 L-18 18',null,13);path('M-36 40 L-18 18',null,7,'#5b3a24');el(-16,22,10,10,'#cfd8e6',3.5);el(-16,22,3.5,3.5,INK,0);path('M30 -40 C38 -20 38 0 34 14',null,2.5,'#fff');put(bubSpr(),34,24,.62);if(lv>1)star(6,-10,6,'#ffe14d',2)});
const AICON={rute:lv=>rute(lv),koeder:lv=>{path('M-24 -16 L24 -16 L19 32 L-19 32Z',['#a9b9d0','#a9b9d0','#5fd66f','#ffc928'][lv]);el(0,-16,24,8,'#6a4228');for(let i=0;i<=lv;i++)at([-10,8,0,16][i],[-22,-24,-34,-34][i],.42,.42,i,[ING.beere,ING.mais,ING.erdbeere,ING.honig][i])},eimer:lv=>{const k=.8+lv*.14;at(0,6,k,k,0,()=>{path('M-26 -14 C-24 -52 24 -52 26 -14',null,8);path('M-26 -14 C-24 -52 24 -52 26 -14',null,3.5,'#cfd8e6');path('M-28 -14 L28 -14 L21 32 L-21 32Z',['#8d9bb5','#4bb8ff','#ff6f91','#ffc928'][lv]);el(0,-14,28,9,'#2f7fb8');at(4,-20,.5,.5,-.6,()=>FF.tomate(0))})}};
const kistenDing={holz(){at(0,0,1.15,1.15,.1,ICON.holz)},post(){at(0,0,1,1,.35,()=>{path('M-12 -14 L12 -14 L14 22 C14 28 -14 28 -14 22Z','rgba(190,240,210,.85)');rr(-6,-30,12,17,3,'rgba(190,240,210,.9)');rr(-5,-36,10,9,2,'#c98644',3);rr(-7,-6,14,24,3,'#fff4dc',2.5);path('M-3 1 L4 1 M-3 7 L3 7',null,2,'#b9823f')})},stiefel(){path('M-16 -26 L8 -26 L10 4 C26 6 28 20 26 24 L-18 24 C-20 10 -12 0 -16 -26Z','#6a7f4a');rr(-19,-30,30,10,4,'#8da368',3);rr(-20,22,48,8,3,'#4a3a2a',3);path('M-10 -4 L4 -4 M-10 4 L6 4',null,3,'#d9d0a8')}};
const dingSpr=k=>spr('ding_'+k,90,90,kistenDing[k]);
const Angeln={
  pausedByDialog:true,
  enter(){const s=G.save;Snd.setTheme('dive');this.p=new Parts();this.max=8+s.angel.eimer*2;this.n=0;this.st='wahl';this.t=0;this.got={};this.coins=0;this.shells=0;this.holz=0;this.metall=0;this.fly=[];this.f=[];this.neu=[];this.end=false;this.big=null;Dialog.clear();for(let i=0;i<9;i++)this.spawn(true);
    s.angel.day=s.day;Save.now();Dialog.tip('a_wurf',{})},
  leave(){Dialog.clear();Save.now()},resize(){},
  oy(){return Math.max(210,G.H*.34)}, // Wasserlinie
  boden(){return G.H-46},
  spitze(){return{x:Math.min(330,G.W*.27),y:this.oy()-128}},
  arten(){const s=G.save,c_=s.done?99:s.ch;return Object.keys(AFISCH).filter(k=>AFISCH[k].ab<=c_)},
  spawn(first){const s=G.save,A=this.arten(),k0=s.angel.koeder,w=k=>{const F=AFISCH[k];let v=F.n*(F.sp?1+k0*.35:1)*(k==='gold'?1+k0*.6:1);if(this.f.some(q=>q.id===k))v*=.35;const want=Task.list().some((t,i)=>t.k==='col'&&t.id===k&&!Task.done(t,i));return want?v+4:v};
    let id;const r=Math.random();const ding=this.f.some(q=>q.ding);if(!first&&!ding&&r<.2){id=pick(s.haus.on?['holz','holz','post','stiefel']:['post','stiefel']);this.f.push({id,ding:1,x:G.W+60,yk:.02,v:-rnd(16,30),p:rnd(9),st:'frei',d:0});return}
    let q=Math.random()*A.reduce((a,k)=>a+w(k),0);id=A[0];for(const k of A){q-=w(k);if(q<=0){id=k;break}}
    const F=AFISCH[id],big=Math.random()<.1&&id!=='gold',l=Math.random()<.5;this.f.push({id,x:first?rnd(G.W*.36,G.W-60):l?-60:G.W+60,yk:clamp((F.d-1)*.19+rnd(.08,.28),.08,.94),v:(l?1:-1)*rnd(22,46)*(1+F.d*.12),p:rnd(9),st:'frei',d:F.d,big})},
  fy(f){return lerp(this.oy()+34,this.boden()-30,f.yk)},
  down(x,y){if(this.st==='wahl'&&!this.end){if(y<this.oy()-10)return;const S=this.spitze();this.h={x0:S.x,y0:S.y,x:clamp(x,S.x*.75,G.W-40),y:clamp(y,this.oy()+20,this.boden()-24),t:0};this.st='wurf';Snd.sfx('shoot',.8);this.wt=0}
    else if(this.st==='warten'||this.st==='biss')this.zieh();else if(this.st==='kampf')this.zy=y},
  move(x,y){if(this.st==='kampf')this.zy=y},
  zieh(){if(this.st==='biss'){this.kampf()}else if(this.st==='warten'&&this.wt>.6){this.st='wahl';this.h=null;for(const f of this.f)if(f.st==='neu')f.st='frei';Snd.sfx('pop')}},
  biss(f){this.st='biss';this.b=f;f.st='biss';this.bt=0;Snd.sfx('ding');Dialog.tip('a_biss',{once:1});this.p.burst(f.x,this.fy(f),10,'bub','#fff',160)},
  kampf(){const f=this.b;if(f.ding){this.fang(f);return}const lv=G.save.angel.rute,d=Math.min(5,f.d+(f.big?1:0));this.st='kampf';this.d=d;this.size=clamp(.40-d*.036+lv*.045,.22,.5);this.zone=.5;this.pos=.5;this.ziel=.5;this.pv=0;this.zt=.5;this.pr=.34;this.kt=0;this.mt=.6;this.zy=null;Snd.sfx('trap');Dialog.tip('a_balken',{once:1})},
  fang(f){const s=G.save;this.st='jubel';this.jt=0;this.b=f;Snd.sfx('win');const x=f.x,y=this.fy(f);this.p.burst(x,y,20,'star',CONF,300);this.p.burst(x,y,12,'bub','#fff',220);
    if(f.ding){if(f.id==='holz'){this.holz+=2;Dialog.tip('a_holz',{once:1})}if(f.id==='post'){this.coins+=15+s.ch*2;Dialog.tip('a_post',{once:1})}if(f.id==='stiefel'){if(s.haus.on)this.metall++;else this.coins+=8;Snd.sfx('laugh');if(!Dialog.tip('a_stiefel',{once:1})&&Math.random()<.4)Snd.say('a_stiefel')}return}
    s.book[f.id]=(s.book[f.id]||0)+1;if(f.id==='gold'){this.shells+=3;return}const n=f.big?3:1+(Math.random()<.25+f.d*.06?1:0);this.got[f.id]=(this.got[f.id]||0)+n;f.n=n;Task.add('col',f.id,n);
    const r=AFISCH[f.id].sp;if(r&&!s.rez[r]){s.rez[r]=1;this.neu.push(r);Dialog.tip('a_neu',{once:1})}else if(Math.random()<.3)Dialog.quick(pick(['l1','l2','l3']))},
  weg(){this.st='weg';this.jt=0;this.b.st='flucht';this.b.v=(this.b.x>G.W/2?1:-1)*330;Snd.sfx('no');if(!Dialog.tip('a_weg',{once:1}))this.p.burst(this.b.x,this.fy(this.b),8,'bub','#fff',140)},
  naechster(){this.n++;this.h=null;this.b=null;this.st='wahl';this.f=this.f.filter(f=>f.st!=='raus');while(this.f.length<9)this.spawn();if(this.n>=this.max)this.fertig()},
  fertig(){if(this.end)return;this.end=true;this.resT=G.t;const s=G.save;for(const k in this.got)s.inv[k]=(s.inv[k]||0)+this.got[k];s.coins+=this.coins;s.shells+=this.shells;s.haus.holz+=this.holz;s.haus.metall+=this.metall;s.phase='evening';Hub.greeted=false;Hub.x=560;Hub.cam=undefined;Hub.rezL=(Hub.rezL||[]).concat(this.neu);Snd.sfx('fan');Dialog.clear();Save.now()},
  upd(dt){this.t+=dt;this.p.upd(dt);for(const f of this.fly)f.t+=dt*1.7;this.fly=this.fly.filter(f=>f.t<1);const W=G.W;
    for(const f of this.f){f.p+=dt*(5+Math.abs(f.v)*.05);if(f.st==='frei'){f.x+=f.v*dt*(f.ding?1:1+.5*sin(f.p*.2));if(f.x<-80&&f.v<0||f.x>W+80&&f.v>0){f.v*=-1;if(f.ding)f.weg=1}if(!f.ding&&f.x<this.spitze().x*.55&&f.v<0)f.v*=-1}else if(f.st==='flucht'){f.x+=f.v*dt;if(f.x<-90||f.x>W+90)f.weg=1}}
    this.f=this.f.filter(f=>!f.weg);if(this.f.length<9&&Math.random()<dt*.5)this.spawn();if(this.end)return;const h=this.h;
    if(this.st==='wurf'){h.t+=dt*1.5;if(h.t>=1){this.st='warten';this.wt=0;Snd.sfx('splash',1.2);this.p.burst(h.x,Math.max(h.y,this.oy()),9,'bub','#fff',150);const L=this.f.filter(f=>f.st==='frei').map(f=>({f,d:hyp(f.x-h.x,(this.fy(f)-h.y)*1.3)*(f.ding?.8:1)})).sort((a,b)=>a.d-b.d);if(L[0]){L[0].f.st='neu';L[0].f.w=.35+Math.random()*.9/(1+G.save.angel.koeder*.4);this.lock=L[0].f}}}
    if(this.st==='warten'){this.wt+=dt;const f=this.lock;if(!f||f.weg||f.st!=='neu'){this.st='wahl';this.h=null}else{const yk=(h.y-this.oy()-34)/(this.boden()-this.oy()-64),dx=h.x-f.x,sp=150+(1-Math.min(1,Math.abs(dx)/500))*40;f.v=Math.sign(dx||1)*Math.abs(f.v);if(Math.abs(dx)>34)f.x+=Math.sign(dx)*sp*dt*(Math.abs(dx)>420?2:1);f.yk=lerp(f.yk,clamp(yk,f.ding?0:.02,.98),Math.min(1,dt*2.2));if(Math.abs(dx)<=36){f.w-=dt;if(f.w<=0)this.biss(f)}}}
    if(this.st==='biss'){this.bt+=dt;if(this.bt>3.2){this.bt=0;Snd.sfx('ding')}} // wartet geduldig
    if(this.st==='kampf'&&!(Dialog.hint&&Dialog.hint.id==='a_balken'&&this.kt<.05&&!G.ptr.down)){this.kt+=dt;const d=this.d,g=this.balken();
      this.mt-=dt;if(this.mt<=0){this.mt=rnd(.9,1.7)-d*.11;const w=.2+d*.11;this.ziel=clamp(this.pos+rnd(-w,w)*1.25,.05,.95);if(Math.abs(this.ziel-this.pos)<.08)this.ziel=clamp(1-this.pos,.05,.95)}
      const vm=.16+d*.095;this.pv=lerp(this.pv,clamp((this.ziel-this.pos)*4,-vm,vm),Math.min(1,dt*6));this.pos=clamp(this.pos+this.pv*dt+(d>3?sin(G.t*9)*.0025:0),.03,.97);
      if(this.zy!=null)this.zt=clamp((this.zy-g.y)/g.h,this.size/2,1-this.size/2);this.zone=lerp(this.zone,this.zt,Math.min(1,dt*8));
      this.in=Math.abs(this.pos-this.zone)<this.size/2+.012;if(this.zy==null)this.pr=Math.max(.3,this.pr-dt*.01);else this.pr+=this.in?dt*(.215-d*.007):-dt*(.06+d*.011);if(this.in&&(this.tk=(this.tk||0)+dt)>.22){this.tk=0;Snd.sfx('stir',1+this.pr)}
      const f=this.b;f.x=lerp(f.x,h.x+sin(G.t*4)*20*(this.in?.6:1.4),dt*5);if(this.pr>=1)this.fang(f);else if(this.pr<=0)this.weg()}
    if(this.st==='jubel'){this.jt+=dt;const f=this.b;if(this.jt>.1&&f.st!=='raus'){f.st='raus';const S=f.ding?dingSpr(f.id):f.id==='gold'?iconSpr('shell'):ingSpr(f.id),k=f.ding?1:f.id==='gold'?3:f.n;for(let i=0;i<k;i++)this.fly.push({s:S,x:f.x,y:this.fy(f),t:-.5-i*.12})}if(this.jt>1.5)this.naechster()}
    if(this.st==='weg'){this.jt+=dt;if(this.jt>1.1)this.naechster()}},
  balken(){const h=Math.min(430,G.H*.6),x=clamp(this.b.x+(this.b.x>G.W*.55?-190:190),G.W*.36,G.W-110);return{x,y:(G.H-h)/2+24,h,w:74}},
  draw(){const t=G.t,W=G.W,H=G.H,oy=this.oy(),s=G.save,bo=this.boden();c.fillStyle=lg(0,0,0,oy,'#8fd8fa','#e9fbff');c.fillRect(0,0,W,oy+10);el(W*.82,70,44,44,'#fff3a6',0);for(let i=0;i<4;i++){const X=((i*380+t*8)%(W+400))-200;c.globalAlpha=.85;for(const[x,y,r]of[[-44,10,24],[-12,-4,32],[24,0,28],[54,12,20]])el(X+x,56+(i*47)%80+y,r,r,'#fff',0);c.globalAlpha=1}
    at(W*.6,oy+4,1.2,1.2,0,()=>path('M-170 4 C-120 -50 -60 -30 -20 -64 C30 -44 90 -44 160 4Z','#6cc6a0',0));
    c.fillStyle=lg(0,oy,0,H,'#7fe0f2','#2fa9d6','#125a90');c.fillRect(0,oy,W,H);c.globalAlpha=.18;for(let i=0;i<5;i++){const x=i*W/4+sin(t*.4+i)*30;c.fillStyle=lg(0,oy,0,H,'#fff','rgba(255,255,255,0)');c.beginPath();c.moveTo(x,oy);c.lineTo(x+70,oy);c.lineTo(x-40,H);c.lineTo(x-170,H);c.fill()}c.globalAlpha=1;
    c.beginPath();c.moveTo(-10,H+10);for(let x=-10;x<=W+40;x+=40)c.lineTo(x,bo+sin(x*.008)*14);c.lineTo(W+40,H+10);c.closePath();c.fillStyle='#f0d68c';c.fill();ink(4.5);c.stroke();for(const[x,k,z]of[[.12,0,.8],[.45,0,.6],[.74,1,.7],[.93,0,.9]])at(W*x,bo+8,z,z,sin(t+x*9)*.05,()=>DECO.gras[k](t));
    // Fische
    for(const f of this.f){if(f.st==='raus')continue;const y=this.fy(f),k=(f.big?1.5:1)*.95,dir=f.v<0?-1:1;if(f.ding){put(dingSpr(f.id),f.x,oy+(f.st==='frei'?8:lerp(8,y-oy,.6))+sin(t*2+f.p*.05)*5,1,sin(t*1.5)*.12);continue}
      if(f.id==='gold'||AFISCH[f.id].sp){c.fillStyle=rg(f.x,y,58,'rgba(255,240,150,.55)','rgba(255,240,150,0)');c.fillRect(f.x-60,y-60,120,120);if(Math.floor(t*2+f.p*.1)%3===0)star(f.x+26,y-26,7,'#fff',0)}put(fishSpr(f.id,Math.floor(f.p*1.7)%8),f.x,y+(f.st==='biss'?sin(t*22)*4:0),k,this.st==='kampf'&&f===this.b?sin(t*12)*.25:0,dir)}
    // Wasserlinie
    c.beginPath();for(let x=-10;x<=W+20;x+=18){const y=oy+sin(x*.02+t*2)*4;x<0?c.moveTo(x,y):c.lineTo(x,y)}ink(7,'#fff');c.stroke();
    // Steg, Willi, Flitz
    const S=this.spitze(),sx=S.x-118;for(const x of[30,S.x-60])rr(x-10,oy-46,20,H-oy,5,'#8a5a3b');rr(-30,oy-58,S.x+10,24,7,WOOD);for(let x=10;x<S.x-30;x+=44)path(`M${x} ${oy-56} L${x} ${oy-36}`,null,2.5,WOODD);
    at(66,oy-56,.92,.92,0,()=>NPC.wi(t,{talk:Snd.sayId&&LINES[Snd.sayId][0]==='wi'?Snd.level():0}));at(sx,oy-54,1,1,0,()=>flitzStand(t,{hat:s.hat,up:this.st==='jubel'}));at(clamp(sx-66,130,900),oy-58,.62,.62,0,()=>AICON.eimer(s.angel.eimer));
    const zug=this.st==='kampf'||this.st==='biss',wi=this.st==='wurf'?-.5+this.h.t*.6:zug?.25+sin(t*16)*.05:0,tx=S.x+(zug?14:0),ty=S.y+(zug?20:0);path(`M${sx+26} ${oy-98} Q${(sx+tx)/2+10} ${ty+10} ${tx} ${ty}`,null,10);path(`M${sx+26} ${oy-98} Q${(sx+tx)/2+10} ${ty+10} ${tx} ${ty}`,null,5,['#c98644','#5fd66f','#4bb8ff','#c77dff'][s.angel.rute]);
    if(this.h&&this.st!=='jubel'&&this.st!=='weg'){const h=this.h,q=Math.min(1,h.t),f=this.b,x=zug&&f?f.x+(f.v<0?-30:30):lerp(h.x0,h.x,q),y=zug&&f?this.fy(f):lerp(h.y0,h.y,ease(q))-sin(q*Math.PI)*90*(1-q*.3);c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo((tx+x)/2,Math.min(ty,y)+(zug?20:60),x,y);ink(2.5,'#fff');c.stroke();put(bubSpr(),x,y,.9+.06*sin(t*5));if(this.st==='warten')el(x,y,5,5,'#ff5d6c',2)}else{line([[tx,ty],[tx+3,ty+46+sin(t*2)*5]],2.5,'#fff');put(bubSpr(),tx+3,ty+60+sin(t*2)*5,.75)}
    if(this.st==='wahl'&&!this.end&&this.n===0){const f=this.f.filter(f=>!f.ding&&f.st==='frei'&&f.x>W*.38&&f.x<W*.85).sort((a,b)=>a.d-b.d)[0];if(f)finger(f.x,this.fy(f)+10)}
    if(this.st==='biss'){const f=this.b,k=1+.14*sin(t*14);at(f.x,this.fy(f)-78,k,k,0,()=>{el(0,0,34,34,'#ffd23f',4.5);text('!',0,2,48,'#fff','center',8)});finger(f.x+16,this.fy(f)+6)}
    if(this.st==='jubel'&&this.jt<1.5){const f=this.b,k=backOut(this.jt*3),x=clamp(f.x,170,W-170),y=clamp(this.fy(f)-20,190,H-190);for(let i=0;i<10;i++)at(x,y,1,1,t*.5+i*TAU/10,()=>path('M0 0 L-16 -120 L16 -120Z','rgba(255,225,90,.4)',0));if(f.ding)put(dingSpr(f.id),x,y,1.7*k);else put(fishSpr(f.id,Math.floor(t*10)%8),x,y,(f.big?2.1:1.6)*k)}
    this.p.draw();if(this.st==='kampf')this.kbild();
    // Anzeigen
    if(!this.end){Task.draw(Math.max(G.W*.37,350),14);const n=this.max-this.n;at(W-92,52,1,1,0,()=>{rr(-70,-34,140,68,20,'rgba(16,36,70,.66)',3.5,'#fff');put(spr('aeim'+s.angel.eimer,110,110,()=>AICON.eimer(s.angel.eimer)),-32,2,.6);text('×'+n,28,2,32,'#fff')});
      if(this.st==='wahl')btn('stop',W-66,H-56,100,84,{icon:'ok',col:'blue',is:1.1,fn:()=>this.fertig()});
      const E=Object.entries(this.got);E.forEach(([k,v],i)=>{const x=W-60-i*70;put(ingSpr(k),x,122,.72);text(v,x+22,140,22,'#fff','center',5)})}
    for(const f of this.fly){if(f.t<0)continue;const q=ease(f.t);put(f.s,lerp(f.x,W-110,q),lerp(f.y,52,q)-sin(q*Math.PI)*70,1.1-.4*q)}
    if(this.end)this.result()},
  kbild(){const g=this.balken(),t=G.t,{x,y,h,w}=g,f=this.b,zh=this.size*h;c.fillStyle='rgba(8,20,50,.28)';c.fillRect(0,0,G.W,G.H);
    rr(x-w/2-16,y-20,w+76,h+40,30,'#c98644',4.5);rr(x-w/2-8,y-12,w+60,h+24,24,'#fff4dc',3,WOODD);rr(x-w/2,y,w,h,20,'#2f8fc4',4);c.save();c.beginPath();c.roundRect(x-w/2+2,y+2,w-4,h-4,18);c.clip();for(let i=0;i<7;i++){const q=(t*.25+i/7)%1;el(x-w/2+14+(i*29)%(w-24),y+h-q*h,4,4,'rgba(255,255,255,.35)',0)}
    const zy=y+this.zone*h-zh/2;rr(x-w/2+3,zy,w-6,zh,16,this.in?'#6fe07c':'#a7dd8a',4);rr(x-w/2+12,zy+8,w-24,9,4,'rgba(255,255,255,.55)',0);path(`M${x-12} ${zy+26} L${x} ${zy+16} L${x+12} ${zy+26} M${x-12} ${zy+zh-22} L${x} ${zy+zh-12} L${x+12} ${zy+zh-22}`,null,4.5,'#fff');c.restore();
    put(fishSpr(f.id,Math.floor(t*12)%8),x,y+this.pos*h,f.big?1.1:.88,this.in?sin(t*10)*.12:sin(t*20)*.2);
    // Fortschritt
    const px=x+w/2+10;rr(px,y,28,h,14,'#d9e2ee',3.5);const ph=Math.max(24,(h-6)*clamp(this.pr,0,1));rr(px+4,y+h-3-ph,20,ph,10,this.pr<.25?'#ff8a5c':this.pr<.6?'#ffc928':'#5fd66f',0);star(px+14,y-6,17,'#ffc928',3.5);
    if(this.zy==null)finger(x+22,y+this.pos*h+20)},
  result(){const q=G.t-this.resT,k=backOut(q*2.2);veil(.5);box(()=>{at(512,320,k,k,0,()=>{panel(-340,-250,680,500);at(0,-176,1.15,1.15,0,()=>AICON.eimer(G.save.angel.eimer));const L=Object.entries(this.got);L.slice(0,8).forEach(([id,n],i)=>{const m=Math.min(4,L.length-(i>3?4:0)),X=((i%4)-(m-1)/2)*144,Y=-54+Math.floor(i/4)*104,b=backOut((q-.35-i*.14)*4);if(b>0)at(X,Y,b,b,0,()=>{put(ingSpr(id),-18,0,1.12);text('×'+n,36,6,32,'#24365c')})});
      const Z=[['coin',this.coins],['shell',this.shells],['holz',this.holz],['metall',this.metall]].filter(z=>z[1]);if(!L.length&&!Z.length)text('0',0,0,60,'#24365c');Z.forEach(([i,v],j)=>{const x=(j-(Z.length-1)/2)*140;put(iconSpr(i),x-28,168,.95);text('+'+v,x+28,169,30,'#24365c')})});
    if(q>.8)btn('ok',512,606,170,92,{icon:'ok',col:'green',pulse:1,is:1.25,fn:()=>go(Hub)})})}
};
// ---------- Willis Angelladen ----------
const AShop={
  pausedByDialog:true,
  enter(){Snd.setTheme('hub');this.p=new Parts();this.sel=null;Dialog.clear();Dialog.tip('w_hi')},leave(){Dialog.clear();Save.now()},upd(dt){this.p.upd(dt)},
  items(){const a=G.save.angel;return Object.keys(ANG).map(id=>({id,lv:a[id],p:ANG[id][a[id]]}))},
  draw(){const t=G.t,W=G.W,H=G.H,s=G.save;c.fillStyle='#4f9fce';c.fillRect(0,0,W,H);for(let i=0;i<H/46;i++){rr(-10,i*46,W+20,46,0,i%2?'#69b4dd':'#74bfe6',2.5,'#4f9fce')}rr(-20,G.oy+590,W+40,H,0,'#c98644',4);for(let i=0;i<W/90;i++)line([[i*90,G.oy+592],[i*90-30,H]],2.5,'#a86f3c');
    box(()=>{at(150,622,1.75,1.75,0,()=>NPC.wi(t,{talk:Snd.sayId&&LINES[Snd.sayId][0]==='wi'?Snd.level():0}));path('M300 96 C500 160 780 160 1000 96',null,4,'#fff');for(let i=0;i<6;i++){const q=(i+.5)/6,x=300+700*q;at(x,96+47*4*q*(1-q)+20,.62,.62,Math.PI/2+sin(t*2+i)*.1,()=>put(fishSpr(['tomate','mais','nudel','gurke','kaese','banane'][i],0),0,0,1))}
      this.items().forEach((q,i)=>{const X=430+i*216,Y=350,full=!q.p,can=q.p&&s.coins>=q.p;rr(X-94,Y-134,188,290,26,'#fffaf0',4.5);at(X,Y-46,1.35,1.35,0,()=>AICON[q.id](Math.min(3,q.lv+(full?0:1))));for(let k=0;k<3;k++)el(X-24+k*24,Y+44,8,8,k<q.lv?'#5fd66f':'#e3d6b8',2.5);
        if(full)at(X,Y+104,1.2,1.2,0,()=>{el(0,0,22,22,'#4fc963',4);ICON.ok()});else{rr(X-72,Y+76,144,54,27,can?'#5fd66f':'#c3ccdc',4);put(iconSpr('coin'),X-38,Y+103,.95);text(q.p,X+22,Y+104,32,'#fff','center',6)}
        if(can&&!this.sel)arrow(X,Y-146,0,.75);reg('ai_'+q.id,X-94,Y-134,188,290,()=>{this.sel=q.id;Dialog.clear();Snd.say(full?'w_full':'w_'+q.id)},2)})});
    const w1=58+String(s.coins).length*17;pill(W-w1-20,36,'coin',s.coins);btn('back',62,H-50,96,80,{icon:'x',col:'red',is:.95,fn:()=>go(Hub)});this.p.draw();if(this.sel)this.detail()},
  detail(){const s=G.save,q=this.items().find(q=>q.id===this.sel),can=q.p&&s.coins>=q.p;veil(.55);box(()=>{panel(222,130,580,410);if(!q.p){rr(412,180,200,200,24,'#fff0b0',4);at(512,290,1.6,1.6,0,()=>AICON[q.id](q.lv))}else{rr(282,186,180,180,24,'#fff',4);at(372,284,1.35,1.35,0,()=>AICON[q.id](q.lv));at(512,276,1.3,1.3,0,ICON.right);rr(562,186,180,180,24,'#fff0b0',4);at(652,284,1.45,1.45,0,()=>AICON[q.id](q.lv+1));
      btn('buy',512,452,230,96,{col:can?'green':'gray',pulse:can,draw:()=>{put(iconSpr('coin'),-52,0,1.1);text(q.p,26,2,40,'#fff','center',7)},fn:()=>{if(!can){Snd.sfx('no');Snd.say('w_poor');return}s.coins-=q.p;s.angel[q.id]++;this.sel=null;Snd.sfx('buy');Snd.say('w_yes');this.p.burst(G.W/2,G.H*.4,40,'star',CONF,420,{life:1.2});Save.now()}})}
      btn('sx',800,134,70,66,{icon:'x',col:'red',is:.8,fn:()=>{this.sel=null}})})}
};
// ---------- Tauchen oder angeln? ----------
const Wahl={draw(){veil(.55);const s=G.save,muss=Task.list().some((t,i)=>(t.k==='pearl'||t.k==='chest')&&!Task.done(t,i));box(()=>{panel(112,130,800,460);
    btn('w_t',322,360,320,350,{col:'blue',r:46,pulse:muss,draw:()=>{at(0,-10,1.5,1.5,.15,()=>flitzSwim(G.t,{gun:s.up.gun,air:Math.min(6,s.up.air),fin:s.up.fin,hat:s.hat}));for(let i=0;i<5;i++)put(bubSpr(),-110+i*52,90-((G.t*40+i*50)%170),.6)},fn:()=>{Hub.wahl=false;Dialog.clear();if(maxZone()>1){Hub.map=true;Dialog.tip('t_map')}else Hub.dive(1)}});
    btn('w_a',702,360,320,350,{col:'org',r:46,draw:()=>{at(-20,10,1.9,1.9,0,()=>rute(s.angel.rute));put(fishSpr('erdbeere',Math.floor(G.t*8)%8),72,92,1);put(fishSpr('mais',Math.floor(G.t*8+3)%8),-86,-96,.9)},fn:()=>{Hub.wahl=false;Dialog.clear();Snd.sfx('good');go(Angeln)}});
    btn('mx',900,142,66,62,{icon:'x',col:'red',is:.75,fn:()=>{Hub.wahl=false}})})}};
