// Pauls Laden und Fionas Glücksmuschel (reines Spielgeld)
'use strict';
const Shop={
  pausedByDialog:true,
  enter(){Snd.setTheme('hub');this.sel=null;this.p=new Parts();Dialog.clear();if(!G.save.seen.s_hi){G.save.seen.s_hi=1;Snd.say('s_hi')}},
  leave(){Dialog.clear();Save.now()},
  items(){const s=G.save,L=['air','fin','gun','bag','seat'].map(id=>({id,lv:s.up[id],max:UP[id].length+1,p:UP[id][s.up[id]-1]}));
    for(const g in GEAR)if(s.ch>=GEAR[g].ch||s.done)L.push({id:g,gear:1,lv:s.gear[g]?1:0,max:1,p:s.gear[g]?undefined:GEAR[g].p});return L},
  upd(dt){this.p.upd(dt)},
  icon(id,lv,k=1){at(0,0,k,k,0,()=>{
    if(id==='air')at(0,0,1.25,1.25,.35,()=>{rr(-17,-34,34,68,16,TANK[Math.min(5,lv-1)]);rr(-10,-28,8,50,4,'rgba(255,255,255,.45)',0);rr(-8,-46,16,13,3,'#cfd8e6',3)});
    if(id==='fin')for(const s of[-1,1])at(s*17,6,s*1.1,1.1,.12*s,()=>{path('M-9 -40 L9 -40 L20 26 C8 40 -10 38 -18 28Z',FINC[Math.min(4,lv-1)]);path('M-3 -20 L-6 26 M4 -20 L8 26',null,3,'rgba(0,0,0,.25)')});
    if(id==='gun'){const f=['#ffd35c','#8be28b','#ff9d3c','#ff7eb6','#c77dff'][Math.min(4,lv-1)];limb([[-6,44],[-2,12]],10,f);c.fillStyle='rgba(190,240,255,.35)';for(const[w,q]of[[17,INK],[10,f]]){c.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=23+3.5*cos(a*6);c.lineTo(cos(a)*r,-14+sin(a)*r)}c.closePath();c.fill();ink(w,q);c.stroke()}arc(0,-14,13,3.5,4.5,4,'#fff');put(bubSpr(),26,-38,.62);put(bubSpr(),36,-14,.36);if(lv>2)put(bubSpr(),-30,-40,.45);if(lv>3)put(bubSpr(),-38,-14,.3)}
    if(id==='bag')at(0,2,1.35+lv*.12,1.35+lv*.12,0,ICON.bag);
    if(id==='seat'){el(0,-10,36,14,'#ff9d3c');path('M-22 0 L-28 40 M22 0 L28 40 M-25 22 L25 22',null,8,'#8a5a3b')}
    if(SUIT[id])put(gearSpr(id),0,0,1.15)})},
  draw(){const t=G.t,W=G.W,H=G.H,s=G.save;c.fillStyle='#ffe3ad';c.fillRect(0,0,W,H);for(let x=0;x<W;x+=80){c.fillStyle='rgba(224,163,94,.25)';c.fillRect(x,0,40,H)}c.fillStyle='#c98644';c.fillRect(0,G.oy+590,W,H);line([[0,G.oy+590],[W,G.oy+590]],5);
    const n=Math.ceil(W/70)+1;for(let i=0;i<n;i++)path(`M${i*70-35} -20 L${i*70+35} -20 L${i*70+35} 34 C${i*70+20} 60 ${i*70-20} 60 ${i*70-35} 34Z`,i%2?'#ff5d6c':'#fff');
    box(()=>{at(132,628,1.75,1.75,0,()=>NPC.p(t,{talk:Snd.sayId&&LINES[Snd.sayId][0]==='p'?Snd.level():0}));
      const L=this.items();L.forEach((q,i)=>{const X=378+(i%4)*182,Y=190+Math.floor(i/4)*236,full=q.p===undefined,can=!full&&s.coins>=q.p,want=Task.list().some((t,j)=>t.k==='buy'&&t.id===q.id&&!Task.done(t,j)),sel=this.sel===q.id;
        rr(X-82,Y+86,164,16,6,'#a86f3c',3.5);rr(X-78,Y-96,156,182,22,want?'#fff0b0':'#fffaf0',4);at(X,Y-26,1,1,0,()=>this.icon(q.id,q.gear?1:Math.min(q.max,q.lv+(full?0:1)),1));
        if(!q.gear)for(let k=0;k<q.max;k++)el(X-(q.max-1)*9+k*18,Y+34,6,6,k<q.lv?'#5fd66f':'#e3d6b8',2.5);
        if(full)at(X,Y+62,.75,.75,0,()=>{el(0,0,22,22,'#4fc963',4);ICON.ok()});else{const w=String(q.p).length*15+50;rr(X-w/2,Y+46,w,34,17,can?'#5fd66f':'#c3ccdc',3);put(iconSpr('coin'),X-w/2+20,Y+63,.55);text(q.p,X+13,Y+64,22,'#fff','center',5)}
        if(want&&!sel)arrow(X,Y-104,0,.7);reg('sh_'+q.id,X-78,Y-96,156,182,()=>{this.sel=q.id;Dialog.clear();Snd.say(full?'s_full':'s_'+q.id)},2)})});
    const w1=58+String(s.coins).length*17;pill(W-w1-20,38,'coin',s.coins);if(!Dialog.on)btn('back',62,H-58,96,84,{icon:'x',col:'red',is:.95,fn:()=>go(Hub)});
    this.p.draw();if(this.sel)this.detail()},
  detail(){const s=G.save,q=this.items().find(q=>q.id===this.sel);if(!q)return;veil(.55);box(()=>{const full=q.p===undefined,can=!full&&s.coins>=q.p;panel(232,120,560,400);
    if(!q.gear&&!full){rr(290,180,170,170,24,'#fff',4);at(375,265,1,1,0,()=>this.icon(q.id,q.lv,1.2));at(512,265,1.3,1.3,0,ICON.right);rr(564,180,170,170,24,'#fff0b0',4);at(649,265,1,1,0,()=>this.icon(q.id,q.lv+1,1.4));}else{rr(412,170,200,190,24,'#fff0b0',4);at(512,265,1,1,0,()=>this.icon(q.id,q.lv||1,1.5))}
    if(full)at(512,420,1.6,1.6,0,()=>{el(0,0,24,24,'#4fc963',4);ICON.ok()});else{btn('buy',512,430,270,104,{col:can?'green':'gray',pulse:can,draw:()=>{put(iconSpr('coin'),-68,0,1.15);text(q.p,28,2,46,'#fff','center',8)},fn:()=>this.buy(q)})}
    btn('sx',790,124,70,66,{icon:'x',col:'red',is:.8,fn:()=>{this.sel=null}})})},
  buy(q){const s=G.save;if(s.coins<q.p){Snd.sfx('no');Snd.say('t_poor');return}s.coins-=q.p;if(q.gear)s.gear[q.id]=1;else s.up[q.id]++;Task.add('buy',q.id);Snd.sfx('buy');Snd.say('s_yes');this.p.burst(G.W/2,G.H*.4,40,'star',CONF,420,{life:1.2});this.sel=null;Save.now()}
};
// ---------- Glücksmuschel ----------
const SYM=['tomate','kaese','brot','gold','pearl','kraki'];
const symDraw=(k,s=1)=>{if(k==='pearl')at(0,0,1.7*s,1.7*s,0,()=>ICON.pearl(1));else if(k==='kraki')at(0,46*s,.68*s,.68*s,0,()=>NPC.k(1,{talk:.5}));else put(fishSpr(k,0),0,0,1.12*s)};
const symSpr=k=>spr('sym'+k,130,120,()=>symDraw(k));
const PAY={tomate:4,kaese:5,brot:6,gold:10,pearl:15,kraki:25};
const Casino={
  pausedByDialog:true,
  enter(){const s=G.save;Snd.setTheme('casino');this.g=null;this.sel=null;this.loot=null;this.busy=false;this.p=new Parts();this.t=0;Dialog.clear();const neu=!s.seen.c_neu&&s.gift>0;s.seen.c_neu=1;if(neu)Dialog.tip('c_neu');if(s.gift!==s.day){s.gift=s.day;s.shells+=5;this.gift=G.t;Snd.sfx('win');Dialog.tip('c_gift')}else if(!neu)Dialog.tip('c_hi');Save.now()},
  leave(){Dialog.clear();Save.now()},
  resize(){},
  upd(dt){this.t+=dt;this.p.upd(dt);if(this.g&&this[this.g+'U'])this[this.g+'U'](dt)},
  pay(){const s=G.save;if(this.left()<=0){Snd.sfx('no');Snd.say('c_end');return false}if(s.shells<1){Snd.sfx('no');Snd.say('c_empty');return false}s.shells--;if(this.lim())s.cas.n++;Task.add('cas');return true},
  last(){if(this.left()<=0)later(2.6,()=>Snd.say('c_end'))},
  win(n,big){G.save.shells+=n;Snd.sfx(big?'fan':'win');Snd.say(big?'c_big':'c_win');this.wn={n,t:G.t};burstScreen();this.p.burst(G.W/2,G.H*.4,26,'star',CONF,360,{life:1.2});for(let i=0;i<Math.min(10,n);i++)this.p.add({x:G.W/2+rnd(-90,90),y:G.H*.5,vx:rnd(-120,120),vy:rnd(-420,-240),g:700,k:'img',img:iconSpr('shell'),life:1.5,sc:.9,vr:rnd(-5,5)});this.last();Save.now()},
  lose(){Snd.sfx('no');if(Math.random()<.5)Snd.say('c_lose');this.last();Save.now()},
  draw(){const t=G.t,W=G.W,H=G.H,s=G.save;c.fillStyle=lg(0,0,0,H,'#4a2a8a','#8a3f9f');c.fillRect(0,0,W,H);for(let i=-1;i<W/90;i++){c.fillStyle='rgba(255,255,255,.05)';c.beginPath();c.moveTo(i*90,0);c.lineTo(i*90+45,0);c.lineTo(i*90+145,H);c.lineTo(i*90+100,H);c.fill()}
    c.fillStyle='#5b2352';c.fillRect(0,G.oy+560,W,H);line([[0,G.oy+560],[W,G.oy+560]],5);for(let x=0;x<W;x+=60){el(x+30,G.oy+594+((x/60)%2)*34,14,7,'rgba(255,214,110,.35)',0)}
    for(let i=0;i<W/46;i++)el(20+i*46,20,8,8,(Math.floor(t*3)+i)%2?'#ffe14d':'#ff8fc7',2.5);
    if(!this.g)box(()=>{at(100,600,1.55,1.55,0,()=>NPC.f(t,{talk:Snd.sayId&&LINES[Snd.sayId][0]==='f'?Snd.level():0}));
      const M=[['slot',352,172],['roul',578,172],['race',804,172],['plink',352,396],['cups',578,396],['karte',804,396]],zu=this.left()<=0;for(const[k,x,y]of M){const b=.72*(1+(zu?0:.015*sin(t*3+x)));at(x,y,b,b,0,()=>{this.mach(k);if(zu){rr(-112,-140,224,276,34,'rgba(28,14,66,.62)',0);el(0,-10,40,40,'#fff6cf',0);el(17,-20,34,34,'#3a2468',0)}});reg('m_'+k,x-86,y-104,172,206,()=>{if(zu){Snd.sfx('no');Snd.say('c_end');return}this.g=k;this[k+'I']&&this[k+'I']();Snd.say('c_'+k)},2)}
      btn('schatz',470,580,250,96,{col:'pur',pulse:M.length&&G.save.shells>=25,draw:()=>{put(iconSpr('chest'),-52,2,1.35);put(xSpr('pips'),42,0,.72)},fn:()=>{this.g='schatz';this.schatzI();Snd.say('c_schatz')}});
      btn('hats',720,580,190,96,{icon:'hat',col:'yel',label:'',fn:()=>{this.g='hats';Snd.say('c_hat')},draw:()=>{}});});
    else box(()=>this[this.g+'D']());
    const w2=58+String(s.shells).length*17;pill(W-w2-20,46,'shell',s.shells);
    if(this.gift&&t-this.gift<3)for(let i=0;i<5;i++){const q=ease(clamp((t-this.gift-i*.15-.4)*1.1,0,1));if(q<1)put(iconSpr('shell'),lerp(G.ox+210+i*66,W-60,q),lerp(G.oy+180,46,q)-sin(q*3.1)*60,1.4-.6*q)}
    if(this.g!=='schatz'&&this.g!=='hats')this.lamps();
    if(!Dialog.on)btn('back',62,H-58,96,84,{icon:this.g?'left':'x',col:this.g?'blue':'red',is:.95,off:this.busy,fn:()=>{if(this.busy)return;Snd.shut();if(this.g==='karte'&&this.kk.n)this.karteNimm();if(this.g){this.g=null}else go(Hub)}});
    this.p.draw();if(this.g==='schatz'&&(this.sel||this.loot))this.schatzX();if(this.wn&&t-this.wn.t<2){const k=backOut((t-this.wn.t)*3);at(W/2,H*.3,k,k,0,()=>{put(iconSpr('shell'),-54,0,1.7);text('+'+this.wn.n,40,4,76,'#ffe14d','center',12)})}},
  mach(k){
    if(k==='plink'){rr(-112,-140,224,276,34,'#6a4bd8',5);rr(-94,-122,188,186,16,'#241a4d',4);for(let r=0;r<4;r++)for(let i=0;i<(r%2?4:5);i++)el((r%2?-60:-80)+i*40,-84+r*34,5,5,'#ffb3d9',2);const q=(G.t*.5)%1;at(-12+sin(G.t*7)*16*(1-q)+q*24,-118+q*160,.8,.8,0,()=>el(0,0,14,14,'#fff6cf',4));['#4bb8ff','#5b5f8f','#ffd23f','#ff9d3c'].forEach((f,i)=>rr(-94+i*47,74,45,46,9,f,3.5));put(iconSpr('shell'),24,97,.55)}
    if(k==='cups'){rr(-112,-140,224,276,34,'#ff9d3c',5);rr(-96,-122,192,240,20,'#ffe2a0',4);at(0,-34,.72,.72,0,()=>knips(G.t));rr(-96,34,192,84,14,'#c98644',4);const q=(G.t*.7)%1;for(let i=0;i<3;i++)put(bigShell(),-60+i*60,44-(i===Math.floor(G.t*.35)%3?Math.max(0,sin(q*Math.PI))*26:0),.36);}
    if(k==='karte'){rr(-112,-140,224,276,34,'#2fb7a8',5);at(-44,-34,.62,.62,-.12,()=>this.karte1(4,0,0));at(46,-24,.62,.62,.12,()=>this.karteR(0,0));for(const[x,u,f]of[[-40,1,'#5fd66f'],[40,0,'#4bb8ff']])at(x,94,.72,.72,u?0:Math.PI,()=>path('M0 -36 L34 0 L14 0 L14 32 L-14 32 L-14 0 L-34 0Z',f,5))}
    if(k==='slot'){rr(-112,-140,224,276,34,'#ff5d6c',5);rr(-112,-140,224,58,30,'#ffc928',5);for(let i=0;i<3;i++)star(-50+i*50,-111,15,'#fff',3);rr(-94,-68,188,96,14,'#fff',4);['tomate','pearl','kaese'].forEach((s,i)=>put(symSpr(s),-61+i*61,-20,.55));rr(-70,50,140,50,16,'#ffe9a8',4);put(iconSpr('shell'),0,75,.8);path('M112 -40 L136 -40 L136 -84',null,13);path('M112 -40 L136 -40 L136 -84',null,6,'#cfd8e6');el(136,-94,14,14,'#ffc928',4)}
    if(k==='roul'){rr(-112,-140,224,276,34,'#4fc963',5);at(0,-30,1,1,G.t*.4,()=>this.wheel(92));el(0,-30,17,17,'#ffc928',4);[['#ff5d6c',-60],['#4bb8ff',0],['#ffd23f',60]].forEach(([f,x])=>rr(x-25,82,50,36,10,f,4))}
    if(k==='race'){rr(-112,-140,224,276,34,'#4bb8ff',5);rr(-96,-122,192,240,20,'#ffe2a0',4);for(let i=0;i<4;i++){line([[-94,-62+i*60],[94,-62+i*60]],3,'#d9b06a');at(-40+((G.t*18+i*53)%90),-78+i*60,.62,.62,0,()=>snail(i,G.t))}for(let i=0;i<12;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#1d2b45':'#fff';c.fillRect(72+j*9,-120+i*20,9,20)}}},
  // Spielautomat
  slotI(){this.r=[0,1,2].map(i=>({p:i*2,v:0,to:null}));this.busy=false},
  slotGo(){if(this.busy||!this.pay())return;this.busy=true;this.wn=null;Snd.sfx('buy');const R=Math.random();let res;const w=[30,24,20,12,8,6],one=()=>{let q=Math.random()*100;for(let i=0;i<6;i++){q-=w[i];if(q<=0)return i}return 0};
    if(R<.20){const k=one();res=[k,k,k]}else if(R<.54){const k=one();let o;do o=irnd(0,5);while(o===k);res=shuffle([k,k,o])}else{res=shuffle([0,1,2,3,4,5]).slice(0,3)}
    this.res=res;this.r.forEach((r,i)=>{r.v=16+i*2;r.stop=1.1+i*.6;r.on=true});this.st=0},
  slotU(dt){if(!this.busy)return;this.st+=dt;let on=false;for(const[i,r]of this.r.entries()){if(!r.on)continue;on=true;const o=Math.floor(r.p);r.p+=r.v*dt;if(Math.floor(r.p)!==o)Snd.sfx('tick',.7);if(this.st>r.stop){r.on=false;r.p=Math.ceil(r.p/6)*6+this.res[i];r.b=G.t;Snd.sfx('chop')}}
    if(!on){this.busy=false;const[a,b,d]=this.res;if(a===b&&b===d)this.win(PAY[SYM[a]],a>=3);else if(a===b||b===d||a===d)this.win(1);else this.lose()}},
  slotD(){rr(262,54,560,500,50,'#ff5d6c',6);rr(262,54,560,84,42,'#ffc928',6);for(let i=0;i<9;i++)el(300+i*61,96,13,13,(Math.floor(G.t*4)+i)%2?'#fff':'#ff8f2e',3.5);rr(300,160,484,210,24,'#3b2a5c',5);
    this.r.forEach((r,i)=>{const X=386+i*156;c.save();c.beginPath();c.roundRect(X-70,172,140,186,16);c.fillStyle='#fff';c.fill();c.clip();const f=r.p%1,b=Math.floor(r.p),bo=r.b?sin(Math.min(1,(G.t-r.b)*4)*Math.PI)*12:0;for(let k=-1;k<=1;k++)put(symSpr(SYM[((b+k)%6+6)%6]),X,265+(k-f)*-130+bo,1);c.restore();rr(X-70,172,140,186,16,null,5)});line([[306,265],[320,265]],8,'#ffe14d');line([[764,265],[778,265]],8,'#ffe14d');
    btn('spin',542,460,260,116,{col:'green',pulse:!this.busy,off:this.busy,draw:()=>{put(iconSpr('shell'),-50,0,1.1);at(48,0,1.6,1.6,0,ICON.right)},fn:()=>this.slotGo()});
    rr(846,120,160,400,24,'rgba(255,255,255,.14)',3,'rgba(255,255,255,.4)');SYM.forEach((k,i)=>{put(symSpr(k),888,158+i*64,.42);text('+'+PAY[k],950,160+i*64,28,'#fff','center',5)})},
  // Roulette mit drei Farben
  F:['#ff5d6c','#4bb8ff','#ffd23f'],
  wheel(r){const n=12;for(let i=0;i<n;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,r,i*TAU/n,(i+1)*TAU/n);c.closePath();c.fillStyle=i===11?'#5fd66f':this.F[i%3];c.fill();ink(r>150?4:2.5);c.stroke()}arc(0,0,r,0,TAU,r*.1+6);arc(0,0,r,0,TAU,r*.1,'#c98644');if(r>150)at(cos(11.5*TAU/n)*r*.7,sin(11.5*TAU/n)*r*.7,.95,.95,0,()=>star(0,0,24,'#fff',4))},
  roulI(){this.a=0;this.bv=0;this.b=0;this.bet=null;this.busy=false;this.br=1},
  roulGo(k){if(this.busy||!this.pay())return;this.bet=k;this.busy=true;this.wn=null;this.st=0;this.wv=1.6;const R=Math.random();let slot;if(R<.06)slot=11;else if(R<.47){const L=[0,1,2,3,4,5,6,7,8,9,10].filter(i=>i%3===k);slot=pick(L)}else{const L=[0,1,2,3,4,5,6,7,8,9,10].filter(i=>i%3!==k);slot=pick(L)}this.slot=slot;Snd.sfx('buy');
    this.D=3.8;this.a0=this.a;this.a1=this.a+TAU*1.5+rnd(1);const tb=this.a1+(slot+.5)*TAU/12+rnd(-.12,.12);this.b0=this.b;let e=tb;while(e>this.b0-TAU*4)e-=TAU;this.b1=e},
  roulU(dt){if(!this.busy){this.a+=dt*.15;this.b+=dt*.15;return}this.st+=dt;const q=clamp(this.st/this.D,0,1),e=1-Math.pow(1-q,2.6),o=Math.floor(this.b/(TAU/12));this.a=lerp(this.a0,this.a1,e);this.b=lerp(this.b0,this.b1,e);if(Math.floor(this.b/(TAU/12))!==o)Snd.sfx('tick',.9);this.br=q<.65?1:1-.27*ease((q-.65)/.35);if(q>=1){this.busy=false;if(this.slot===11)this.win(8,true);else if(this.slot%3===this.bet)this.win(3);else this.lose()}},
  roulD(){at(400,300,1,1,0,()=>{at(0,0,1,1,this.a,()=>this.wheel(214));for(let i=0;i<12;i++)at(0,0,1,1,this.a+i*TAU/12,()=>path('M150 0 L212 0',null,0));el(0,0,52,52,'#ffc928',5);star(0,0,26,'#fff',4,this.a);const r=196*this.br;el(cos(this.b)*r,sin(this.b)*r,15,15,'#fff6cf',4);el(cos(this.b)*r-4,sin(this.b)*r-5,4,3,'#fff',0)});
    this.F.forEach((f,i)=>{const X=800,Y=150+i*128,on=this.bet===i&&(this.busy||this.wn);btn('f'+i,X,Y,230,106,{col:['red','blue','yel'][i],off:this.busy&&!on,pulse:!this.busy,draw:()=>{put(iconSpr('shell'),-46,0,1);text('×3',38,2,42,'#fff','center',8);if(on)rr(-119,-56,238,108,36,null,7,'#fff')},fn:()=>this.roulGo(i)})});
    at(800,520,1,1,0,()=>{rr(-115,-38,230,76,24,'rgba(255,255,255,.14)',3,'rgba(255,255,255,.4)');star(-52,0,24,'#5fd66f',4);text('+8',34,2,38,'#fff','center',7)})},
  // Schneckenrennen
  raceI(){this.sn=[0,1,2,3].map(i=>({x:0,v:0,p:rnd(9)}));this.bet=null;this.busy=false;this.wi=null},
  raceGo(k){if(this.busy||!this.pay())return;this.raceI();this.bet=k;this.busy=true;this.wn=null;this.st=0;this.wi=Math.random()<.34?k:pick([0,1,2,3].filter(i=>i!==k));this.cd=1.5;Snd.sfx('tick')},
  raceU(dt){if(!this.busy)return;if(this.cd>0){const o=Math.ceil(this.cd*2);this.cd-=dt;if(Math.ceil(this.cd*2)!==o)Snd.sfx(this.cd<=0?'ding':'tick');return}
    this.st+=dt;const T=6.6;let end=false;this.sn.forEach((s,i)=>{const w=i===this.wi,q=this.st/T,base=w?q:q*(.86+.03*i),wob=.05*sin(this.st*1.7+s.p)+.035*sin(this.st*3.1+s.p*2);const tgt=clamp(base+wob*(1-Math.max(0,q-.75)*4)*(q<1?1:0),0,w?1.02:.975);s.v=(tgt-s.x)/dt;s.x=Math.max(s.x,tgt);if(w&&s.x>=1)end=true});if(end){this.busy=false;if(this.wi===this.bet)this.win(5);else this.lose()}},
  raceD(){rr(214,70,796,470,34,'#ffe2a0',6);for(let i=0;i<4;i++){const y=128+i*117;if(i)line([[218,y-58],[1006,y-58]],4,'#d9b06a')}for(let i=0;i<20;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#1d2b45':'#fff';c.fillRect(930+j*15,73+i*23.2,15,23.2)}
    this.sn.forEach((s,i)=>{const y=140+i*117,X=290+s.x*620;if(!this.busy){rr(224,y-54,132,96,20,'rgba(255,255,255,.55)',4,this.bet===i&&this.wi!=null?'#ff5d6c':'#fff');reg('sn'+i,214,y-60,796,112,()=>this.raceGo(i),0)}if(this.busy&&this.bet===i)arrow(X,y-46,0,.5);at(X,y,1.15,1.15,0,()=>snail(i,G.t*(this.busy&&!(this.cd>0)?2.2:1),this.busy||this.wi!==i))});
    if(!this.busy)for(let i=0;i<4;i++){const y=140+i*117;if(this.wi===null||G.t-(this.wn?this.wn.t:0)>1.6)at(880,y-8,.72,.72,0,()=>{rr(-54,-30,108,60,20,'#5fd66f',4);put(iconSpr('shell'),-22,0,.8);text('×5',26,2,32,'#fff','center',6)})}
    if(this.busy&&this.cd>0)text(Math.ceil(this.cd*2),612,300,130,'#ffe14d','center',14)},
  // Hüte
  hatsD(){const s=G.save;at(118,610,1.75,1.75,0,()=>flitzStand(G.t,{hat:s.hat,up:G.t%4<1.4}));HATNAMES.forEach((h,i)=>{const X=346+(i%5)*146,Y=180+Math.floor(i/5)*230,own=s.hats.includes(h),on=s.hat===h;rr(X-64,Y-92,128,200,22,on?'#ffe14d':'#fffaf0',on?6:4);at(X,Y+8,1.15,1.15,0,()=>{spr('ht'+h,1,1,()=>{});HATS[h]()});
      if(own)at(X,Y+74,.8,.8,0,()=>{el(0,0,22,22,on?'#4fc963':'#c9d3e2',4);ICON.ok()});else{const can=s.shells>=HATP[h];rr(X-48,Y+54,96,38,19,can?'#5fd66f':'#c3ccdc',3);put(iconSpr('shell'),X-24,Y+73,.62);text(HATP[h],X+18,Y+74,24,'#fff','center',5)}
      reg('h_'+h,X-64,Y-92,128,200,()=>{if(own){s.hat=on?'':h;Snd.sfx('good')}else if(s.shells>=HATP[h]){s.shells-=HATP[h];s.hats.push(h);s.hat=h;Snd.sfx('buy');Snd.say('c_hat2');burstScreen()}else Snd.sfx('no');Save.now()},2)})}
};
function snail(i,t,go){const f=[['#ff5d6c','#ff9aa3'],['#4bb8ff','#a5dcff'],['#ffd23f','#fff0a8'],['#a97bf0','#d5bcff']][i],s=sin(t*5+i)*2.5;path(`M-40 18 C-20 ${Math.round(12+s)} 10 14 26 14 C40 12 44 -4 ${Math.round(42+s)} -18 C56 -20 60 4 48 20 C40 28 -20 26 -44 24Z`,'#ffe3c4',4);limb([[46,-14],[52,-32]],3,'#ffe3c4',2.5);limb([[40,-14],[40,-34]],3,'#ffe3c4',2.5);el(52,-34,4.5,4.5,INK,0);el(40,-36,4.5,4.5,INK,0);el(-6,-6,27,25,f[0],4);c.beginPath();for(let a=0;a<11;a+=.4){const r=22-a*1.9;c.lineTo(-6+cos(a)*r,-6+sin(a)*r*.92)}ink(5,f[1]);c.stroke();arc(48,4,6,.3,2.4,3)}
