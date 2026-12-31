// Strandküche: Gäste bedienen, kochen, verkaufen
'use strict';
const Kitchen={
  pausedByDialog:false,
  enter(){const s=G.save;Snd.setTheme('kitchen');this.p=new Parts();this.seats=SEATS[s.up.seat-1];this.g=Array(this.seats).fill(null);
    this.total=Math.min(cookable(),Math.round(5+Math.min(8,s.ch*.42))+(s.up.seat-1)+mb('klavier'),15+mb('klavier'));this.came=0;this.served=0;this.earn=0;this.stars=0;this.next=.6;this.cook=null;this.done=false;this.last=null;this.lastDish=[];this.fly=[];this.force=[];
    Task.list().forEach((t,i)=>{if(t.k==='cook')for(let k=Task.have(t,i);k<t.n;k++)this.force.push(t.id)});Dialog.clear();this.t=0},
  leave(){Dialog.clear()},
  seatX(i){const n=this.seats,w=Math.min(230,940/n);return 512+(i-(n-1)/2)*w},
  reserved(){const r={};for(const g of this.g)if(g&&g.st!=='eat'&&g.st!=='go'&&!g.paid)for(const k in REC[g.d].need)r[k]=(r[k]||0)+REC[g.d].need[k];return r},
  can(d){const r=this.reserved(),inv=G.save.inv;return Object.entries(REC[d].need).every(([k,v])=>(inv[k]||0)-(r[k]||0)>=v)},
  order(){for(let i=0;i<this.force.length;i++)if(this.can(this.force[i]))return this.force.splice(i,1)[0];const L=known().filter(d=>this.can(d));if(!L.length)return null;
    const w=L.map(d=>(1+(REC[d].sp?13:REC[d].ch)/6)*(this.lastDish.includes(d)?.35:1)*(1+Math.min(6,Math.min(...Object.keys(REC[d].need).map(k=>G.save.inv[k]||0)))*.12));let q=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){q-=w[i];if(q<=0)return L[i]}return L[0]},
  upd(dt){this.t+=dt;this.p.upd(dt);const s=G.save;if(this.done||Dialog.on)return;
    for(const f of this.fly)f.t+=dt*1.5;this.fly=this.fly.filter(f=>{if(f.t>=1){if(f.end)f.end();return false}return true});
    this.next-=dt*(this.cook?.55:1);const fr=this.g.findIndex(g=>!g);
    if(this.next<=0&&fr>=0&&this.came<this.total){const d=this.order();if(d){const busy=this.g.filter(Boolean).map(g=>g.id).concat(this.last||[]);const id=pick(GTYPES.filter(x=>!busy.includes(x)));this.last=id;this.lastDish=[d,...this.lastDish].slice(0,2);const pat=clamp(74-s.ch*1.35,42,74)*(has('uhr')?1.45:1);this.g[fr]={id,d,st:'in',t:0,pat,max:pat,s:rnd(9)};this.came++;this.next=clamp(6.5-s.ch*.16,2.6,6.5);Snd.sfx('ding');if(this.came===1)Dialog.tip('t_guest',{once:1})}else{this.total=this.came}}
    this.g.forEach((g,i)=>{if(!g)return;g.t+=dt;if(g.st==='in'&&g.t>.5){g.st='wait';g.t=0}if(g.st==='wait'&&!(this.cook&&this.cook.g===g))g.pat=Math.max(0,g.pat-dt*(this.cook?.55:1));
      if(g.st==='eat'&&g.t>2.1){g.st='go';g.t=0;this.pay(g,i)}if(g.st==='go'&&g.t>1)this.g[i]=null});
    if(this.cook)this.cook.upd(dt);
    if(this.came>=this.total&&this.g.every(g=>!g)&&!this.cook&&this.t>2)this.finish()},
  pay(g,i){const R=REC[g.d],q=g.q,mood=g.pat/g.max;const tip=Math.round(R.p*(q===3?.4:q===2?.15:0)+(mood>.5?R.p*.15:0)+R.p*.1*mb('tisch')),v=R.p+tip;this.earn+=v;G.save.coins+=v;const x=this.seatX(i)+G.ox;for(let k=0;k<Math.min(8,3+Math.floor(v/12));k++)this.fly.push({s:iconSpr('coin'),x:x+rnd(-20,20),y:G.oy+250,tx:G.W-90,ty:38,t:-k*.07,end:()=>Snd.sfx('coin',1+k*.03)});this.p.add({x,y:G.oy+190,vy:-46,k:'txt',s:'+'+v,r:38,col:'#ffe14d',life:1.5})},
  pick(i){const g=this.g[i];if(!g||g.st!=='wait'||this.cook)return;Snd.sfx('ding',1.2);Dialog.clear();Snd.say('r_'+g.d);this.cook=new Cook(g,i,q=>this.serve(g,i,q))},
  serve(g,i,q){this.cook=null;g.q=q;g.st='fly';const s=G.save;for(const k in REC[g.d].need)s.inv[k]=Math.max(0,(s.inv[k]||0)-REC[g.d].need[k]);g.paid=true;this.stars+=q;this.served++;Task.add('cook',g.d);Task.add('serve');s.cooked=(s.cooked||0)+1;
    this.fly.push({s:dishSpr(g.d),x:G.W/2,y:G.oy+450,tx:G.ox+this.seatX(i),ty:G.oy+262,t:0,sc:.9,end:()=>{g.st='eat';g.t=0;Snd.say(pick(YUM));Snd.sfx('good');this.p.burst(G.ox+this.seatX(i),G.oy+170,7,'heart','#ff6f91',120,{vy:-70})}})},
  finish(){if(this.done)return;this.done=true;this.dT=G.t;const s=G.save;s.phase='night';s.earned=(s.earned||0)+this.earn;Snd.sfx('fan');burstScreen();Save.now()},
  down(x,y){if(this.done)return;if(this.cook){this.cook.down(x-G.ox,y-G.oy);return}for(let i=0;i<this.seats;i++)if(Math.abs(x-G.ox-this.seatX(i))<100&&y-G.oy>70&&y-G.oy<350)this.pick(i)},
  move(x,y){if(this.cook)this.cook.move(x-G.ox,y-G.oy)},up(){if(this.cook)this.cook.up()},
  draw(){const t=G.t,s=G.save,W=G.W,H=G.H,oy=G.oy;
    c.fillStyle=lg(0,0,0,oy+320,'#ff9d6b','#ffd9a0');c.fillRect(0,0,W,H);const hy=oy+214;c.fillStyle='#d6739a';c.fillRect(0,hy,W,130);el(W*.5,hy,70,70,'#fff0b0',0);c.fillStyle='#d6739a';c.fillRect(0,hy,W,130);c.strokeStyle='rgba(255,240,200,.6)';c.lineWidth=4;for(let i=0;i<6;i++){c.beginPath();const w=120-i*14;c.moveTo(W*.5-w+sin(t+i)*8,hy+12+i*15);c.lineTo(W*.5+w+sin(t+i)*8,hy+12+i*15);c.stroke()}
    // Dach und Lampions
    const n=Math.ceil(W/64)+1;for(let i=0;i<n;i++){at(i*64,0,1,1,0,()=>path(`M-34 -40 L34 -40 L34 ${Math.round(oy*.3)+30} C20 ${Math.round(oy*.3)+58} -20 ${Math.round(oy*.3)+58} -34 ${Math.round(oy*.3)+30}Z`,i%2?'#ff5d6c':'#fff'))}
    for(let i=0;i<7;i++){const x=W*(i+.5)/7,y=oy*.3+88+(i%2)*12+sin(t+i)*2;line([[x,0],[x,y-16]],3,'#5b3a24');c.fillStyle=rg(x,y,60,'rgba(255,240,170,.55)','rgba(255,240,170,0)');c.fillRect(x-60,y-60,120,120);el(x,y,17,19,CONF[i%6],3.5)}
    for(const x of[14,W-14])rr(x-16,0,32,oy+360,8,'#c98644');
    box(()=>{for(let i=0;i<this.seats;i++){const g=this.g[i],x=this.seatX(i);
        if(!g){at(x,300,1,1,0,()=>{el(0,-10,34,12,'#ff9d3c');path('M-20 0 L-26 40 M20 0 L26 40',null,7,'#8a5a3b')});continue}
        const y=300+(g.st==='in'?(1-ease(g.t*2))*180:g.st==='go'?ease(g.t)*200:0),mood=g.pat/g.max;
        at(x,y,1.05,1.05,0,()=>guest(g.id,t,{s:g.s,happy:g.st==='go'||g.st==='eat'&&g.t>1.2,eat:g.st==='eat',sleepy:mood<.2&&g.st==='wait'}));
        if(g.st==='wait'||g.st==='fly'){const sel=this.cook&&this.cook.g===g,b=1+.03*sin(t*3+i),bx=x+(i===this.seats-1&&this.seats>4?-0:0);at(bx,96,b,b,0,()=>{path('M-14 40 L2 62 L16 40Z','#fff');rr(-56,-56,112,100,26,sel?'#fff0b0':'#fff',4);path('M-11 41 L15 41',null,6,sel?'#fff0b0':'#fff');put(dishSpr(g.d),0,-8,.74);
            rr(-44,50-2,88,12,6,'rgba(16,36,70,.55)',2.5);if(mood>.02)rr(-42,50,84*mood,8,4,mood>.5?'#5fd66f':mood>.2?'#ffc928':'#ff6b6b',0)})}}
      if(!this.cook&&!G.save.seen.t_ing){const i=this.g.findIndex(g=>g&&g.st==='wait');if(i>=0)finger(this.seatX(i)+10,190)}});
    // Theke
    c.fillStyle=lg(0,oy+300,0,H,'#e0a35e','#a86f3c');c.fillRect(0,oy+318,W,H);rr(-20,oy+296,W+40,34,8,'#f2c27e',4);for(let x=30;x<W;x+=120)path(`M${x} ${Math.round(oy+336)} L${x} ${Math.round(H)}`,null,3,'rgba(110,64,28,.5)');
    box(()=>this.g.forEach((g,i)=>{if(g&&g.st==='eat'){const k=Math.max(.05,1-g.t/2.2);c.save();c.beginPath();c.rect(this.seatX(i)-90,180+(1-k)*80,180,200);c.clip();put(dishSpr(g.d),this.seatX(i),262,.9);c.restore()}}));
    if(this.cook)box(()=>this.cook.draw());else if(!this.done)box(()=>this.shelf());
    if(has('uhr'))box(()=>{put(xSpr('uhr'),34,286,.62);for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;c.globalAlpha=(1-q)*.9;put(iconSpr('music'),30+sin(q*6+i)*16,252-q*120,.42);c.globalAlpha=1}});if(has('loeffel')&&this.cook)box(()=>put(xSpr('loeffel'),214,360,.5));
    // Kopfzeile
    const cw=58+String(s.coins).length*17;pill(W-cw-20,38,'coin',s.coins);const left=this.total-this.served;const gw=62+String(left).length*17;pill(W-cw-gw-34,38,'gast',left,{w:gw});
    for(const f of this.fly)if(f.t>=0){const q=ease(f.t);put(f.s,lerp(f.x,f.tx,q),lerp(f.y,f.ty,q)-sin(q*Math.PI)*90,(f.sc||.8))}
    this.p.draw();if(this.done)this.sum()},
  shelf(){const L=INGS.filter(k=>(G.save.inv[k]||0)>0),n=Math.min(L.length,24),gr=n>16,per=8;Task.draw(24,600);at(92,560,1.1,1.1,0,()=>NPC.o(G.t,{talk:Snd.sayId&&LINES[Snd.sayId][0]==='o'?Snd.level():0}));
    rr(180,356,800,232,24,'rgba(255,244,220,.92)',4,'#8a5a3b');L.slice(0,24).forEach((k,i)=>{const X=232+(i%per)*99,Y=(gr?396:416)+Math.floor(i/per)*(gr?76:112);put(ingSpr(k),X-8,Y,gr?.86:1.05);text(G.save.inv[k],X+30,Y+(gr?18:28),24,'#24365c','center',5,'#fff4dc')})},
  sum(){const q=G.t-this.dT,k=backOut(q*2.2),av=this.served?this.stars/this.served:0,n=Math.round(av);veil(.5);box(()=>{at(512,320,k,k,0,()=>{panel(-300,-220,600,430);for(let i=0;i<3;i++){const b=i<n?backOut((q-.4-i*.3)*3):0;star((i-1)*120,-120+(i===1?-14:0),46,'#e6d9bd',4);if(b>0)star((i-1)*120,-120+(i===1?-14:0),46*b,'#ffc928',4)}
      const e=Math.round(this.earn*clamp((q-1.2)/1,0,1));put(iconSpr('coin'),-80,30,1.6);text('+'+e,-26,32,60,'#24365c','left');at(-58,142,.6,.6,0,()=>guest('katze',G.t,{happy:1}));text('× '+this.served,0,118,40,'#24365c','left')});
    if(q>1.4)btn('kx',512,584,180,92,{icon:'right',col:'green',pulse:1,is:1.25,fn:()=>{const s=G.save,D=DAYS[s.ch];Hub.x=B.kueche.x+120;Hub.cam=undefined;if(!s.done&&D.fest&&Task.all()){Dialog.say(D.end,()=>{s.done=true;s.seen.fin=1;Save.now();go(Finale)})}else go(Hub)}})})}
};
// ---------- Ein Gericht kochen ----------
class Cook{
  constructor(g,i,cb){this.g=g;this.cb=cb;this.d=g.d;this.R=REC[g.d];this.need=Object.entries(this.R.need).flatMap(([a,n])=>Array(n).fill(a));this.have=[];this.st='ing';this.t=0;this.ai=0;this.q=[];const lv=G.save.ch;
    const ex=Math.min(4,2+Math.floor(lv/5)),own=[...new Set(this.need)],all=INGS.filter(k=>!own.includes(k)&&(G.save.inv[k]||Math.random()<.5));this.tray=shuffle([...own,...shuffle(all).slice(0,Math.max(1,ex+2-own.length+1))]);this.sh={};this.pop=[];Dialog.tip('t_ing',{once:1})}
  get act(){return this.R.act[this.ai]}
  begin(){const a=this.act,lv=G.save.ch,e=this.z=has('loeffel')?.7:1;this.st=a;this.t=0;this.k=0;this.sc=[];this.msg=null;this.hold=false;
    if(a==='stir'){this.ang=null;this.sum=0;this.goal=TAU*(3+Math.min(3,lv*.15))*e;this.time=0}
    if(a==='chop'){this.n=4+Math.min(3,Math.floor(lv/5));this.pos=0;this.sp=(.36+lv*.012)*e;this.cut=[]}
    if(a==='flip'){this.n=3;this.sp=(1.7+lv*.055)*e;this.zw=Math.max(.13,.24-lv*.005)/e;this.zp=rnd(.35,.65)}
    if(a==='bake'){this.v=0;this.sp=(.17+lv*.004)*e}
    if(a==='pour'){this.v=0;this.mark=rnd(.68,.86);this.sp=(.34+lv*.004)*e}
    if(a==='deco'){this.n=3+(lv>12?1:0);this.sp=(1.3+lv*.045)*e;this.drop=[]}
    Dialog.tip('t_'+a,{once:1})}
  rate(v){this.sc.push(v);const s=v>=.95?3:v>=.5?2:1;this.msg={s,t:G.t};Snd.sfx(s===3?'good':s===2?'get':'hit')}
  end(){const v=this.sc.reduce((a,b)=>a+b,0)/this.sc.length;this.q.push(v>=.85?3:v>=.5?2:1);this.ai++;this.st='pause';this.t=0}
  finish(){this.st='show';this.t=0;this.stars=Math.max(1,Math.round(this.q.reduce((a,b)=>a+b,0)/this.q.length));Snd.sfx('win');if(this.stars===3)Dialog.quick(pick(PRAISE))}
  tapIng(k){if(this.st!=='ing')return;const n=this.need.filter(x=>x===k).length,h=this.have.filter(x=>x===k).length;if(h<n){this.have.push(k);Snd.sfx('pop',1+this.have.length*.12);this.pop.push({k,t:0,i:this.tray.indexOf(k)});if(this.have.length===this.need.length){this.st='pause';this.t=-.25}}else{this.sh[k]=G.t;Snd.sfx('no')}}
  down(x,y){this.px=x;this.py=y;this.hold=true;if(G.t<(this.lock||0))return;const a=this.st;
    if(a==='stir')this.ang=Math.atan2(y-470,x-560);
    if(a==='chop'&&this.k<this.n){const g=(this.k+1)/(this.n+1),d=Math.abs(this.pos-g)*(this.n+1);this.cut.push(this.pos);Snd.sfx('chop');this.rate(d<.3/this.z?1:d<.62?.6:.2);this.k++;Kitchen.p.burst(G.ox+360+this.pos*400,G.oy+450,6,'dot',['#fff','#ffe27a'],150);if(this.k>=this.n){this.st='wait';this.after=.6}}
    if(a==='flip'){const p=.5+.5*sin(this.t*this.sp*1.5),d=Math.abs(p-this.zp);this.rate(d<this.zw/2?1:d<this.zw?.6:.2);this.fl=G.t;Snd.sfx('sizzle');this.k++;this.zp=rnd(.25,.75);this.lock=G.t+.75;if(this.k>=this.n){this.st='wait';this.after=.9}}
    if(a==='bake'&&this.v>.25){const v=this.v;this.rate(v>.62&&v<.84?1:v>.5&&v<.93?.6:.2);Snd.sfx('ding');this.st='wait';this.after=1}
    if(a==='deco'&&this.k<this.n){const X=560+sin(this.t*this.sp)*250;this.drop.push({x:X,y:372,v:0});this.k++;this.lock=G.t+.35;Snd.sfx('shoot')}}
  move(x,y){if(this.st==='stir'&&this.hold){const a=Math.atan2(y-470,x-560);if(this.ang!=null){let d=a-this.ang;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;if(Math.abs(d)<1.4){this.sum+=Math.abs(d);this.sa=(this.sa||0)+d;if((this.snd=(this.snd||0)+Math.abs(d))>1.5){this.snd=0;Snd.sfx('stir')}}}this.ang=a}}
  up(){if(this.st==='pour'&&this.v>.05){const d=Math.abs(this.v-this.mark);this.rate(d<.055/this.z?1:d<.13/this.z?.6:.2);this.st='wait';this.after=.9}this.hold=false}
  upd(dt){this.t+=dt;for(const p of this.pop)p.t+=dt*2.2;this.pop=this.pop.filter(p=>p.t<1);const a=this.st;
    if(a==='pause'&&this.t>.55){if(this.ai<this.R.act.length)this.begin();else this.finish()}
    if(a==='show'&&this.t>1.35){this.st='x';this.cb(this.stars)}
    if(a==='wait'){this.after-=dt;if(this.after<=0)this.end()}
    if(a==='stir'){this.time+=dt;if(this.sum>=this.goal){this.sc=[this.time<14?1:this.time<24?.7:.4];this.msg={s:this.time<14?3:2,t:G.t};Snd.sfx('good');this.st='wait';this.after=.5}}
    if(a==='chop'&&this.k<this.n){this.pos+=this.sp*dt;const g=(this.k+1)/(this.n+1);if(this.pos>g+.62/(this.n+1)){this.cut.push(g);this.rate(.2);this.k++;if(this.k>=this.n){this.st='wait';this.after=.6}}}
    if(a==='bake'){this.v+=this.sp*dt;if(this.v>=1.06){this.v=1.06;this.rate(.2);this.st='wait';this.after=1}}
    if(a==='pour'&&this.hold){this.v+=this.sp*dt;if(Math.random()<dt*8)Snd.sfx('stir',1+this.v);if(this.v>=1){this.v=1;this.rate(.2);this.st='wait';this.after=.9;this.hold=false}}
    if(a==='deco'){for(const d of this.drop)if(!d.l){d.v+=1500*dt;d.y+=d.v*dt;if(d.y>474){d.l=1;d.y=474+rnd(-6,6);const e=Math.abs(d.x-560);this.rate(e<62/this.z?1:e<105/this.z?.6:.2);d.off=e>=105/this.z;if(d.off)d.y=540}}if(this.k>=this.n&&this.drop.every(d=>d.l)){this.st='wait';this.after=.7}}}
  draw(){const t=G.t;rr(20,342,984,330,30,'rgba(10,20,45,.3)',0);rr(20,336,984,330,30,'#fff4dc',4.5,'#8a5a3b');
    // Rezeptkarte
    rr(40,356,190,290,22,'#fff',4);put(dishSpr(this.d),135,430,1.05);const N=this.need.length,pr=40;this.need.forEach((k,i)=>{const X=135+(i-(N-1)/2)*(N>3?44:56),Y=N>3?560:556,h=this.have.filter((x,j)=>j<=99&&x===k).length>this.need.slice(0,i).filter(x=>x===k).length;rr(X-25,Y-25,50,50,12,h?'#c9f3ce':'#eef3fb',3);put(ingSpr(k),X,Y,N>3?.52:.6);if(h)at(X+16,Y+18,.4,.4,0,()=>{el(0,0,20,20,'#4fc963',4);ICON.ok()})});
    this.R.act.forEach((a,i)=>el(135+(i-(this.R.act.length-1)/2)*24,616,7,7,i<this.ai?'#4fc963':'#d6deeb',2.5));
    const a=this.st==='wait'?this.act:this.st;
    if(this.st==='ing'||this.st==='pause'&&this.ai===0){ // Zutaten antippen
      const n=this.tray.length,cols=n>5?Math.ceil(n/2):n,w=Math.min(140,720/cols);this.tray.forEach((k,i)=>{const r=Math.floor(i/cols),m=r?n-cols:cols,X=617+((i%cols)-(m-1)/2)*w,Y=n>5?430+r*140:500,q=this.sh[k]?sin(clamp((G.t-this.sh[k])*4,0,1)*Math.PI*4)*9:0,b=1+(this.pop.some(p=>p.k===k)?.2:0);at(X+q,Y,b,b,0,()=>{rr(-58,-55,116,116,22,'#c98644',4);rr(-52,-49,104,100,18,'#fff',0);put(ingSpr(k),0,0,1.32)});reg('ing_'+k,X-58,Y-58,116,120,()=>this.tapIng(k),4)});
      if(!G.save.cooked){const k=this.need.find((k,i)=>this.have.filter(x=>x===k).length<this.need.filter(x=>x===k).length);const i=this.tray.indexOf(k);if(i>=0){const r=Math.floor(i/cols),m=r?n-cols:cols;finger(617+((i%cols)-(m-1)/2)*w,(n>5?430+r*140:500)+10)}}}
    if(a==='stir'){const p=clamp(this.sum/this.goal,0,1),sa=this.sa||0;el(560,560,210,30,'rgba(0,0,0,.12)',0);path('M340 470 L322 470 M780 470 L798 470',null,18);el(560,500,222,118,'#6b7a99',5);el(560,470,214,104,'#4b5877',5);el(560,474,196,90,this.col(p),4);for(let i=0;i<9;i++){const q=i*TAU/9+sa,r=.45+.4*(i%3)/2;put(ingSpr(this.need[i%this.need.length]),560+cos(q)*180*r,474+sin(q)*78*r,.62*(1-.35*p),q)}
      for(let i=0;i<4;i++){c.beginPath();c.ellipse(560,474,46+i*42,20+i*19,0,sa+i,sa+i+1.6);ink(4,'rgba(255,255,255,.4)');c.stroke()}const X=560+cos(this.ang??t*2)*120,Y=474+sin(this.ang??t*2)*52;{const f=has('loeffel')?GOLD:'#c98644';limb([[X,Y],[X+46,Y-150]],13,f,4);el(X,Y,24,15,f)}
      rr(560-150,626,300,24,12,'#e3d6b8',3);if(p>.03)rr(560-147,629,294*p,18,9,'#5fd66f',0);if(this.sum<1.5&&this.st==='stir'){at(560+cos(t*3)*140,474+sin(t*3)*70,1.1,1.1,-.1,ICON.hand);}}
    if(a==='chop'){rr(330,410,460,170,24,'#d9a05b',5);rr(344,422,432,146,16,'#ebbd7e',0);c.save();const X0=360,X1=760;const cuts=this.cut;for(let i=0;i<=cuts.length;i++){const s0=i?X0+400*cuts[i-1]:X0-30,s1=i<cuts.length?X0+400*cuts[i]:X1+30;c.save();c.beginPath();c.rect(s0,380,s1-s0,240);c.clip();const o=(i-cuts.length/2)*5;for(let j=0;j<3;j++){const kk=this.need[j%Math.min(2,this.need.length)];at(428+j*132+o,495,2.15,2.15,0,()=>ING[kk]())}c.restore()}c.restore();
      for(let i=this.k;i<this.n;i++){const x=X0+400*(i+1)/(this.n+1),on=i===this.k;c.setLineDash([12,10]);line([[x,428],[x,564]],on?7:4,on?'#fff':'rgba(255,255,255,.6)');c.setLineDash([])}
      if(this.st==='chop'){const x=X0+400*this.pos;line([[x,404],[x,586]],6,'#ff4d5e');at(x,398,1,1,0,()=>{path('M-12 -56 L16 -56 L16 8 C4 8 -10 -8 -12 -20Z','#dfe7f3',4);rr(-10,-92,24,38,8,'#7a4423',4)})}}
    if(a==='flip'){const q=this.fl?clamp((G.t-this.fl)/.7,0,1):1;path('M700 520 L900 470',null,34);path('M700 520 L900 470',null,24,'#7a4423');el(560,530,190,72,'#39415c',5);el(560,522,168,58,'#59637f',0);const h=q<1?sin(q*Math.PI)*110:0;at(560,512-h,1,q<1?Math.max(.12,Math.abs(cos(q*Math.PI*2))):1,0,()=>{if(this.d==='maiskolben')for(const i of[-1,0,1])at(i*62,Math.abs(i)*-6,1.7,1.7,1.1,ING.mais);else if(this.d==='pilzpfanne')for(let i=0;i<6;i++)put(ingSpr('pilz'),cos(i*TAU/6)*80,sin(i*TAU/6)*24,.85);else if(this.d==='eibrot'){el(0,0,118,36,'#fff');el(0,-4,40,17,'#ffc02e')}else{el(0,0,122,36,'#d99a4a');el(0,-6,112,29,'#f6cf83',0)}});
      if(Math.random()<.2)Kitchen.p.add({x:G.ox+rnd(430,690),y:G.oy+500,vy:-60,r:rnd(3,7),col:'rgba(255,255,255,.7)',life:.7});
      const p=.5+.5*sin(this.t*this.sp*1.5);rr(300,372,520,40,20,'#e3d6b8',4);rr(300+520*(this.zp-this.zw/2),376,520*this.zw,32,12,'#5fd66f',0);if(this.st==='flip')path(`M${Math.round(300+520*p)} 408 L${Math.round(300+520*p)-17} 436 L${Math.round(300+520*p)+17} 436Z`,'#ff4d5e',4);line([[300+520*p,372],[300+520*p,410]],6,'#ff4d5e');for(let i=0;i<this.n;i++)star(860+0,384+i*34-6,12,i<this.k?'#ffc928':'#e3d6b8',3)}
    if(a==='bake'){const v=this.v;rr(350,356,420,282,26,'#ff6b6b',5);rr(384,396,352,176,18,'#2d2440',5);c.fillStyle=rg(560,560,220,`rgba(255,150,50,${.35+.4*v})`,'rgba(255,120,40,0)');c.fillRect(390,402,340,164);const br=v<.62?0:v<.84?0:clamp((v-.84)*3,0,.75);c.save();c.globalAlpha=.55+.45*clamp(v*1.6,0,1);at(560,480+sin(t*20)*(v>.84?2:0),1,1,0,()=>put(dishSpr(this.d),0,0,1.5));c.restore();if(v<.55){c.save();c.globalAlpha=.55*(1-v/.6);el(560,488,84,42,'#fffbe8',0);c.restore()}if(br){c.save();c.globalAlpha=br;el(560,488,88,46,'#2a1a14',0);c.restore();if(Math.random()<.4)Kitchen.p.add({x:G.ox+560+rnd(-80,80),y:G.oy+440,vy:-90,r:rnd(8,16),col:'rgba(80,70,80,.5)',life:1})}
      rr(400,590,320,30,15,'#fff',4);c.save();c.beginPath();c.roundRect(402,592,316,26,13);c.clip();c.fillStyle='#ffeebf';c.fillRect(400,590,320*.5/1.06,30);c.fillStyle='#ffd23f';c.fillRect(400+320*.5/1.06,590,320*.12/1.06,30);c.fillStyle='#5fd66f';c.fillRect(400+320*.62/1.06,590,320*.22/1.06,30);c.fillStyle='#ff9d3c';c.fillRect(400+320*.84/1.06,590,320*.09/1.06,30);c.fillStyle='#8a4a3a';c.fillRect(400+320*.93/1.06,590,60,30);c.restore();const x=400+320*v/1.06;path(`M${Math.round(x)} 612 L${Math.round(x)-14} 640 L${Math.round(x)+14} 640Z`,'#ff4d5e',4);
      if(this.st==='bake'&&v>.6&&v<.86)finger(560,470)}
    if(a==='pour'){const v=this.v,g=(k,f)=>path(k,f,5);c.save();const y1=632,y0=392,yy=lerp(y1,y0,v);c.beginPath();c.moveTo(470,y0);c.lineTo(650,y0);c.lineTo(628,y1);c.lineTo(492,y1);c.closePath();c.fillStyle='#eaf8ff';c.fill();c.clip();const gf=this.d==='bananenmilch'?'#ffefa6':'#ffe83b';c.fillStyle=gf;c.fillRect(440,yy,260,260);el(560,yy,110,8,'#fff8bf',0);for(let i=0;i<8;i++)el(500+i*17,y1-((t*60+i*37)%Math.max(10,y1-yy)),4,4,'rgba(255,255,255,.8)',0);c.restore();path('M470 392 L650 392 L628 632 L492 632Z',null,6);const my=lerp(y1,y0,this.mark);rr(450,my-12/this.z,220,24/this.z,8,'rgba(95,214,111,.55)',3,'#35a24a');
      if(this.hold&&this.st==='pour'){c.fillStyle=this.d==='bananenmilch'?'#ffefa6':'#ffe83b';c.fillRect(551,356,18,yy-356);line([[551,356],[551,yy]],3);line([[569,356],[569,yy]],3)}at(610,370,1,1,this.hold?-.5:0,()=>{path('M-40 -30 L40 -30 L50 40 L-50 40Z',this.d==='bananenmilch'?'#ffefa6':'#ffe83b',5);path('M50 -14 C84 -14 84 26 52 26',null,9)});if(!this.v)finger(560,520)}
    if(a==='deco'){const X=560+sin(this.t*this.sp)*250;el(560,574,120,30,'rgba(0,0,0,.12)',0);const done=this.drop.filter(d=>d.l&&!d.off).length;el(560,566,118,28,'#fff',4);el(560,562,84,17,'#e8eef8',0);c.save();c.globalAlpha=.25+.75*Math.min(1,done/this.n);put(dishSpr(this.d),560,this.d==='beereneis'?478:500,1.75);c.restore();const top=this.need;this.drop.forEach((d,i)=>{if(!d.l)put(ingSpr(top[i%top.length]),d.x,d.y,1.1);else if(d.off)put(ingSpr(top[i%top.length]),d.x,d.y+40,.9,1)});
      if(this.st==='deco'&&this.k<this.n){line([[300,360],[820,360]],5,'#c9b893');put(ingSpr(top[this.k%top.length]),X,372,1.25);c.setLineDash([6,12]);line([[X,410],[X,500]],4,'rgba(80,90,120,.35)');c.setLineDash([])}for(let i=0;i<this.n;i++)star(880,400+i*36,13,i<this.k?'#ffc928':'#e3d6b8',3)}
    if(this.st==='show'){const k=backOut(this.t*3);for(let i=0;i<12;i++)at(617,480,1,1,t*.5+i*TAU/12,()=>path('M0 0 L-24 -170 L24 -170Z','rgba(255,210,63,.4)',0));put(dishSpr(this.d),617,470,1.9*k);for(let i=0;i<3;i++){star(617+(i-1)*84,614,32,'#e6d9bd',4);if(i<this.stars)star(617+(i-1)*84,614,32*backOut((this.t-.15-i*.16)*4),'#ffc928',4)}}
    if(this.msg&&G.t-this.msg.t<.8&&this.st!=='show'){const q=(G.t-this.msg.t)/.8,k=backOut(q*3);for(let i=0;i<3;i++)star(560+(i-1)*62,384-q*18,24*k,i<this.msg.s?'#ffc928':'#d9cfb8',4)}
  }
  col(p){const C={suppe:['#ffd9b0','#ff5a45'],spaghetti:['#ffe9b8','#ff6b4a'],kaesenudeln:['#fff3c8','#ffd23f'],pfannkuchen:['#fff8e6','#f6d58c'],waffeln:['#fff8e6','#f2c469'],gemuesereis:['#fff','#ffe9b0'],chili:['#ff9d6b','#c22f1f'],schokokuchen:['#fff3e0','#7a4423'],torte:['#fff8f0','#ffb9cb']}[this.d]||['#fff3d6','#ffc56b'];const h=s=>[1,3,5].map(i=>parseInt((s.length===4?s.replace(/([0-9a-f])/gi,'$1$1'):s).slice(i,i+2),16));const a=h(C[0]),b=h(C[1]);return`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],p))).join()})`}
}
