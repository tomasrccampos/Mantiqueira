/* Salvamento: 3 vagas neste aparelho e, quando dá, na conta da pessoa */
'use strict';
const Salvar={db:null,base:'',vagas:[null,null,null],ocup:{},fila:{},aoMudar:()=>{},
 chave:i=>'mantiqueira-'+(i+1),
 async zip(s,z){const st=new Blob([z?s:Uint8Array.from(atob(s),c=>c.charCodeAt(0))]).stream().pipeThrough(z?new CompressionStream('gzip'):new DecompressionStream('gzip'));const b=await new Response(st).arrayBuffer();return z?b64(new Uint8Array(b)):new TextDecoder().decode(b)},
 inicia(){for(let i=0;i<3;i++)try{const v=JSON.parse(localStorage.getItem(this.chave(i)));if(v&&v.z)this.vagas[i]=v}catch(e){}
  this.nuvem()},
 async nuvem(){try{const c=window.claude;if(!c?.use)return;const[db,us]=await Promise.all([c.use('db'),c.use('user')]);const id=await us?.id?.();if(!db||!id)return;this.base='data/users/'+id+'/mantiqueira';
   await Promise.all([0,1,2].map(async i=>{const s=await db.doc(this.base+(i+1)).get();if(s.exists){const v=s.data();if(typeof v.z==='string'&&(!this.vagas[i]||v.t>this.vagas[i].t)){this.vagas[i]={...v};this.local(i)}}}));
   this.db=db;this.aoMudar();for(let i=0;i<3;i++)if(this.vagas[i]?.so)this.sobe(i)}catch(e){}},
 local(i){try{localStorage.setItem(this.chave(i),JSON.stringify(this.vagas[i]));return true}catch(e){return false}},
 async grava(i,E){const meta={nome:E.nome,dia:E.dia,din:Math.round(E.din),modo:E.modo,reg:E.reg,t:Date.now()};let z,gz=1;const s=congela(E);try{z=await this.zip(s,1)}catch(e){z=s;gz=0}
  this.vagas[i]={...meta,z,gz,so:1};const ok=this.local(i);if(this.db){const n=await this.sobe(i);return n||ok}return ok},
 async sobe(i){if(this.ocup[i]){this.fila[i]=1;return true}this.ocup[i]=1;let ok=true;try{do{this.fila[i]=0;const{so,...v}=this.vagas[i];await this.db.doc(this.base+(i+1)).set(v);if(this.vagas[i].t===v.t){delete this.vagas[i].so;this.local(i)}}while(this.fila[i])}catch(e){ok=false}this.ocup[i]=0;return ok},
 async le(i){const v=this.vagas[i];return descongela(v.gz?await this.zip(v.z,0):v.z)}};
