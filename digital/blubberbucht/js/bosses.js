// Sieben Perlen-Abenteuer, eins pro Zone
'use strict';
const near=(D,x,y,r)=>hyp(D.x-x,D.y-y)<r;
const talkTo=(D,ids,cb)=>{D.steer=false;D.chase=null;D.vx*=.2;D.vy*=.2;Dialog.clear();Dialog.say(ids,cb)};
const winPearl=(B,D,ids)=>{if(D.end||B.got)return;B.got=true;B.active=false;B.won=true;talkTo(D,ids,()=>{D.pearl();Dialog.tip('pearl')})};
const BOSS=[null,
{ // 1 Klappi: hineinschwimmen, wenn sie gähnt
  start(D){this.x=D.bx;this.y=D.by-50;this.t=0;this.open=0;this.st='zu';D.floor=(f=>x=>lerp(D.by,f(x),ease((Math.abs(x-D.bx)-150)/300)))(D.floor)},
  upd(D,dt){this.t+=dt;if(!this.active&&!this.won&&near(D,this.x,this.y,640)){this.active=true;talkTo(D,['b1a','b1b'])}
    if(this.won){this.open=lerp(this.open,.5,dt*3);return}
    if(this.st==='zu'){this.open=Math.max(0,this.open-dt*3);if(this.t>2.6){this.st='auf';this.t=0;Snd.sfx('yawn')}}
    else{this.open=Math.min(1,this.open+dt*2.2);if(this.t>3.2){this.st='zu';this.t=0}}
    const d=hyp(D.x-this.x,D.y-this.y+10);
    if(this.active&&this.open>.55&&d<105)winPearl(this,D,['b1c']);
    else if(this.open<.5&&d<112){const a=Math.atan2(D.y-this.y+10,D.x-this.x);D.vx=cos(a)*260;D.vy=sin(a)*260-60;Snd.sfx('hit')}
    if(this.st==='zu'&&Math.random()<dt*2)D.p.add({x:this.x+30,y:this.y-70,vx:20,vy:-50,k:'txt',s:'z',r:rnd(20,34),col:'#fff',life:1.6})},
  draw(){at(this.x,this.y,1.25,1.25,0,()=>{klappi(G.t,this.open,1);if(!this.won&&this.open>.3)at(0,6,.95,.95,0,()=>ICON.pearl(1))});if(this.active&&this.open>.55&&!this.won)arrow(this.x,this.y-150)}
},
{ // 2 Puffi: Schluckauf wegkitzeln
  start(D){this.x=D.bx-120;this.y=D.by-330;this.hx=this.x;this.hy=this.y;this.hp=9;this.big=1.5;this.t=0;this.alive=true;this.r=30;this.vx=0;this.vy=0;this.rings=[]},
  targets(){return this.active&&this.hp>0?[this]:[]},
  shot(b){if(!this.active||this.hp<=0||hyp(b.x-this.x,b.y-this.y)>34*this.big+18)return false;this.hp--;this.sq=.35;Snd.sfx(this.hp%3?'hit':'laugh');this.big=.95+this.hp*.065;if(this.hp%3===0){this.hx=D_(this).bx-120+rnd(-420,220);this.hy=D_(this).by-rnd(200,520)}
    if(this.hp<=0){this.alive=false;winPearl(this,Dive,['b2c'])}return true},
  upd(D,dt){this.t+=dt;this.sq=Math.max(0,(this.sq||0)-dt);if(!this.active&&!this.won&&near(D,this.x,this.y,560)){this.active=true;talkTo(D,['b2a','b2b'])}
    const ox=this.x,oy=this.y;this.x=lerp(this.x,this.hx+sin(this.t*.9)*120,dt*2);this.y=lerp(this.y,this.hy+sin(this.t*1.6)*60,dt*2);this.vx=(this.x-ox)/dt;this.vy=(this.y-oy)/dt;
    if(this.active&&!this.won&&this.t>2.8){this.t=0;this.sq=.5;Snd.sfx('pop');this.rings.push({x:this.x,y:this.y,r:40});D.p.add({x:this.x,y:this.y-90,vy:-60,k:'txt',s:'Hicks!',r:34,col:'#fff',life:1})}
    for(const q of this.rings){q.r+=dt*300;const d=hyp(D.x-q.x,D.y-q.y);if(Math.abs(d-q.r)<26&&!q.h){q.h=1;D.vx+=(D.x-q.x)/d*330;D.vy+=(D.y-q.y)/d*330}}this.rings=this.rings.filter(q=>q.r<380)},
  draw(D){for(const q of this.rings){c.globalAlpha=1-q.r/380;arc(q.x,q.y,q.r,0,TAU,9,'#d5f4ff');c.globalAlpha=1}const k=1+.18*sin((this.sq||0)*30);at(this.x,this.y,(D.x<this.x?-1:1)*k,2-k,0,()=>puffi(G.t,this.big,{talk:this.sq>0?.8:0}));if(this.active)hpBar(this.x,this.y-34*this.big-34,this.hp,9)}
},
{ // 3 Schiffsglocken: Reihenfolge nachspielen
  start(D){this.b=[[-330,-330,'#ff6b6b',1],[-190,-400,'#ffd23f',1.26],[-50,-400,'#5fd66f',1.5],[90,-330,'#4bb8ff',2]].map(([x,y,f,p])=>({x:D.bx+x,y:D.by+y,f,p,s:0}));this.lv=3;this.seq=[];this.mode='wait';this.t=0;this.o=0},
  next(){this.seq=[];for(let i=0;i<this.lv;i++){let k;do k=irnd(0,3);while(k===this.seq[i-1]&&k===this.seq[i-2]);this.seq.push(k)}this.play()},
  play(){this.mode='show';this.i=0;this.t=-.7;this.k=0},
  ring(i){const b=this.b[i];b.s=1;Snd.sfx('bell',b.p);Dive.p.burst(b.x,b.y+30,6,'star',b.f,140)},
  tap(x,y){if(this.mode!=='in')return this.active&&this.b.some(b=>hyp(b.x-x,b.y-y)<62);const i=this.b.findIndex(b=>hyp(b.x-x,b.y+10-y)<72);if(i<0)return false;this.ring(i);
    if(i===this.seq[this.k]){this.k++;if(this.k>=this.seq.length){this.mode='pause';this.lv++;if(this.lv>5){this.mode='open';later(.7,()=>{this.o=1;Snd.sfx('win');winPearl(this,Dive,['b3d'])})}else{Dialog.tip('b3b');this.t=0;this.w=2.6;this.nx=1}}}
    else{this.mode='pause';Snd.sfx('no');Dialog.tip('b3c');this.t=0;this.w=2.8;this.nx=0}return true},
  upd(D,dt){for(const b of this.b)b.s=Math.max(0,b.s-dt*1.4);if(!this.active&&!this.won&&near(D,D.bx-120,D.by-260,620)){this.active=true;talkTo(D,['b3a'],()=>this.next())}
    if(this.mode==='show'){this.t+=dt;if(this.t>.72){this.t=0;if(this.i<this.seq.length)this.ring(this.seq[this.i++]);else this.mode='in'}}
    if(this.mode==='pause'){this.t+=dt;if(this.t>this.w){if(this.nx)this.next();else this.play()}}},
  draw(D){line([[D.bx-420,D.by-452],[D.bx+180,D.by-452]],16,INK);line([[D.bx-420,D.by-452],[D.bx+180,D.by-452]],9,'#a86f45');
    this.b.forEach((b,i)=>{line([[b.x,D.by-450],[b.x,b.y-40]],4,'#5f3d24');at(b.x,b.y-42,1+.15*b.s,1+.15*b.s,sin(b.s*14)*.35*b.s,()=>{if(b.s>0){c.fillStyle=rg(0,42,110,'rgba(255,255,200,.8)','rgba(255,255,200,0)');c.fillRect(-110,-70,220,220)}el(0,82,10,10,'#ffc928');path('M-14 6 C-14 -10 14 -10 14 6 C34 18 36 50 46 74 L-46 74 C-36 50 -34 18 -14 6Z',b.f,5);path('M-46 74 L46 74',null,9);path('M-18 26 C-22 40 -24 50 -26 60',null,5,'rgba(255,255,255,.6)')});if(this.mode==='in'&&this.active)text('?',b.x,b.y+0,34,'#fff','center',7)});
    at(D.bx+40,D.by-6,1.9,1.9,0,()=>{if(this.o){at(0,-20,1,1,0,()=>path('M-30 -8 C-30 -40 30 -40 30 -8 L26 2 L-26 2Z','#d18a42'));el(0,-14,22,8,'#ffd23f',3)}else path('M-28 -16 C-28 -42 28 -42 28 -16Z','#d18a42');rr(-29,-18,58,30,5,'#b9753a');rr(-7,-22,14,15,3,'#ffc928',3)})},
  hud(D){if(this.active&&!this.won){for(let i=0;i<3;i++)star(G.W/2-44+i*44,110,17,i<this.lv-3?'#ffc928':'rgba(255,255,255,.35)',3)}}
},
{ // 4 Fünf Robbenbabys suchen
  own:true,useAir:true,
  start(D){this.x=D.bx;this.y=D.by-60;const s=G.save;this.m=s.prog.bb||0;this.del=s.prog.bd||0;this.b=[];const r=seeded(44);for(let i=0;i<5;i++){let x,y,n=0;do{x=1050+i*(D.Z.w-2300)/4+(r()-.5)*260;y=500+r()*(D.floor(x)-640)}while(!D.open(x,y,60)&&++n<60);this.b.push({x,y,i,f:!!(this.m>>i&1),d:!!(this.del>>i&1),p:r()*9})}this.tr=[]},
  upd(D,dt){this.tr.unshift({x:D.x,y:D.y});if(this.tr.length>140)this.tr.pop();
    if(!this.active&&!this.won&&near(D,this.x,this.y,430)){this.active=true;if(!G.save.seen.b4a){G.save.seen.b4a=1;talkTo(D,['b4a'])}}else if(this.active&&!this.won&&!near(D,this.x,this.y,700))this.active=false;
    let k=1;for(const b of this.b){if(b.d){b.x=lerp(b.x,this.x-150+b.i*62-(b.i===2?0:0),dt*2);b.y=lerp(b.y,this.y+(b.i%2?-110:-150),dt*2);continue}
      if(b.f){const q=this.tr[Math.min(this.tr.length-1,k*20)];k++;if(q){b.vx=q.x-b.x;b.x=lerp(b.x,q.x,dt*5);b.y=lerp(b.y,q.y+10,dt*5)}
        if(near(D,this.x,this.y,300)){b.d=true;G.save.prog.bd=(G.save.prog.bd||0)|1<<b.i;Snd.sfx('good');D.p.burst(b.x,b.y,8,'heart','#ff6f91',130)}}
      else{b.p+=dt;if(near(D,b.x,b.y,90)){b.f=true;G.save.prog.bb=(G.save.prog.bb||0)|1<<b.i;Snd.sfx('laugh',1.4);D.p.burst(b.x,b.y,8,'heart','#ff6f91',130);Dialog.tip('b4b',{once:true});Save.now()}}}
    if(!this.won&&!D.end&&near(D,this.x,this.y,430)&&this.b.every(b=>b.d)){this.dw=(this.dw||0)+dt;if(this.dw>.9)winPearl(this,D,['b4c'])}},
  holes(){},
  draw(D){at(this.x,this.y,-2.1,2.1,0,()=>robbe(G.t,{s:3}));for(const b of this.b){const f=(b.vx||0)<0?-1:1;if(!b.f)put(bubSpr(),b.x,b.y+sin(b.p*2)*8,2.5);at(b.x,b.y+sin(G.t*2+b.p)*8,f*.95,.95,0,()=>robbe(G.t+b.i,{s:b.i}))}},
  hud(D){const n=this.b.filter(b=>b.f).length;for(let i=0;i<5;i++)at(G.W/2-130+i*62,118,.62,.62,0,()=>{c.globalAlpha=i<n?1:.35;robbe(G.t,{s:i});c.globalAlpha=1});
    const t=this.b.filter(b=>!b.f).sort((p,q)=>hyp(p.x-D.x,p.y-D.y)-hyp(q.x-D.x,q.y-D.y))[0]||{x:this.x,y:this.y,m:1};const sx=t.x-D.camX,sy=t.y-D.camY;
    if(!this.won&&(sx<0||sy<0||sx>G.W||sy>G.H)){const a=Math.atan2(sy-G.H/2,sx-G.W/2),X=clamp(sx,64,G.W-64),Y=clamp(sy,180,G.H-160);at(X,Y,1,1,0,()=>{el(0,0,38,38,'rgba(16,36,70,.7)',4,0,'#fff');at(0,2,t.m?.62:.52,t.m?.62:.52,0,()=>robbe(G.t));at(cos(a)*54,sin(a)*54,1,1,a,()=>path('M-8 -13 L10 0 L-8 13Z','#ffd23f',4))})}}
},
{ // 5 Wettschwimmen mit Hopp
  start(D){this.x=D.bx-60;this.y=D.by-380;this.sx=this.x;this.sy=this.y;this.try=G.save.prog.race||0;this.ri=[];let px=this.x-260,py=this.y;const r=seeded(21);for(let i=0;i<10;i++){let n=0,x,y;do{x=px-300-r()*70;y=clamp(py+(r()-.5)*460,330,D.floor(x)-190)}while(!D.open(x,y,95)&&++n<80);this.ri.push({x,y});px=x;py=y}this.k=0;this.h=0;this.st='wait'},
  upd(D,dt){if(this.st==='wait'&&!this.won&&near(D,this.x,this.y,420)){this.active=true;talkTo(D,['b5a'],()=>this.go(D))}
    if(this.st==='count'){this.t-=dt;D.vx=D.vy=0;D.x=lerp(D.x,this.sx,dt*4);D.y=lerp(D.y,this.sy+165,dt*4);D.face=-1;const n=Math.ceil(this.t);if(n!==this.n){this.n=n;Snd.sfx(n>0?'tick':'fan')}if(this.t<=0)this.st='race'}
    if(this.st==='race'){const v=SPEED[G.save.up.fin-1]*(.86-.07*this.try)*1;const T=this.ri[this.h];if(T){const dx=T.x-this.x,dy=T.y-40-this.y,d=hyp(dx,dy);this.x+=dx/d*v*dt;this.y+=dy/d*v*dt;if(d<26)this.h++;if(this.h>=10){this.try++;G.save.prog.race=this.try;this.st='lost';talkTo(D,['b5b'],()=>{D.x=this.sx;D.y=this.sy+165;D.vx=D.vy=0;Snd.sfx('splash');D.cam(1);this.go(D)})}}
      const R=this.ri[this.k];if(R&&near(D,R.x,R.y,84)){this.k++;Snd.sfx('ding',1+this.k*.06);D.p.burst(R.x,R.y,14,'star','#ffe14d',240);if(this.k>=10&&this.st==='race'){this.st='won';winPearl(this,D,['b5c'])}}}},
  go(D){this.st='count';this.t=3;this.n=4;this.k=0;this.h=0;this.x=this.sx;this.y=this.sy},
  draw(D){this.ri.forEach((q,i)=>{if(this.st==='won'||this.st==='wait')return;const on=i===this.k,dn=i<this.k,al=dn?.25:on?1:.6;c.globalAlpha=al;const k=on?1+.06*sin(G.t*8):1;at(q.x,q.y,k*.72,k,0,()=>{arc(0,0,82,0,TAU,20);arc(0,0,82,0,TAU,12,on?'#ffe14d':'#ff9d6b');if(on)arc(0,0,82,-1.2,-.4,5,'#fff')});c.globalAlpha=1});
    if(this.st==='race'){const R=this.ri[this.k];if(R&&(R.x<D.camX+40))0}
    at(this.x,this.y,-1.35,1.35,this.st==='race'?-.25:0,()=>hopp(G.t*(this.st==='race'?2:1),{}))},
  hud(D){if(this.st==='count')text(Math.ceil(this.t),G.W/2,G.H*.24,150,'#ffe14d','center',16);if(this.st==='race'){rr(G.W/2-190,104,380,18,9,'rgba(16,36,70,.6)',3,'#fff');at(G.W/2-180+360*this.k/10,113,.42,.42,0,()=>otterHead(G.t,{mask:1}));at(G.W/2-180+360*this.h/10,90,.42,.42,0,()=>hopp(G.t));
    const R=this.ri[this.k];if(R&&R.x-D.camX<30)at(66,clamp(R.y-D.camY,150,G.H-170),1,1,0,()=>arrow(0,0,Math.PI/2))}}
},
{ // 6 Leuchtblumen für Lampi
  start(D){this.x=D.bx-40;this.y=D.by-190;this.light=0;this.f=[[-980,-150],[-760,-470],[-500,-120],[-300,-520],[150,-330]].map(([x,y],i)=>({x:D.bx+x,y:Math.min(D.by+y,D.floor(D.bx+x)-70),i,l:0,alive:true,r:14,vx:0,vy:0}))},
  targets(){return this.active?this.f.filter(q=>q.l<=0):[]},
  shot(b){if(!this.active||this.won)return false;const q=this.f.find(q=>q.l<=0&&hyp(b.x-q.x,b.y-q.y)<58);if(!q)return false;q.l=34;Snd.sfx('bell',1+q.i*.2);Dive.p.burst(q.x,q.y,16,'star',['#ffe14d','#ff8fe0','#7ad7ff'],230);const n=this.f.filter(q=>q.l>0).length;if(n===1)Dialog.tip('b6b',{once:true});if(n>=5){this.all=true;later(.9,()=>winPearl(this,Dive,['b6c']))}return true},
  upd(D,dt){if(!this.active&&!this.won&&!this.all&&near(D,this.x,this.y,900)){this.active=true;talkTo(D,['b6a'])}const n=this.f.filter(q=>q.l>0).length;this.light=lerp(this.light,this.won||this.all?1:n*.13,dt*2);if(!this.all)for(const q of this.f)if(q.l>0){q.l-=dt;if(q.l<=0)Snd.sfx('no')}},
  holes(h,D){for(const q of this.f)h(q.x-D.camX,q.y-D.camY,q.l>0?210:95,q.l>0?1:.8);h(this.x-D.camX,this.y-D.camY,this.won?300:150,.9)},
  drawBack(D){for(const q of this.f){const y0=D.floor(q.x)+8;c.beginPath();c.moveTo(q.x,y0);c.quadraticCurveTo(q.x+30,(y0+q.y)/2,q.x,q.y+16);ink(12);c.stroke();ink(6,'#3f9f8f');c.stroke()}},
  draw(D){for(const q of this.f){const on=q.l>0,bl=on&&q.l<7&&Math.floor(G.t*5)%2&&!this.all;if(on){c.fillStyle=rg(q.x,q.y,130,'rgba(255,240,150,.75)','rgba(255,240,150,0)');c.fillRect(q.x-130,q.y-130,260,260)}at(q.x,q.y,1,1,sin(G.t+q.i)*.1,()=>{const k=on?1:.62;for(let i=0;i<7;i++)at(0,0,k,k,i*TAU/7,()=>el(0,-30,13,21,on&&!bl?['#ff8fe0','#ffd23f','#7ad7ff'][q.i%3]:'#6a74ac',3.5));el(0,0,17,17,on&&!bl?'#fff6b0':'#8a93c4');if(on){eye(-5,-1,4);eye(6,-1,4)}})}
    at(this.x,this.y+sin(G.t*1.4)*12,-1.35,1.35,0,()=>lampi(G.t,this.won||this.all,{sad:!(this.won||this.all)}))},
  hud(){if(this.active)for(let i=0;i<5;i++){const n=this.f.filter(q=>q.l>0).length;star(G.W/2-88+i*44,112,17,i<n?'#ffc928':'rgba(255,255,255,.35)',3)}}
},
{ // 7 Kraki: fangen, Krüge, noch einmal fangen
  start(D){this.x=D.bx-60;this.y=D.by-300;this.hx=this.x;this.hy=this.y;this.ph=0;this.hp=6;this.t=0;this.alive=true;this.r=34;this.vx=0;this.vy=0;this.b=[];this.po=[-420,-160,100].map(x=>({x:D.bx+x,y:D.by-10}));this.pi=0;this.up=0},
  get vis(){return this.ph!==1||this.up>.6},
  targets(){return this.active&&!this.won&&this.vis?[this]:[]},
  shot(b){if(!this.active||this.won||!this.vis||hyp(b.x-this.x,b.y-this.y)>72)return false;this.hp--;this.sq=.4;Snd.sfx('laugh',rnd(1,1.2));if(this.ph!==1&&this.hp%2===0)this.mv(Dive);if(this.ph===1){this.up=0;this.pt=0;this.pi=(this.pi+irnd(1,2))%3}
    if(this.hp<=0){this.ph++;this.b=[];if(this.ph>=3){this.won=true;this.alive=false;winPearl(this,Dive,['b7b','b7c','b7d','b7e'])}else{this.hp=this.ph===1?5:8;this.max=this.hp;Dialog.tip('b7b');Dive.p.burst(this.x,this.y,20,'bub','#fff',300);this.pt=0}}return true},
  mv(D){this.hx=D.bx-rnd(-160,620);this.hy=D.by-rnd(190,620);Snd.sfx('splash',1.5)},
  upd(D,dt){this.t+=dt;this.sq=Math.max(0,(this.sq||0)-dt);if(!this.active&&!this.won&&near(D,this.x,this.y,700)){this.active=true;this.max=6;talkTo(D,['b7a'])}if(this.won){this.y+=sin(G.t*2)*.3;return}
    const ox=this.x,oy=this.y;
    if(this.ph===1){this.pt=(this.pt||0)+dt;const q=this.po[this.pi];if(this.pt>2.7){this.pt=0;this.pi=(this.pi+irnd(1,2))%3}this.up=clamp(this.pt<2.2?this.pt*3-.6:(2.7-this.pt)*2,0,1);this.x=this.po[this.pi].x;this.y=q.y-60-this.up*90}
    else{const k=this.ph===2?2.6:1.9;this.x=lerp(this.x,this.hx+sin(this.t*1.1)*90,dt*k);this.y=lerp(this.y,this.hy+sin(this.t*1.9)*50,dt*k);if(this.active&&this.t>(this.ph===2?4:6)){this.t=0;this.mv(D)}}
    this.vx=this.ph===1?0:(this.x-ox)/dt;this.vy=this.ph===1?0:(this.y-oy)/dt;
    this.s=(this.s||1.5)-dt;if(this.active&&this.s<0&&this.vis){this.s=this.ph===2?1.5:2.2;const a=Math.atan2(D.y-this.y,D.x-this.x);const n=this.ph===2?3:1;for(let i=0;i<n;i++)this.b.push({x:this.x,y:this.y,vx:cos(a+(i-(n-1)/2)*.4)*210,vy:sin(a+(i-(n-1)/2)*.4)*210,l:4});Snd.sfx('ink')}
    for(const q of this.b){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(near(D,q.x,q.y,50)){q.l=0;Snd.sfx('ink');D.ink.push({x:rnd(.25,.75),y:rnd(.25,.7),s:rnd(1.3,2),r:rnd(6),t:2.2})}}this.b=this.b.filter(q=>q.l>0)},
  drawBack(){},
  draw(D){const jar=(q,f)=>at(q.x,q.y,1.25,1.25,0,()=>f?path('M-40 -72 C-62 -40 -50 0 -30 6 L30 6 C50 0 62 -40 40 -72Z','#d9702e'):el(0,-72,40,12,'#7a3a18'));
    const k=1+.14*sin((this.sq||0)*30);if(this.ph>=1&&!this.won||this.ph===1)this.po.forEach(q=>jar(q,0));
    if(this.ph!==1||this.up>0){at(this.x,this.y+66,1.15*k,1.15*(2-k),0,()=>NPC.k(G.t,{talk:this.sq>0?.9:0}));if(!this.won)at(this.x+62,this.y+30,.75,.75,0,()=>ICON.pearl(1))}
    if(this.ph>=1&&!this.won||this.ph===1)this.po.forEach(q=>{jar(q,1);at(q.x,q.y,1.25,1.25,0,()=>path('M-46 -44 C-20 -34 20 -34 46 -44',null,6,'#ffd23f'))});
    for(const q of this.b){el(q.x,q.y,19,17,'#4b2a7a',4);el(q.x-6,q.y-6,5,3,'#8a5ad0',0)}
    if(this.active&&!this.won&&this.vis)hpBar(this.x,this.y-110,this.hp,this.max||6)},
  hud(){if(this.active)for(let i=0;i<3;i++)star(G.W/2-44+i*44,112,17,i<this.ph?'#ffc928':'rgba(255,255,255,.35)',3)}
}];
const D_=()=>Dive;
function hpBar(x,y,n,m){for(let i=0;i<m;i++)put(iconSpr('bub'),x-(m-1)*11+i*22,y,i<m-n?.46:.3,0,1,i<m-n?1:.4)}
