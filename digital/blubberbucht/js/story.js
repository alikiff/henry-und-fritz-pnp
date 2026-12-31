// Startbild, Vorgeschichte, großes Finale, Elternbereich
'use strict';
function seaBack(night){const W=G.W,H=G.H,t=G.t;c.fillStyle=lg(0,0,0,H,night?'#141c4d':'#6fd3f7',night?'#2a3a86':'#2a8fcf',night?'#101a4a':'#165a98');c.fillRect(0,0,W,H);c.save();c.globalAlpha=night?.06:.2;for(let i=0;i<6;i++){const x=i*W/5-60+sin(t*.4+i)*40;c.fillStyle=lg(0,0,0,H*.9,'#fff','rgba(255,255,255,0)');c.beginPath();c.moveTo(x,-10);c.lineTo(x+90,-10);c.lineTo(x-60,H);c.lineTo(x-240,H);c.fill()}c.restore()}
const Title={
  enter(){Snd.setTheme('hub');this.t=0;this.par=false;this.del=null;this.f=[];const K=['tomate','nudel','kaese','milch','karotte','honig','ei','zitrone'];for(let i=0;i<9;i++)this.f.push({k:K[i%8],x:rnd(1400),y:rnd(120,520),v:rnd(28,70)*(i%2?1:-1),p:rnd(9)})},
  upd(dt){this.t+=dt;for(const f of this.f){f.p+=dt*6;f.x+=f.v*dt;if(f.x>G.W+120)f.x=-100;if(f.x<-120)f.x=G.W+100}},
  draw(){const t=G.t,W=G.W,H=G.H;seaBack();for(const f of this.f)put(fishSpr(f.k,Math.floor(f.p)%8),f.x,f.y+sin(t+f.p*.1)*14,1.05,0,f.v<0?-1:1,.95);
    for(let i=0;i<14;i++){const y=H-((t*(30+i*6)+i*97)%(H+80));put(bubSpr(),(i*137+sin(t+i)*20)%W,y,.4+(i%4)*.25)}
    c.beginPath();c.moveTo(-10,H+10);for(let x=-10;x<=W+40;x+=40)c.lineTo(x,H-64-sin(x*.006)*26);c.lineTo(W+40,H+10);c.closePath();c.fillStyle='#f0d68c';c.fill();ink(5);c.stroke();
    [[.05,0,1],[.12,1,.8],[.9,0,1.1],[.97,3,1]].forEach(([x,k,s])=>at(W*x,H-66,s,s,sin(t+x*9)*.05,()=>DECO[k===0?'gras':'koralle'][k](t)));at(W*.8,H-64,.9,.9,0,()=>DECO.koralle[0](t));at(W*.2,H-66,.8,.8,0,()=>DECO.koralle[1](t));
    box(()=>{at(512,140+sin(t*1.3)*6,1,1,-.02,()=>{const L='Die Blubberbucht',cols=['#ffe14d','#ff9d3c','#ff7eb6','#7dffb0','#fff'];c.font='600 92px Fredoka, sans-serif';let x=-c.measureText(L).width/2;[...L].forEach((ch,i)=>{const w=c.measureText(ch).width;text(ch,x,sin(t*2+i*.5)*7,92,cols[i%5],'left',18);x+=w;c.font='600 92px Fredoka, sans-serif'})});
      at(770,206+sin(t*1.3)*6,1,1,-.06,()=>{path('M-128 -26 L128 -26 L112 0 L128 26 L-128 26 L-112 0Z','#ff5d8f',4.5);text('Extended',0,1,34,'#fff','center',7)});
      at(512+sin(t*.7)*40,300+sin(t*1.1)*14,1.45,1.45,sin(t*.7)*.06,()=>flitzSwim(t,{air:3,fin:2,gun:2}));
      if(!Save.ready||Save.cloud==='wait'&&this.t<12&&Save.slots.every(s=>!s)){for(let i=0;i<3;i++)put(bubSpr(),470+i*42,510+sin(t*4+i)*10,.8);return}
      const face_=[()=>at(0,8,.95,.95,0,()=>otterHead(t,{})),()=>at(0,74,.8,.8,0,()=>NPC.k(t,{talk:0})),()=>at(0,68,.72,.72,0,()=>guest('panda',t,{}))];
      for(let i=0;i<3;i++){const s=Save.slots[i],X=262+i*250,Y=506;btn('sl'+i,X,Y,212,170,{col:['org','pur','green'][i],r:34,pulse:i===0&&Save.slots.every(s=>!s),draw:()=>{el(-44,-10,48,48,'rgba(255,255,255,.4)',0);at(-44,-8,.95,.95,0,face_[i]);if(s){text('Tag '+s.day,46,-30,27,'#fff','center',6);put(iconSpr('pearl'),24,12,.6);text(s.pearls,58,13,28,'#fff','center',6)}else at(52,-6,1.5,1.5,0,ICON.right);if(s)at(0,58,1,1,0,()=>{rr(-84,-8,168,14,7,'rgba(0,0,0,.25)',2.5);rr(-82,-6,Math.max(12,164*Math.min(1,(s.ch-1+(s.done?1:0))/22)),10,5,'#ffe14d',0)})},fn:()=>this.start(i)})}});
    btn('par',W-52,46,64,58,{icon:'gear',col:'gray',is:.68,hold:true,fn:d=>{this.hd=d?G.t:null}});
    if(this.hd){const q=(G.t-this.hd)/2;arc(W-52,46,44,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,q),8,'#ffe14d');if(q>=1){this.hd=null;G.holdBtn=null;Parents.open()}}},
  start(i){Snd.unlock();G.slot=i;G.sess=0;Hub.x=null;Hub.cam=undefined;const s=Save.slots[i];if(s){G.save=s;go(Hub)}else{G.save=Save.fresh();go(Intro)}}
};
const Intro={
  enter(){this.i=0;this.t=0;Snd.setTheme('dive');Dialog.say(['i1','i2','i3','i4'],()=>{this.i=4;Save.now();go(Hub)})},
  upd(dt){this.t+=dt},
  draw(){const t=G.t,W=G.W,H=G.H,i=Dialog.on?Dialog.i:3,k=i<2?'day':'night',S=SKY[k==='day'?(i===1?'evening':'day'):'night'];if(i!==this.li){this.li=i;this.lt=t;if(i===2){Snd.sfx('splash');Snd.sfx('ink')}}const q=t-this.lt;
    c.fillStyle=lg(0,0,0,H*.7,...S);c.fillRect(0,0,W,H);const gy=H*.56;
    if(i===2){for(let j=0;j<60;j++){const x=(j*83+t*-500)%(W+200)+(j*83-t*500<0?W+200:0),y=(j*57+t*900)%H;line([[x,y],[x-14,y+34]],3,'rgba(200,220,255,.5)')}if(Math.sin(t*3)>.93){c.fillStyle='rgba(255,255,255,.5)';c.fillRect(0,0,W,H)}}
    c.fillStyle=i===0?'#3aa9dc':i===1?'#c8769a':'#26356f';c.fillRect(0,gy,W,H);for(let j=0;j<4;j++){c.beginPath();for(let x=-20;x<W+40;x+=20){const y=gy+16+j*46+sin(x*.012+t*(i===2?5:1.5)+j)*(i===2?16:5);x<0?c.moveTo(x,y):c.lineTo(x,y)}ink(5,'rgba(255,255,255,.35)');c.stroke()}
    at(W*.7,gy+20,.7,.7,i===2?sin(t*20)*.004:0,()=>{drawBeachHouse('turm');const on=i<2;if(on){for(const d of[-1,1]){c.fillStyle=lg(0,-446,d*620,-446,'rgba(255,244,170,.75)','rgba(255,244,170,0)');c.beginPath();c.moveTo(0,-446);c.lineTo(d*620,-560+sin(t)*30);c.lineTo(d*620,-330+sin(t)*30);c.fill()}for(let j=0;j<7;j++)at(cos(j*TAU/7)*20,-446+sin(j*TAU/7)*17,.26,.26,0,()=>ICON.pearl(1))}
      if(i===2)for(let j=0;j<7;j++){const a=clamp(q*.55-j*.16,0,1),e=ease(a);if(a<1||1)at(lerp(0,-700+j*170,e),-446+(-260*sin(e*Math.PI))+e*560,.9,.9,0,()=>ICON.pearl(1))}});
    at(W*.2,gy+66,1.25,1.25,0,()=>{path('M-420 40 C-260 -10 -20 -26 100 -6 C200 10 270 120 330 420 L-420 420Z',i>=2?'#8d86a8':'#ffe2a0',5);at(-110,-6,.9,.9,0,()=>palm(t,1));at(10,24,1.2,1.2,0,()=>flitzStand(t,{up:i===0,talk:0}))});
    if(i===3)at(W*.2+12,gy-190,1,1,0,()=>{el(0,0,64,52,'#fff',4);el(26,62,10,9,'#fff',3.5);at(0,0,1.1,1.1,0,()=>ICON.pearl(1))})}
};
const Finale={
  pausedByDialog:false,
  enter(){this.t=0;this.on=0;this.fw=new Parts();Snd.setTheme('night');const s=G.save;s.done=true;s.phase='day';s.day++;s.ch=Math.max(s.ch,LASTDAY);Save.now();Dialog.say(['e1'],()=>{this.on=G.t;Snd.sfx('fan');burstScreen();later(4.2,()=>{Snd.setTheme('fest');Dialog.say(['e2','e3','e4','e5'],()=>{this.end=true})})})},
  upd(dt){this.t+=dt;this.fw.upd(dt);if(this.on&&Math.random()<dt*2.2){const x=rnd(G.W*.08,G.W*.92),y=rnd(50,G.H*.34);this.fw.burst(x,y,26,'star',pick(CONF),260,{g:90,life:1.5});Snd.sfx('pop',.6)}},
  draw(){const t=G.t,W=G.W,H=G.H,q=this.on?clamp((t-this.on)/2,0,1):0;c.fillStyle=lg(0,0,0,H*.7,'#141c4d',q>.5?'#6b56b0':'#3c4a94');c.fillRect(0,0,W,H);const r=seeded(7);for(let i=0;i<90;i++){c.globalAlpha=.4+.6*Math.abs(sin(t+i));c.fillStyle='#fff';c.fillRect(r()*W,r()*H*.55,3,3)}c.globalAlpha=1;const gy=H*.62;
    c.fillStyle='#2b3d85';c.fillRect(0,gy-60,W,H);if(q>0){c.fillStyle=`rgba(255,236,150,${.25*q})`;c.fillRect(0,gy-60,W,60)}
    if(q>.4)at(W*.86,gy-18+sin(t*1.2)*8+(1-ease((q-.4)*1.7))*160,1.15,1.15,0,()=>NPC.w(t,{talk:Dialog.on&&LINES[Dialog.q[Dialog.i]][0]==='w'?Snd.level():0}));
    c.beginPath();c.moveTo(-10,H+10);c.lineTo(-10,gy);c.bezierCurveTo(W*.4,gy-40,W*.72,gy-30,W*.84,gy+60);c.quadraticCurveTo(W*.9,gy+130,W*.92,H+10);c.closePath();c.fillStyle='#b9a6c4';c.fill();ink(5);c.stroke();
    at(W*.5,gy+4,.78,.78,0,()=>{if(q>0)for(const d of[0,1,2,3]){const a=t*.45+d*Math.PI/2,k=cos(a);c.fillStyle=lg(0,-480,k*900,-480,`rgba(255,244,170,${.7*q})`,'rgba(255,244,170,0)');c.beginPath();c.moveTo(0,-480);c.lineTo(k*900,-480-130+sin(a)*120);c.lineTo(k*900,-480+130+sin(a)*120);c.fill()}at(0,-34,1,1,0,()=>drawBeachHouse('turm'));for(let j=0;j<7;j++)at(cos(j*TAU/7)*20,-480+sin(j*TAU/7)*17,.26,.26,0,()=>ICON.pearl(q>0));if(q>0){c.fillStyle=rg(0,-480,220,`rgba(255,246,170,${.9*q})`,'rgba(255,246,170,0)');c.fillRect(-220,-700,440,440)}});
    this.fw.draw();const j=i=>this.on?-Math.abs(sin(t*5+i))*16:0;
    at(W*.1,gy+74+j(1),.95,.95,0,()=>NPC.o(t,{talk:0}));at(W*.21,gy+88+j(2),.95,.95,0,()=>NPC.p(t,{talk:0}));at(W*.72,gy+106+j(3),-.95,.95,0,()=>NPC.f(t,{talk:0}));at(W*.4,gy+112+j(4),.95,.95,0,()=>NPC.k(t,{talk:0}));at(W*.31,gy+120+j(5),1.15,1.15,0,()=>flitzStand(t,{hat:G.save.hat,up:1}));at(W*.6,gy+108+j(6),.8,.8,0,()=>robbe(t,{}));put(dishSpr('torte'),W*.5,gy+92,1.25);
    if(this.end)box(()=>{at(512,190,1,1,0,()=>{panel(-230,-110,460,230);for(let i=0;i<7;i++)at(-150+i*50,-46,.85,.85,0,()=>ICON.pearl(1));for(let i=0;i<3;i++)star((i-1)*90,46,36,'#ffc928',4)});btn('fe',512,420,200,100,{icon:'right',col:'green',is:1.4,pulse:1,fn:()=>{Hub.x=null;Hub.cam=undefined;go(Hub)}})})}
};
// ---------- Elternbereich (Knopf oben rechts 2 Sekunden halten) ----------
const Parents={
  el:null,
  open(){const d=this.el||(this.el=document.getElementById('par'));d.innerHTML='';d.hidden=false;const box=document.createElement('div');d.append(box);const h=document.createElement('h2');h.textContent='Für Eltern';box.append(h);
    const p=document.createElement('p');p.textContent='Ein Spieltag nur mit Tauchen und Kochen dauert etwa 5 Minuten, mit Höhle, Haus und Casino etwa 10. Nach dem Schlafen ist ein guter Moment zum Aufhören. Gespeichert wird automatisch. Im Casino gibt es nur Glücksmuscheln, die man nicht mit Münzen oder echtem Geld kaufen kann.'+(Save.cloud==='ok'?' Der Spielstand liegt zusätzlich in deinem Claude-Konto.':'');box.append(p);
    Save.slots.forEach((s,i)=>{const r=document.createElement('div');r.className='slot';const b=document.createElement('b');b.textContent=['Otter','Krake','Panda'][i]+': '+(s?`Tag ${s.day}, ${s.pearls} Perlen, ${Math.round(s.sec/60)} Minuten gespielt`:'leer');r.append(b);
      const bt=(t,f)=>{const e=document.createElement('button');e.textContent=t;e.onclick=()=>f(e);r.append(e)};
      if(s)bt('Casino: '+(s.lim===0?'ohne Grenze':(s.lim||RUNDEN)+' Runden am Abend'),e=>{s.lim=s.lim===0?RUNDEN:(s.lim||RUNDEN)===RUNDEN?RUNDEN*2:0;Save.put(i);e.textContent='Casino: '+(s.lim===0?'ohne Grenze':s.lim+' Runden am Abend')});
      if(s)bt('Sicherungscode kopieren',async e=>{const k=Save.code(i);ta.value=k;try{await navigator.clipboard.writeText(k);e.textContent='Kopiert'}catch(_){ta.select();e.textContent='Code steht unten'}});
      bt('Code hier einspielen',e=>{try{Save.fromCode(i,ta.value);e.textContent='Eingespielt';setTimeout(()=>this.open(),700)}catch(_){e.textContent='Code passt nicht'}});
      if(s)bt('Löschen',e=>{if(e.dataset.s){Save.del(i);this.open()}else{e.dataset.s=1;e.textContent='Wirklich löschen?'}});box.append(r)});
    const ta=document.createElement('textarea');ta.id='code';ta.placeholder='Sicherungscode';box.append(ta);const x=document.createElement('button');x.className='zu';x.textContent='Fertig';x.onclick=()=>{d.hidden=true};box.append(x)}
};
