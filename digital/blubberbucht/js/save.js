// Spielstand: lokal im Gerät und, wenn als Claude-Seite geöffnet, zusätzlich im Konto
'use strict';
const Save={
  KEY:'blubberbucht-ext.',slots:[null,null,null],db:null,base:null,ready:false,dbRead:false,
  fresh(){return{v:1,g:1,t:0,sec:0,ch:1,day:1,phase:'day',coins:0,shells:0,inv:{},up:{air:1,fin:1,gun:1,bag:1,seat:1},gear:{},hats:[],hat:'',pearls:0,prog:{},book:{},seen:{},gift:0,done:false,stars:0,x:{},cas:{day:0,n:0},cup:1,mine:{on:0,hacke:0,helm:0,luft:0,knall:0,gems:{},tre:{},won:{},day:{},runs:0},haus:{on:0,holz:0,metall:0,st:0,w:0,f:{},ab:{}},angel:{on:0,rute:0,koeder:0,eimer:0,day:0},rez:{},neu:'',neuD:0}},
  key(s){const d=this.fresh(),o=Object.assign(d,s);o.up=Object.assign(this.fresh().up,s.up||{});for(const k of['mine','haus','angel'])o[k]=Object.assign(this.fresh()[k],s[k]||{});return o},
  // linker Spielstand am 29.12.2026 auf Wunsch zurückgesetzt: alter, noch unbespielter Tag 1 (ohne Kennung g) zählt als leer, auch wenn ihn ein Gerät noch gespeichert hat
  weg(i,s){return i===0&&!s.g&&s.ch===1&&s.day===1&&s.phase==='day'&&!s.coins},
  local(i){try{const s=JSON.parse(localStorage.getItem(this.KEY+i));if(!s)return null;if(this.weg(i,s)){localStorage.removeItem(this.KEY+i);return null}return this.key(s)}catch(e){return null}},
  async init(){
    for(let i=0;i<3;i++)this.slots[i]=this.local(i);
    this.ready=true;
    if(!(window.claude&&window.claude.use)){this.dbRead=true;return}
    this.cloud='wait';
    const T=ms=>new Promise(r=>setTimeout(()=>r(undefined),ms));
    try{
      const db=await Promise.race([window.claude.use('db'),T(12000)]);if(!db){this.cloud='';return}
      let id=null;try{const u=await Promise.race([window.claude.use('user'),T(6000)]);if(u)id=await u.id()}catch(e){}
      if(!id){this.cloud='';return}
      const refs=[0,1,2].map(i=>db.doc('data/users/'+id+'/slot'+i));
      const sn=await Promise.race([Promise.all(refs.map(r=>r.get())),T(12000)]);if(!sn){this.cloud='';return}
      sn.forEach((q,i)=>{if(q.exists){const d=q.data();if(d&&d.json){const a=JSON.parse(d.json);if(this.weg(i,a))return;const o=this.key(a);const l=this.slots[i];if((!l||o.t>l.t)&&!(G.save&&G.slot===i)){this.slots[i]=o;this.putLocal(i,o)}}}});
      this.refs=refs;this.dbRead=true;this.cloud='ok';
      if(G.save)this.push();
    }catch(e){this.cloud=''}
  },
  putLocal(i,o){try{localStorage.setItem(this.KEY+i,JSON.stringify(o))}catch(e){}},
  now(){if(!G.save||G.headless)return;const s=G.save;s.t=Date.now();this.slots[G.slot]=s;this.putLocal(G.slot,s);this.push()},
  push(){if(!this.refs||!G.save)return;if(this.busy){this.again=true;return}
    this.busy=true;const i=G.slot,j=JSON.stringify(G.save);this.refs[i].set({json:j,t:G.save.t||0}).catch(()=>{}).then(()=>{this.busy=false;if(this.again){this.again=false;this.push()}})},
  flush(){if(G.save&&G.save.t)this.now()},
  put(i){const o=this.slots[i];if(!o)return;o.t=Date.now();this.putLocal(i,o);if(this.refs)this.refs[i].set({json:JSON.stringify(o),t:o.t}).catch(()=>{})},
  del(i){this.slots[i]=null;try{localStorage.removeItem(this.KEY+i)}catch(e){}if(this.refs)this.refs[i].delete().catch(()=>{})},
  code(i){const s=this.slots[i];return s?btoa(unescape(encodeURIComponent(JSON.stringify(s)))):''},
  fromCode(i,c){const o=this.key(JSON.parse(decodeURIComponent(escape(atob(c.trim())))));if(!o.ch||!o.up)throw 0;o.t=Date.now();this.slots[i]=o;this.putLocal(i,o);if(this.refs)this.refs[i].set({json:JSON.stringify(o),t:o.t}).catch(()=>{})}
};
