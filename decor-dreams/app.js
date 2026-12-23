const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>(t=cl(t),t*t*(3-2*t)),fx=(p,a,b)=>es((p-a)/(b-a));
const mola=t=>t<=0?0:t>=1?1:1-Math.exp(-6.5*t)*Math.cos(9.5*t);
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,DB='decor-dreams',KB='decor-dreams-kids';
const TA='#BDA186',AR='#E7D8BD',CH='#CAA869',CF='#5A4334',MA='#F7F0E7';
const aviso=t=>{const a=$('#aviso');a.textContent=t;a.classList.add('v');clearTimeout(aviso.t);aviso.t=setTimeout(()=>a.classList.remove('v'),1600)};
$('#marca').innerHTML=D.v[DB].simbolo.cafe;$('#fs').innerHTML=D.v[DB].simbolo.branco;
$$('[data-v^="decor"]').forEach(f=>{if(f.tagName!=='FIGURE')return;const[b,n,c]=f.dataset.v.split(',');f.insertAdjacentHTML('afterbegin',D.v[b][n][c])});

/* ---- vídeos: carregam perto da tela, tocam quando aparecem */
const pe=innerWidth<innerHeight;
const vs=$$('video[data-h]');
function prep(v){if(v.src)return;v.src=pe?v.dataset.v:v.dataset.h}
const io=new IntersectionObserver(es_=>es_.forEach(e=>{const v=e.target;if(e.isIntersecting){prep(v);if(e.intersectionRatio>.45&&v.paused&&!v.ended&&!calmo)v.play().catch(()=>{})}else if(!v.paused)v.pause()}),{threshold:[0,.45,.7],rootMargin:'20% 0px'});
vs.forEach(v=>io.observe(v));if(calmo)vs.forEach(v=>v.controls=true);
$$('.ctl').forEach(c=>{const v=c.parentElement.querySelector('video'),s=$('[data-som]',c);s.onclick=()=>{v.muted=!v.muted;s.textContent=v.muted?'ligar o som':'desligar o som';if(!v.muted){v.currentTime=0;v.play()}};$('[data-dnv]',c).onclick=()=>{v.currentTime=0;v.play()}});

/* ---- símbolo montado na malha */
const geo=$('#geo');{
let g='';for(let i=0;i<=24;i++)g+=`<path class="g" d="M${i*100} 0V2000" stroke-width="${i%8?3:7}" pathLength="1"/>`;for(let i=0;i<=20;i++)g+=`<path class="g" d="M0 ${i*100}H2400" stroke-width="${i%5?3:7}" pathLength="1"/>`;
const cH=(a,b,y,t)=>`<path d="M${a} ${y}H${b}M${a} ${y-28}v56M${b} ${y-28}v56" class="c"/><text x="${(a+b)/2}" y="${y+118}" text-anchor="middle">${t}</text>`,cV=(x,a,b,t,l)=>`<path d="M${x} ${a}V${b}M${x-28} ${a}h56M${x-28} ${b}h56" class="c"/><text x="${x+(l?-50:50)}" y="${(a+b)/2+30}" text-anchor="${l?'end':'start'}">${t}</text>`;
geo.innerHTML=`<g id="ml">${g}</g><clipPath id="ch"><path d="M-3000 -3000H6000V2000H-3000Z"/></clipPath><g clip-path="url(#ch)"><g id="gp"><path d="${D.PIL}" fill="${TA}"/></g><path id="ga" d="M2100 2000V1500A1200 1200 0 0 0 900 300" fill="none" stroke="${AR}" stroke-width="600" pathLength="1" stroke-dasharray="1.001 1"/></g><g id="gb"><circle cx="1300" cy="1600" r="400" fill="${CH}"/></g>
<g class="c"><circle id="c1" class="c" cx="400" cy="400" r="400" pathLength="1" stroke-dasharray="1 1"/><path id="c2" class="c" d="M2400 1500A1500 1500 0 0 0 0 300M1800 1500A900 900 0 0 0 0 1500" pathLength="1" stroke-dasharray="1 1"/><circle id="c3" class="c" cx="1300" cy="1600" r="400" pathLength="1" stroke-dasharray="1 1"/></g>
<g id="d1">${cH(0,800,2110,8)}${cV(-110,0,2000,20,1)}</g><g id="d2">${cH(1800,2400,2110,6)}${cV(2510,0,1500,15)}${cV(2510,1500,2000,5)}</g><g id="d3">${cH(900,1700,2110,8)}${cH(800,900,2110,1)}${cH(1700,1800,2110,1)}</g>`}
const G=id=>geo.querySelector('#'+id),falas=(el,p)=>$$('.falas>div',el).forEach(d=>{const[a,b]=d.dataset.f.split(',').map(Number),o=Math.min(a<=0?1:fx(p,a,a+.035),b>1?1:1-fx(p,b-.035,b));d.style.opacity=o;d.style.visibility=o<.01?'hidden':'';d.style.translate=`0 ${(1-(a<=0?1:fx(p,a,a+.05)))*40-(b>1?0:fx(p,b-.05,b))*40}px`});
function monta(p){falas($('#monta'),p);
$$('#ml path',geo).forEach((l,i)=>{l.style.strokeDasharray='1 1';l.style.strokeDashoffset=1-fx(p,.03+(i%25)*.004,.12+(i%25)*.004)});
G('gp').setAttribute('transform',`translate(0 ${2150*(1-mola((p-.2)/.13))})`);
const a=fx(p,.38,.52);G('ga').style.strokeDashoffset=1-a+(a<=0?.002:0);G('ga').style.visibility=a<=0?'hidden':'';
const b=cl((p-.6)/.1),z=b<.55?1-(b/.55)**2:.22*(1-((b-.55)/.225-1)**2),zz=b>=1?0:Math.max(0,z);G('gb').setAttribute('transform',`translate(0 ${-3000*(b<.55?zz:zz*.5)})`);G('gb').style.visibility=p<.6?'hidden':'';
[['c1',.26],['c2',.46],['c3',.68]].forEach(([i,s])=>{G(i).style.strokeDashoffset=1-fx(p,s,s+.08);G(i).style.opacity=(p<s?0:1)*(1-.55*fx(p,.86,.95))});
[['d1',.29],['d2',.51],['d3',.71]].forEach(([i,s])=>G(i).style.opacity=fx(p,s,s+.05))}

/* ---- espaçamento */
{const k=$('#kern');k.innerHTML=D.area.map(a=>`<path class="a" d="${a}" transform="translate(0 -3)"/>`).join('')+D.nome.map(l=>`<path class="l" d="${l.d}"/>`).join('');
const T=['Aqui a distância entre as bordas é igual em todos os pares. O olho lê errado: “am” gruda e “re” abre um buraco.','Aqui o que se repete é a quantidade de branco, medida em 60 alturas da letra. Haste reta pede mais espaço que curva. Os pares “re” e “co” param antes, na distância mínima.'];
const f=e=>{$$('.regua button').forEach(b=>b.classList.toggle('on',b.dataset.e==e));$$('.l',k).forEach((l,i)=>l.style.transform=`translateX(${e==1?0:D.nome[i].dx}px)`);$$('.a',k).forEach(a=>a.style.opacity=e==1?.75:0);$('#kernt').textContent=T[e]};$$('.regua button').forEach(b=>b.onclick=()=>f(b.dataset.e));f(1)}
{const t=$('#tester'),u=()=>{t.style.fontSize=$('#tam').value*(innerWidth<820?.55:1)+'px';t.style.letterSpacing=$('#esp').value/1000+'em';t.style.fontWeight=$('#neg').checked?700:400;t.style.fontFeatureSettings=$('#ss').checked?'"ss01"':''};$$('.ajustes input').forEach(i=>i.oninput=u);u();t.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))})}

/* ---- atravessa o m */
const cv=$('#porta canvas'),cx=cv.getContext('2d'),P2=D.nome.map(l=>new Path2D(l.d));let W,H,R;
function tam(){R=Math.min(devicePixelRatio||1,2);W=innerWidth;H=cv.parentElement.clientHeight;cv.width=W*R;cv.height=H*R}
function vao(x,y,s,c){const w=37.5*s,b=Math.min(y+52*s,H*4),t=Math.max(y-65*s,-H*6);cx.beginPath();cx.moveTo(x-w,b);if(y-65*s<-H*6){cx.lineTo(x-w,-H*2);cx.lineTo(x+w,-H*2)}else cx.arc(x,t,w,Math.PI,0);cx.lineTo(x+w,b);cx.closePath();cx.fillStyle=c;cx.fill()}
const PORTAS=[CH,AR,'#F2D9C9','#F8BAC8','#FDDD69','#B9E7F3','#FFF6E4'];
function porta(p){if(!W)tam();falas($('#porta'),p);cx.setTransform(R,0,0,R,0,0);cx.fillStyle=MA;cx.fillRect(0,0,W,H);
const lw=Math.min(W*.78,1200),k=lw/D.w,ab=mola((p-.18)/.16)*1,z=cl((p-.34)/.62),zm=Math.exp(z*z*3.2+z*6.4*z),X0=(W-lw)/2,Y0=H/2+260*k,u=D.u*k,ux=X0+(D.mx+134.5*D.u)*k,uy=Y0+(797-49.5*D.u-797)*k,e=es(z/.45),px=mix(ux,W/2,e),py=mix(uy,H/2,e);
if(zm<160){cx.save();cx.translate(px,py);cx.scale(zm,zm);cx.translate(-ux,-uy);cx.translate(X0,Y0-797*k);cx.scale(k,k);
 if(ab>.02){cx.save();cx.translate(D.mx+9.5*D.u,797-9.5*D.u);cx.scale(D.u,D.u);const q=cl(ab),xm=mix(106.5,125,q),r=mix(26,37.5,q);cx.beginPath();cx.moveTo(xm-r,9.5);cx.lineTo(xm-r,mix(-60,-105,q));cx.arc(xm,mix(-60,-105,q),r,Math.PI,0);cx.lineTo(xm+r,9.5);cx.globalAlpha=q;cx.fillStyle=PORTAS[0];cx.fill();cx.restore()}
 cx.fillStyle=CF;D.nome.forEach((l,i)=>{cx.save();if(i>D.mi)cx.translate(30*D.u*ab,0);if(i!==D.mi||ab<.001)cx.fill(P2[i]);else{cx.translate(D.mx+9.5*D.u,797-9.5*D.u);cx.scale(D.u,D.u);cx.lineWidth=19;cx.lineCap=cx.lineJoin='round';cx.strokeStyle=CF;cx.beginPath();D.MN.forEach((a,j)=>{const b=D.MP[j],n=a.map((v,m)=>mix(v,b[m],ab));if(!j){cx.moveTo(n[0],n[1]);cx.lineTo(n[2],n[3])}else{cx.moveTo(n[0],n[1]);cx.bezierCurveTo(...n.slice(2,8));cx.bezierCurveTo(...n.slice(8,14));cx.lineTo(n[12],0)}});cx.stroke()}cx.restore()});cx.restore()}
else{cx.fillStyle=PORTAS[0];cx.fillRect(0,0,W,H)}
if(z>0)for(let i=1;i<7;i++){const s=u*zm*Math.pow(.56,i)*fx(z,i*.02,i*.02+.1);if(s>.02)vao(px,py,s,PORTAS[i])}}

/* ---- turma */
{const t=$('#turma'),K=['#F8BAC8','#FDDD69','#8FD6EA'];
const rosto=(r)=>`<g class="ro"><circle cx="${-r*.56}" cy="${r*.2}" r="${r*.11}" fill="#F28FA8" opacity=".55"/><circle cx="${r*.56}" cy="${r*.2}" r="${r*.11}" fill="#F28FA8" opacity=".55"/><g class="ol">${[-1,1].map(s=>`<g transform="translate(${s*r*.32} ${-r*.08})"><g class="pk"><circle r="${r*.1}" fill="${CF}"/><circle cx="${r*.03}" cy="${-r*.035}" r="${r*.032}" fill="#fff"/></g></g>`).join('')}<path class="bo" d="M${-r*.16} ${r*.22}Q0 ${r*.42} ${r*.16} ${r*.22}" fill="none" stroke="${CF}" stroke-width="${r*.065}" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
t.innerHTML=`<ellipse cx="1200" cy="2040" rx="1500" ry="70" fill="#FDDD69" opacity=".35"/><g data-p="0" data-c="400" data-m="400,620,330"><path d="${D.PIL}" fill="${K[0]}"/><g transform="translate(400 620)">${rosto(330)}</g></g><g data-p="1" data-c="2000" data-m="1748,652,320"><path d="${D.ARC}" fill="${K[1]}"/><g transform="translate(1748 652) rotate(45)">${rosto(320)}</g></g><g data-p="2" data-c="1300" data-m="1300,1600,400"><circle cx="1300" cy="1600" r="400" fill="${K[2]}"/><g transform="translate(1300 1600)">${rosto(400)}</g></g>`;
const ps=$$('[data-p]',t).map((g,i)=>({g,i,c:+g.dataset.c,m:g.dataset.m.split(',').map(Number),z:0,v:0,sq:0,sv:0,x:0,y:0}));let ativo=0,ult=0,mx=0,my=0,pisca=2;
const pula=p=>{if(p.z<=2){p.v=[3300,3100,4300][p.i];p.sv=-3}};ps.forEach(p=>{p.g.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&pula(p));p.g.addEventListener('click',()=>pula(p))});
addEventListener('pointermove',e=>{const r=t.getBoundingClientRect(),s=3000/r.width>3100/r.height?3000/r.width:3100/r.height;mx=(e.clientX-r.left-r.width/2)*s+1200;my=(e.clientY-r.top-r.height/2)*s+650},{passive:true});
function anda(a){if(!ativo)return;const dt=Math.min(.033,(a-ult)/1000||0);ult=a;const tp=a/1000;ps.forEach(p=>{if(p.z>0||p.v>0){p.z+=p.v*dt;p.v-=11500*dt;if(p.z<=0){p.z=0;const f=Math.abs(p.v);p.v=f>1700?f*.38:0;p.sv+=f*.0016}}
p.sv+=(-p.sq*420-p.sv*13)*dt;p.sq=cl(p.sq+p.sv*dt,-.25,.4);const s=1-p.sq,w=1+p.sq*.6;p.g.setAttribute('transform',`translate(${p.c} ${2000-p.z}) scale(${w} ${s}) translate(${-p.c} -2000)`);
const dx=mx-p.m[0],dy=my-(p.m[1]-p.z),d=Math.hypot(dx,dy)||1,q=Math.min(1,d/900);let ox=dx/d*q,oy=dy/d*q;if(p.i===1){[ox,oy]=[ox*.707+oy*.707,-ox*.707+oy*.707]}p.x+=(ox-p.x)*.1;p.y+=(oy-p.y)*.1;
$('.ol',p.g).setAttribute('transform',`translate(${p.x*p.m[2]*.13} ${p.y*p.m[2]*.13})`);const b=(tp+p.i*.7)%3.4<.12?.1:1;$$('.pk',p.g).forEach(e=>e.setAttribute('transform',`scale(1 ${b})`));$('.bo',p.g).setAttribute('fill',p.z>60?CF:'none');$('.bo',p.g).setAttribute('d',p.z>60?`M${-p.m[2]*.16} ${p.m[2]*.2}H${p.m[2]*.16}Q0 ${p.m[2]*.52} ${-p.m[2]*.16} ${p.m[2]*.2}Z`:`M${-p.m[2]*.16} ${p.m[2]*.22}Q0 ${p.m[2]*.42} ${p.m[2]*.16} ${p.m[2]*.22}`)});requestAnimationFrame(anda)}
new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!ativo){ativo=1;ult=performance.now();requestAnimationFrame(anda);if(!calmo)ps.forEach((p,i)=>setTimeout(()=>pula(p),350+i*170))}else if(!v)ativo=0},{threshold:.25}).observe(t)}

/* ---- versões */
{const C=[['cor','cor','bg'],['cafe','café','bg'],['preto','preto','#fff'],['branco','branco','fd'],['cor-nome-branco','cor no escuro',CF]],V=[['horizontal','horizontal, a principal'],['horizontal-sem-assinatura','sem assinatura'],['vertical','vertical'],['empilhada','empilhada'],['selo','selo'],['simbolo','símbolo']];let b=DB,c='cor';
$('#qc').innerHTML=C.map(x=>`<button data-c="${x[0]}">${x[1]}</button>`).join('');
const f=()=>{const k=b===KB,q=C.find(x=>x[0]===c),bg=q[2]==='bg'?(k?'#FFF6E4':MA):q[2]==='fd'?(k?'#8FD6EA':CH):q[2];$$('#qm button').forEach(e=>e.classList.toggle('on',e.dataset.b===b));$$('#qc button').forEach(e=>e.classList.toggle('on',e.dataset.c===c));
$('#vers').innerHTML=V.map(([n,t])=>`<figure style="background:${bg};${bg==='#fff'?'box-shadow:inset 0 0 0 2px #EFE4D2':''};color:${bg===CF?MA:CF}">${D.v[b][n][c]}<figcaption>${t}</figcaption></figure>`).join('')};
$('#qm').onclick=e=>{if(e.target.dataset.b){b=e.target.dataset.b;f()}};$('#qc').onclick=e=>{if(e.target.dataset.c){c=e.target.dataset.c;f()}};f()}
/* ---- cores */
[['#cd',DB],['#ck',KB]].forEach(([s,b])=>{$(s).innerHTML=D.cor[b].map(c=>`<button style="background:${c.h};color:${c.h===CF?MA:CF}" data-h="${c.h}"><b>${c.n}<br><small style="font-weight:400;font-size:.7em">${c.p}</small></b><span>${c.h}<br>RGB ${c.r}<br>CMYK ${c.c}</span></button>`).join('');$(s).onclick=e=>{const q=e.target.closest('button');if(q)(navigator.clipboard?.writeText(q.dataset.h)||Promise.reject()).then(()=>aviso(q.dataset.h+' copiado'),()=>aviso(q.dataset.h))}});
/* ---- estampa */
{const c=$('#est'),x=c.getContext('2d');let kid=0,cel=[],m,n,li,w,h,an=0;const PA=[[[TA,CH,MA,'#D9C4A0',CF],[AR,MA,MA,'#DCC8A6']],[['#F8BAC8','#FDDD69','#8FD6EA','#fff','#F28FA8'],['#FFF6E4','#FDDD69','#F8BAC8','#B9E7F3','#fff']]],pp=new Path2D(D.PIL),pa=new Path2D(D.ARC),pb=new Path2D(D.BOL),rd=k=>Math.floor(Math.random()*k);
const nova=()=>{const[a,b]=PA[kid],bg=b[rd(b.length)],cs=a.filter(v=>v!==bg).sort(()=>Math.random()-.5);return{k:[0,0,1,2,3,4][rd(6)],bg,cs,r:rd(4),v:rd(4)}};
function med(){const r=Math.min(devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);m=Math.max(76,w/14);n=Math.ceil(w/m);li=Math.ceil(h/m);while(cel.length<n*li)cel.push(nova());des()}
function um(i){const q=cel[i],X=(i%n)*m,Y=Math.floor(i/n)*m;x.save();x.beginPath();x.rect(X,Y,m+.6,m+.6);x.clip();x.fillStyle=q.bg;x.fillRect(X,Y,m+1,m+1);x.translate(X+m/2,Y+m/2);x.rotate(q.v*Math.PI/2);const[A,B,C]=q.cs,o=m/2;x.fillStyle=A;
if(q.k===0){x.beginPath();x.moveTo(-o,-o);x.arc(-o,o,m,-Math.PI/2,0);x.lineTo(m*.1,o);x.arc(-o,o,m*.6,0,-Math.PI/2,true);x.fill();x.fillStyle=B;x.beginPath();x.arc(-m*.24,m*.24,m*.17,0,7);x.fill()}
else if(q.k===1){x.beginPath();x.arc(0,-m*.18,m*.24,Math.PI,0);x.lineTo(m*.24,o);x.lineTo(-m*.24,o);x.fill()}
else if(q.k===2){x.beginPath();x.arc(0,0,m*.34,0,7);x.fill()}
else if(q.k===3){const k=m*.7/2400;x.scale(k,k);x.translate(-1200,-1000);x.fill(pp);x.fillStyle=B;x.fill(pa);x.fillStyle=C;x.fill(pb)}
else{x.beginPath();x.arc(0,m*.28,m*.44,Math.PI,0);x.arc(0,m*.28,m*.26,0,Math.PI,true);x.fill();x.fillStyle=B;x.beginPath();x.arc(0,m*.28,m*.16,Math.PI,0);x.fill()}x.restore()}
function des(){for(let i=0;i<n*li;i++)um(i)}
function gira(ts){let t0=performance.now();cancelAnimationFrame(an);const de=cel.map(q=>q.v);(function f(a){let viva=0;for(const i of ts){const d=Math.hypot(i%n-ts.o%n,Math.floor(i/n)-Math.floor(ts.o/n))*28,t=(a-t0-d)/520;if(t<1.02)viva=1;if(t>0){cel[i].v=mix(de[i],cel[i].al,calmo?1:mola(cl(t)));um(i)}}if(viva)an=requestAnimationFrame(f);else for(const i of ts){cel[i].v=cel[i].al;um(i)}})(t0)}
const toca=(l,o)=>{l.o=o;l.forEach(i=>cel[i].al=Math.round(cel[i].v)+1);gira(l)};
c.onclick=e=>{const r=c.getBoundingClientRect(),i=Math.floor((e.clientY-r.top)/m)*n+Math.floor((e.clientX-r.left)/m);toca([...Array(n*li).keys()].filter(j=>Math.hypot(j%n-i%n,Math.floor(j/n)-Math.floor(i/n))<2.3),i)};
$('#emb').onclick=()=>{cel=[];med();toca([...Array(n*li).keys()],0)};$('#tro').onclick=e=>{kid=1-kid;e.target.textContent=kid?'ver na Decor':'ver na Kids';cel=[];med();toca([...Array(n*li).keys()],0)};
new ResizeObserver(med).observe(c)}
/* ---- instagram */
$('#perfis').innerHTML=[[DB,'decor dreams','Decoração de eventos','02-areia'],[KB,'decor dreams kids','Decoração de festas infantis','05-carinha']].map(([b,n,t,a])=>`<div class="perfil"><div class="t"><button class="av" data-b="${b}" data-a="${a}" aria-label="Trocar a foto de perfil">${D.av[b][a]}</button><div><b>${n}</b><br>${t}<br><small>toca na foto pra trocar</small></div></div><div class="ds">${D.ic[b].map(i=>`<div><i style="background:${i.bg}">${i.s}</i>${i.n}</div>`).join('')}</div></div>`).join('');
$$('.av').forEach(a=>a.onclick=()=>{const k=Object.keys(D.av[a.dataset.b]),i=(k.indexOf(a.dataset.a)+1)%k.length;a.dataset.a=k[i];a.innerHTML=D.av[a.dataset.b][k[i]]});
/* ---- fita */
{const L={[DB]:['01-papel-em-camadas:papel em camadas','04-bordado-no-linho:bordado no linho','05-relevo-seco:relevo seco','03-eco-do-arco:eco do arco','06-letreiro-de-pecas:letreiro de peças'],[KB]:['01-teatro-de-papel:teatro de papel','04-turma:turma com rostinho','05-giz-de-cera:giz de cera','03-confete:confete','06-letreiro-de-pecas:letreiro de peças colorido']},f=$('#fita'),o=[];for(let i=0;i<5;i++)for(const b in L){const[a,t]=L[b][i].split(':');o.push(`<img loading="lazy" src="i/${b}_${a}.webp" alt="Marca em ${t}" width="1200" height="900" draggable="false">`)}f.innerHTML=o.join('');
let d=0,x0,s0;f.onpointerdown=e=>{if(e.pointerType!=='mouse')return;d=1;x0=e.clientX;s0=f.scrollLeft;f.classList.add('ar');f.setPointerCapture(e.pointerId)};f.onpointermove=e=>{if(d)f.scrollLeft=s0-(e.clientX-x0)};f.onpointerup=f.onpointercancel=()=>{d=0;f.classList.remove('ar')}}
/* ---- filmes */
$('#gf').innerHTML=[[DB+'_portal','Decor Dreams, a porta do m'],[KB+'_portal','Kids, a porta do m'],[DB+'_encerramento','Decor Dreams, encerramento'],[KB+'_encerramento','Kids, encerramento'],[DB+'_loop','Decor Dreams, figurinha sem fundo',1],[KB+'_loop','Kids, figurinha sem fundo',1]].map(([n,t,q])=>`<figure class="${q?'q':''}"><video ${q?'loop':''} muted playsinline preload="none" tabindex="0" data-h="m/${n}${q?'':'_h'}.mp4?v=2" data-v="m/${n}${q?'':'_h'}.mp4?v=2" aria-label="${t}"></video><figcaption>${t}${q?'':'. Toca pra ouvir.'}</figcaption></figure>`).join('');
$$('#gf video').forEach(v=>{io.observe(v);if(v.loop)return;const t=()=>{prep(v);$$('video').forEach(o=>o!==v&&(o.muted=true));v.muted=false;v.currentTime=0;v.play()};v.onclick=t;v.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});

/* ---- rolagem */
const pinos=[[$('#monta'),monta],[$('#porta'),porta]],topo=$('.topo');let ys=0,pend=0;
function rola(){pend=0;const y=scrollY;pinos.forEach(([s,f])=>{const r=s.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)f(cl(-r.top/(r.height-innerHeight)))});
topo.classList.toggle('some',y>ys+2&&y>300);if(Math.abs(y-ys)>2)ys=y;const e=document.elementsFromPoint(innerWidth/2,60).find(n=>n.tagName==='SECTION');topo.classList.toggle('solido',y>300&&!!e&&!e.classList.contains('pino'));if(e)topo.style.setProperty('--bg',getComputedStyle(e).backgroundColor)}
addEventListener('scroll',()=>{if(!pend){pend=1;requestAnimationFrame(rola)}},{passive:true});addEventListener('resize',()=>{tam();rola()});tam();monta(0);porta(0);rola();
