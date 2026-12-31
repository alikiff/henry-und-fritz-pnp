// Ton: selbst komponierte Musik (live erzeugt), Geräusche und Vorlesestimmen
'use strict';
const Snd={
  ac:null,voices:null,buf:new Map(),cur:null,theme:null,want:null,step:0,nextT:0,on:true,mus:true,talkEnd:0,talking:0,
  init(){
    if(this.ac)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
    const a=this.ac=new A();
    this.out=a.createDynamicsCompressor();this.out.threshold.value=-14;this.out.ratio.value=5;this.out.connect(a.destination);
    this.mg=a.createGain();this.mg.gain.value=.30;this.mg.connect(this.out);
    this.sg=a.createGain();this.sg.gain.value=.5;this.sg.connect(this.out);
    this.vg=a.createGain();this.vg.gain.value=1.25;this.vg.connect(this.out);
    this.an=a.createAnalyser();this.an.fftSize=512;this.vg.connect(this.an);this.ad=new Uint8Array(256);
    const n=a.sampleRate*1.5|0,b=a.createBuffer(2,n,a.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8)}
    const cv=a.createConvolver();cv.buffer=b;const wet=a.createGain();wet.gain.value=.28;this.rv=a.createGain();this.rv.connect(cv);cv.connect(wet);wet.connect(this.mg);
    const nb=this.nb=a.createBuffer(1,a.sampleRate,a.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
    setInterval(()=>this.tick(),60);
  },
  unlock(){if(G.headless)return;this.init();if(this.ac&&this.ac.state!=='running'&&!document.hidden)this.ac.resume().catch(()=>{})},
  hidden(h){if(!this.ac)return;if(h)this.ac.suspend().catch(()=>{});else this.ac.resume().catch(()=>{})},
  // ---- Stimme ----
  async load(){try{const r=await(window.VOICES?window.VOICES:Promise.all(['stimmen-1.json','stimmen-2.json','stimmen-3.json'].map(f=>fetch(f).then(r=>r.json()).catch(()=>({})))).then(p=>Object.assign({},...p)));this.voices=r}catch(e){this.voices={}}},
  dur(id){const v=this.voices&&this.voices[id];return v?v.d/(VOICE[LINES[id][0]]||VOICE.o).r:clamp((LINES[id]?LINES[id][1].length:20)*.065,1,7)},
  async say(id){
    this.shut();const v=this.voices&&this.voices[id];const d=this.dur(id);this.talkEnd=G.t+d;this.sayId=id;
    if(!v||!this.ac||!this.on)return;
    try{let b=this.buf.get(id);if(!b){const s=atob(v.a),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);b=await new Promise((ok,no)=>this.ac.decodeAudioData(u.buffer,ok,no));this.buf.set(id,b);if(this.buf.size>40)this.buf.delete(this.buf.keys().next().value)}
      if(this.sayId!==id)return;const s=this.ac.createBufferSource();s.buffer=b;s.playbackRate.value=(VOICE[LINES[id][0]]||VOICE.o).r;s.connect(this.vg);s.start();this.cur=s;this.talkEnd=G.t+d;
      this.mg.gain.cancelScheduledValues(0);this.mg.gain.setTargetAtTime(this.mus?.12:0,this.ac.currentTime,.08);
      s.onended=()=>{if(this.cur===s){this.cur=null;this.mg.gain.setTargetAtTime(this.mus?.30:0,this.ac.currentTime,.3)}}}catch(e){}
  },
  shut(){this.sayId=null;this.talkEnd=0;if(this.cur){try{this.cur.stop()}catch(e){}this.cur=null;if(this.ac)this.mg.gain.setTargetAtTime(this.mus?.30:0,this.ac.currentTime,.3)}},
  level(){ // Mundbewegung 0..1
    if(G.t>=this.talkEnd)return 0;if(this.cur&&this.an){this.an.getByteTimeDomainData(this.ad);let m=0;for(let i=0;i<256;i+=4)m=Math.max(m,Math.abs(this.ad[i]-128));return clamp(m/45,0,1)}
    return Math.abs(sin(G.t*13))*.8},
  // ---- Klangbausteine ----
  tone(f,t,d,{type='sine',v=.2,to,a=.005,dest,rel}={}){const o=this.ac.createOscillator(),g=this.ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dest||this.sg);o.start(t);o.stop(t+d+.02);return g},
  noise(t,d,{v=.2,f=1200,q=1,to,type='bandpass',dest}={}){const s=this.ac.createBufferSource(),b=this.ac.createBiquadFilter(),g=this.ac.createGain();s.buffer=this.nb;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(dest||this.sg);s.start(t,Math.random()*.8);s.stop(t+d+.02)},
  sfx(n,p=1){
    if(!this.ac||this.ac.state!=='running'||!this.on)return;const t=this.ac.currentTime,T=(f,dt,d,o)=>this.tone(f*p,t+dt,d,o),N=(dt,d,o)=>this.noise(t+dt,d,o);
    switch(n){
      case'tap':T(520,0,.09,{to:760,v:.16});break;
      case'shoot':T(300,0,.18,{to:900,v:.22});N(0,.12,{f:900,v:.08});break;
      case'pop':T(700,0,.1,{to:1500,v:.25});N(0,.05,{f:3000,v:.15});break;
      case'hit':T(420,0,.12,{to:260,v:.22,type:'triangle'});break;
      case'trap':T(500,0,.12,{to:900,v:.2});T(800,.09,.18,{to:1300,v:.2});break;
      case'get':T(784,0,.12,{v:.2,type:'triangle'});T(1175,.08,.22,{v:.2,type:'triangle'});break;
      case'coin':T(1319,0,.08,{v:.14,type:'square'});T(1760,.06,.25,{v:.12,type:'square'});break;
      case'splash':N(0,.7,{f:900,to:300,v:.5,q:.6});N(.05,.4,{f:2500,v:.2});break;
      case'ouch':T(400,0,.25,{to:150,v:.25,type:'sawtooth'});break;
      case'zap':for(let i=0;i<4;i++)T(900+i*200,i*.04,.05,{type:'square',v:.1});break;
      case'chop':N(0,.06,{f:2200,v:.4,q:2});T(180,0,.08,{v:.3,to:90});break;
      case'sizzle':N(0,.6,{f:5000,v:.14,q:.7,type:'highpass'});break;
      case'stir':T(330+Math.random()*80,0,.1,{v:.07,to:420});break;
      case'ding':T(1568,0,.6,{v:.2});T(3136,0,.4,{v:.07});break;
      case'good':[523,659,784].forEach((f,i)=>T(f,i*.07,.22,{type:'triangle',v:.2}));break;
      case'win':[523,659,784,1047,784,1047,1319].forEach((f,i)=>T(f,i*.09,.3,{type:'triangle',v:.2}));break;
      case'fan':[[392,0],[523,.14],[659,.28],[784,.42],[659,.6],[784,.72]].forEach(([f,d],i)=>{T(f,d,i===5?1:.22,{type:'square',v:.08});T(f*1.5,d,i===5?1:.22,{type:'triangle',v:.1});T(f/2,d,.3,{type:'triangle',v:.15})});break;
      case'no':T(240,0,.12,{v:.16,type:'triangle'});T(200,.12,.18,{v:.16,type:'triangle'});break;
      case'buy':T(880,0,.1,{v:.13,type:'square'});T(1320,.08,.1,{v:.13,type:'square'});N(.18,.15,{f:6000,v:.12,type:'highpass'});T(1760,.18,.4,{v:.13,type:'square'});break;
      case'tick':T(1200,0,.03,{v:.12,type:'square'});break;
      case'bell':T(659,0,1.1,{v:.24});T(1318,0,.7,{v:.1});T(1977,0,.4,{v:.05});break;
      case'air':for(let i=0;i<5;i++)T(400+i*120,i*.05,.1,{v:.13,to:700+i*120});break;
      case'door':T(300,0,.1,{to:200,v:.2,type:'triangle'});T(420,.1,.15,{v:.15,type:'triangle'});break;
      case'yawn':T(330,0,.9,{to:140,v:.14,type:'sawtooth',a:.2});break;
      case'laugh':for(let i=0;i<5;i++)T(520-i*25,i*.11,.09,{to:700,v:.16,type:'triangle'});break;
      case'step':N(0,.04,{f:700,v:.06});break;
      case'ink':N(0,.35,{f:500,to:200,v:.3});break;
      case'sleep':[784,659,523,392].forEach((f,i)=>T(f,i*.22,.5,{v:.16}));break;
    }
  },
  setTheme(n){this.want=n},
  music(on){this.mus=on;if(this.ac)this.mg.gain.setTargetAtTime(on?.30:0,this.ac.currentTime,.1)},
  // ---- Musik ----
  inst(k,m,t,d,v=1){const f=440*Math.pow(2,(m-69)/12),a=this.ac;
    if(k==='pluck'){this.tone(f,t,Math.min(.55,d*1.6),{type:'triangle',v:.17*v,dest:this.mg});this.tone(f*2,t,.12,{v:.05*v,dest:this.mg})}
    else if(k==='bell'){const g=this.tone(f,t,1.1,{v:.15*v,dest:this.mg});g.connect(this.rv);this.tone(f*3.01,t,.35,{v:.035*v,dest:this.mg})}
    else if(k==='mar'){const g=this.tone(f,t,.4,{v:.18*v,dest:this.mg});g.connect(this.rv);this.tone(f*4,t,.07,{v:.05*v,dest:this.mg})}
    else if(k==='bass')this.tone(f,t,Math.max(.25,d*.95),{type:'triangle',v:.3*v,dest:this.mg,a:.01});
    else if(k==='lead'||k==='flute'||k==='acc'){const o=a.createOscillator(),g=a.createGain(),l=a.createBiquadFilter(),vb=a.createOscillator(),vg=a.createGain();o.type=k==='flute'?'triangle':k==='acc'?'sawtooth':'square';o.frequency.value=f;vb.frequency.value=5.5;vg.gain.value=f*.006;vb.connect(vg);vg.connect(o.frequency);l.type='lowpass';l.frequency.value=k==='flute'?2600:1700;const V=(k==='flute'?.17:k==='acc'?.075:.065)*v;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(V,t+.03);g.gain.setValueAtTime(V*.8,t+Math.max(.04,d*.8));g.gain.linearRampToValueAtTime(0,t+d);o.connect(l);l.connect(g);g.connect(this.mg);g.connect(this.rv);o.start(t);vb.start(t);o.stop(t+d+.02);vb.stop(t+d+.02)}
    else if(k==='pad'){const l=a.createBiquadFilter(),g=a.createGain();l.type='lowpass';l.frequency.value=700;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045*v,t+d*.35);g.gain.linearRampToValueAtTime(0,t+d*1.15);for(const q of[-4,5]){const o=a.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=q;o.connect(l);o.start(t);o.stop(t+d*1.2)}l.connect(g);g.connect(this.mg);g.connect(this.rv)}
    else if(k==='kick')this.tone(130,t,.16,{to:45,v:.4*v,dest:this.mg});
    else if(k==='hat')this.noise(t,.04,{f:8000,type:'highpass',v:.07*v,dest:this.mg});
    else if(k==='snap')this.noise(t,.09,{f:1900,v:.16*v,q:1.5,dest:this.mg});
  },
  tick(){
    const a=this.ac;if(!a||a.state!=='running')return;
    if(this.want!==this.theme){this.theme=this.want;this.step=0;this.nextT=a.currentTime+.12;this.lead=null}
    const T=TUNES[this.theme];if(!T||!this.mus)return;
    if(this.nextT<a.currentTime-.5)this.nextT=a.currentTime+.05;
    while(this.nextT<a.currentTime+.22){this.play16(T,this.step,this.nextT);const s16=60/T.bpm/4,sw=T.swing&&this.step%4===2?0:0;this.nextT+=s16*(T.swing?(Math.floor(this.step/2)%2?.68:1.32):1);this.step++}
  },
  play16(T,s,t){
    const bar=Math.floor(s/16)%T.ch.length,i=s%16,ch=T.ch[bar],s16=60/T.bpm/4;
    if(T.bass){const b=T.bass[i];if(b!=null&&b!=='.'){const n=b==='R'?ch[0]:b==='5'?ch[0]+7:b==='3'?ch[1]-12+12*0:b==='8'?ch[0]+12:ch[0]-1;this.inst('bass',n-12*(n>52?1:0),t,s16*3)}}
    if(T.arp&&T.arp[i]!=='.'&&T.arp[i]!=null){const k=+T.arp[i];const n=ch[k%ch.length]+12*(1+Math.floor(k/ch.length));this.inst(T.ai||'pluck',n,t,s16*2,.8)}
    if(T.strum&&T.strum[i]==='x')ch.forEach((n,q)=>this.inst('pluck',n+12,t+q*.012,s16*2,.55));
    if(T.pad&&i===0)ch.forEach(n=>this.inst('pad',n+12,t,s16*16));
    if(T.kick&&T.kick[i]==='x')this.inst('kick',0,t);if(T.hat&&T.hat[i]==='x')this.inst('hat',0,t);if(T.snap&&T.snap[i]==='x')this.inst('snap',0,t);
    if(!T._m){T._m=T.mel.map(m=>{const o={};let p=0;for(const w of m.split(' ')){const[n,l]=w.split(':');if(n!=='-')o[p]=[+n,+l];p+=+l}o.len=p;return o})}
    const len=T._m[0].len,mel=T._m[Math.floor(s/len)%T._m.length],e=mel[s%len];if(e)this.inst(T.li,e[0],t,e[1]*s16*.95);
  }
};
// Akkorde als MIDI-Noten; Melodien als "Note:Länge" in Sechzehnteln, "-" = Pause
const CH={C:[48,52,55],G:[43,47,50],Am:[45,48,52],F:[41,45,48],Em:[40,43,47],Dm:[38,41,45],D:[38,42,45],Bb:[46,50,53],Gm:[43,46,50],E7:[40,44,50],A7:[45,49,55],Dm7:[38,45,48],G7:[43,47,53],C6:[48,52,57],Eb:[39,43,46],B:[47,51,54],Fm:[41,44,48],Bm:[47,50,54],A:[45,49,52]};
const K=(...a)=>a.map(x=>CH[x]);
const TUNES={
  hub:{bpm:104,ch:K('C','G','Am','F','C','F','G','C'),strum:'x..x..x.x..x..x.',bass:'R.....5.R.....5.',hat:'..x...x...x...x.',kick:'x.......x.......',li:'flute',mel:[
    '67:4 72:4 76:4 74:2 72:2 71:6 67:2 -:8 69:4 72:4 76:4 72:4 69:8 -:8 67:4 72:4 76:4 79:4 77:6 74:2 72:8 74:4 71:4 67:4 71:4 72:12 -:4',
    '76:4 74:2 72:2 74:4 67:4 71:4 74:4 71:8 72:4 76:4 81:4 76:4 77:8 -:8 79:4 76:4 72:4 76:4 81:4 77:4 72:8 74:4 76:2 74:2 71:4 74:4 72:12 -:4']},
  dive:{bpm:76,ch:K('F','Am','Bb','C','F','Dm','Gm','C'),pad:1,arp:'0.2.4.2.5.4.2.1.',ai:'mar',bass:'R.......5.......',li:'bell',mel:[
    '-:16 72:4 76:8 -:4 74:4 77:8 74:4 72:12 -:4 69:8 72:4 77:4 76:4 74:4 69:8 70:4 74:4 79:8 76:12 -:4',
    '81:8 79:4 77:4 76:8 72:8 74:4 77:4 82:8 79:12 -:4 -:16 77:4 74:4 69:8 70:4 72:4 74:8 72:12 -:4']},
  deep:{bpm:70,ch:K('Dm','Bb','F','C','Dm','Gm','Bb','A'),pad:1,arp:'0...4...2...5...',ai:'bell',bass:'R...............',li:'bell',mel:[
    '69:8 74:8 -:16 72:8 77:8 76:12 -:4 74:8 81:8 79:8 74:8 77:8 70:8 73:12 -:4','-:16 82:8 81:8 -:16 79:8 76:8 -:16 74:8 70:8 74:8 77:8 76:12 -:4']},
  kitchen:{bpm:126,ch:K('G','G','C','D','G','Em','C','D'),strum:'..x...x...x...x.',bass:'R...5...R...5...',kick:'x.......x.......',snap:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',li:'acc',mel:[
    '74:2 -:2 74:2 76:2 74:4 71:4 74:2 -:2 79:4 74:8 76:2 -:2 76:2 78:2 76:4 72:4 78:4 76:4 74:8 71:2 74:2 79:4 78:4 74:4 76:4 71:4 67:8 72:4 76:4 79:4 76:4 78:4 81:4 74:8',
    '79:4 79:2 81:2 83:4 79:4 74:8 -:8 76:4 79:2 76:2 72:4 76:4 74:4 78:4 81:8 83:4 81:4 79:4 74:4 76:8 71:8 72:2 74:2 76:4 72:4 76:4 78:8 74:8']},
  casino:{bpm:132,swing:1,ch:K('C6','A7','Dm7','G7','C6','A7','Dm7','G7'),bass:'R...3...5...3...',strum:'....x.......x...',hat:'x...x.x.x...x.x.',snap:'....x.......x...',li:'lead',mel:[
    '76:4 -:2 79:2 81:4 79:4 73:4 -:4 76:4 69:4 74:4 77:2 74:2 69:8 71:4 -:2 74:2 77:4 74:4 76:2 75:2 76:4 72:4 67:4 69:8 -:8 74:4 72:2 74:2 77:4 81:4 79:12 -:4',
    '-:4 72:2 76:2 79:4 81:4 85:8 81:8 77:4 74:4 72:2 74:2 72:4 71:8 -:8 72:4 76:4 79:4 76:4 73:4 76:4 79:8 81:4 77:4 74:4 72:4 71:4 74:4 72:8']},
  boss:{bpm:138,ch:K('Am','F','G','Em','Am','F','G','E7'),bass:'R.R.8.R.R.R.8.5.',kick:'x...x...x...x...',hat:'..x...x...x...x.',snap:'....x.......x..x',arp:'0.2.1.2.0.2.1.2.',li:'lead',mel:[
    '69:4 72:2 76:2 81:4 76:4 77:4 76:2 74:2 72:8 74:4 71:4 74:4 79:4 76:12 -:4 81:4 79:2 76:2 72:4 76:4 77:4 81:4 77:8 79:4 74:4 71:4 74:4 76:4 80:4 76:8']},
  night:{bpm:72,ch:K('C','Em','F','C','Am','Em','F','G'),pad:1,arp:'0...2...4...2...',ai:'pluck',li:'bell',mel:['79:8 76:8 74:8 71:8 72:8 69:8 67:16 76:8 72:8 71:8 67:8 69:8 72:8 74:16','-:16 83:8 79:8 81:8 77:8 79:16 -:16 76:8 74:8 72:8 69:8 71:8 74:8']},
  fest:{bpm:120,ch:K('C','G','Am','F','C','F','G','C'),strum:'x..x..x.x..x..x.',bass:'R...5...R...5...',kick:'x...x...x...x...',snap:'....x.......x...',hat:'x.x.x.x.x.x.x.x.',arp:'....2.4.....4.2.',li:'acc',mel:[
    '72:4 76:4 79:4 76:4 74:4 71:4 67:8 72:4 76:4 81:4 79:4 77:8 -:8 84:4 79:4 76:4 79:4 81:4 77:4 72:8 74:4 76:2 77:2 79:4 83:4 84:12 -:4']}
};
