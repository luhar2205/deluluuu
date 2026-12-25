import {abre} from './pw.mjs';import fs from 'fs';const [b,c]=await abre({viewport:{width:1080,height:1400}});const p=await c.newPage();await p.goto('http://localhost:8850/est/');await p.waitForFunction('window.ok',null,{timeout:60000});let n=0;
const sv=u=>fs.writeFileSync(`cap/b${String(n++).padStart(2,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'));
const L=await p.evaluate(()=>{const P=PRONTAS.find(p=>p.id==='infantil');M.limpa();M.ambiente('sala');M.paleta(P.pal);M.cam.position.set(.7,1.75,8.6);return P.l.length});
sv(await p.evaluate(()=>M.foto(1080,1400)));
/* cada peça cai com mola: 4 quadros por peça */
for(let i=0;i<L;i++)for(const [y,s] of [[.5,.7],[-.0,1.1],[0,.96],[0,1]])sv(await p.evaluate(([i,y,s])=>{const P=PRONTAS.find(p=>p.id==='infantil'),[id,x,z,r=0,e=1,txt]=P.l[i];let it=window.__it;if(!it||it.k!==i){it=M.add(id,{x,z,r,s:e,...(txt?{txt}:{})},true);it.k=i;window.__it=it}M.todos();it.o.position.y+=y;it.o.scale.setScalar(it.s*s);return M.foto(1080,1400)},[i,y,s]));
for(const k of [1,5,10,2])sv(await p.evaluate(k=>{M.paleta(k);return M.foto(1080,1400)},k));
console.log(n);await b.close();
