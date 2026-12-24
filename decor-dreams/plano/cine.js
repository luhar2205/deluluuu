const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>(t=cl(t),t*t*(3-2*t)),fx=(p,a,b)=>es((p-a)/(b-a)),mola=t=>t<=0?0:t>=1?1:1-Math.exp(-6.2*t)*Math.cos(8.5*t);
const MAR='#F7F0E7',ARE='#E7D8BD',LIN='#BDA186',CHA='#CAA869',CAF='#5A4334',calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cel=()=>innerWidth<861;
if(!calmo&&matchMedia('(pointer:fine)').matches){try{const{default:L}=await import('../../vendor/lenis.mjs');const l=new L({lerp:.1,anchors:true});const f=t=>{l.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}catch{}}

/* ---------- respostas (as mesmas da outra página) ---------- */
let op={};try{op=JSON.parse(localStorage.ddideias||'{}')}catch{}
const RP=[['sim','é bem assim'],['muda','mais ou menos'],['nao','não é assim']],RI=[['sim','gostei'],['muda','mudaria'],['nao','não gosto']];
const PERG=[...GENTES,{id:'pfd',n:'Perfil novo da Decor'},{id:'pfk',n:'Perfil novo da Kids'},...IDEIAS.flatMap(x=>x[2])];
const opina=(id,q)=>{const r=op[id]||{};return `<div class="op ${r.r?'t':''}" role="group" aria-label="${q}"><b>${q}</b><div>${(id[0]=='g'?RP:RI).map(([v,t])=>`<button data-op="${id}" data-v="${v}" aria-pressed="${r.r==v}">${t}</button>`).join('')}</div><textarea data-tx="${id}" rows="2" aria-label="Quer contar por quê?" placeholder="Quer contar por quê?">${(r.t||'').replace(/</g,'&lt;')}</textarea></div>`};
const guarda=()=>{try{localStorage.ddideias=JSON.stringify(op)}catch{}conta()};
function conta(){const n=PERG.filter(x=>op[x.id]?.r).length;$('#quantas').textContent=n?`Você já respondeu ${n} de ${PERG.length}. Pode mandar assim mesmo.`:'Você ainda não marcou nada. Dá pra voltar e escolher, ou só escrever aqui.'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-op]');if(!b)return;const o=op[b.dataset.op]??={};o.r=o.r==b.dataset.v?'':b.dataset.v;$$(`[data-op="${b.dataset.op}"]`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==o.r));b.closest('.op').classList.toggle('t',!!o.r);guarda()});
document.addEventListener('input',e=>{const t=e.target.dataset?.tx;if(t){(op[t]??={}).t=e.target.value;guarda()}});
$('#sua').value=op.sua?.t||'';$('#sua').oninput=e=>{(op.sua??={}).t=e.target.value;guarda()};
$('#manda').onclick=()=>{const N=Object.fromEntries(RI),G=Object.fromEntries(RP),L=PERG.filter(x=>op[x.id]?.r||op[x.id]?.t?.trim()).map(x=>`*${x.n}*\n${[(x.id[0]=='g'?G:N)[op[x.id].r],op[x.id].t?.trim()].filter(Boolean).join('. ')}`);if(op.sua?.t?.trim())L.push(`*Minha ideia*\n${op.sua.t.trim()}`);if(!L.length){$('#quantas').textContent='Marca pelo menos uma coisa ou escreve aqui embaixo, aí eu monto a mensagem.';return}open('https://wa.me/?text='+encodeURIComponent('O que eu achei da proposta:\n\n'+L.join('\n\n')),'_blank','noopener')};

/* ---------- cena 1: do rabisco às cem bolinhas ---------- */
const FALAS=[
['ab','<h1>Franciana, a gente teve umas ideias.</h1><p>É uma proposta. Nada aqui tá decidido: quem decide é você.</p>'],
['','<h2>Essas são cem pessoas que te seguem</h2><p>Você tem 3.509 seguidores. Aqui, cada bolinha vale por trinta e cinco.</p>'],
['','<h2>Sete em cada dez moram pertinho</h2><p>São da Grande Vitória. Dá pra atender quase todo mundo que já te acompanha.</p>'],
['','<h2>A maioria é mulher de 25 a 44</h2><p>É a idade de quem casa e de quem faz festa de filho.</p>'],
['','<h2>Elas chegam às seis da tarde</h2><p>De segunda a sexta, na saída do trabalho. No sábado é meio-dia, e no domingo vai do almoço até as três.</p><small>É nessa hora que a gente quer postar.</small>'],
['','<h2>Quase tudo que elas veem é story</h2><p>Agora cada bolinha é uma visualização. O story conversa com quem já é de casa. O vídeo é que traz gente nova.</p>'],
['','<h2>E teve mês que você sumiu</h2><p>Foram 40 posts no ano inteiro. Outubro não teve nenhum.</p><small>Não é falta de talento, é falta de tempo. Por isso a ideia de gravar num dia só do mês.</small>'],
['','<h2>De cem que te veem, oito entram</h2><p>Elas abrem o seu perfil pra saber mais. As outras passam direto.</p>'],
['','<h2>E pra uma tocar no seu link, precisa de tudo isso</h2><p>Uma em cada 537 pessoas. É aqui que a gente quer mexer primeiro.</p><small>Números do seu Instagram e Facebook, lidos em 23 de dezembro. O caminho até o link é dos últimos 90 dias.</small>']];
const ini=$('#inicio'),NC=FALAS.length,fal=$('.falas',ini);fal.innerHTML=FALAS.map(f=>`<div class="${f[0]}">${f[1]}</div>`).join('');const fd=$$('.falas>div',ini);
const rg=$('#risco g');// o rabisco: painéis, arco, bola, mesa, bolo, flor e varal
rg.innerHTML=['M560 790H1540','M760 790V330A95 95 0 0 1 950 330V790','M975 235A430 430 0 0 1 1400 665V790H1230V665A255 255 0 0 0 975 410Z','M600 180Q900 290 1130 150T1560 170','M660 200l22 46 24-38M800 225l22 46 24-42M1230 142l20 48 26-40M1390 138l18 48 28-40','M1010 790V735H1190V790M1030 735V690H1170V735M1060 690V655H1140V690M1100 655v-28','M640 790q-14-90 6-150M646 690q-46-6-54-50 44 0 54 50M642 740q40-10 50-52-44 6-50 52','M646 640m-20-16a22 22 0 1 1 40 0 22 22 0 1 1-40 0','M1440 790V700M1500 790V700M1425 700H1515M1425 700V600Q1470 575 1515 600V700'].map(d=>`<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`).join('')+'<circle cx="1100" cy="545" r="82" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>';
const rp=[...rg.children];let nasce=calmo?1:0;
const cv=$('#gente'),cx=cv.getContext('2d');let W,H,D,V,bola0;
const N=537,hs=i=>{const s=Math.sin(i*127.1+11)*43758.5;return s-Math.floor(s)},PAL=[CHA,LIN,CAF,'#DCC8A6',CHA,'#A58A6C'];
const fil=(i,n,R,x,y,e=.9)=>{const a=i*2.39996,r=R*Math.sqrt((i+.5)/n);return[x+Math.cos(a)*r,y+Math.sin(a)*r,R/Math.sqrt(n)*e]};
const rgb=c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16));let ALVO=[],ROT=[];
function medir(){W=$('.palco',ini).clientWidth;H=$('.palco',ini).clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;const m=cel();V=m?{x:16,y:H*.37,w:W-32,h:H*.54}:{x:W*.43,y:H*.12,w:W*.51,h:H*.78};
const sv=$('#risco');sv.style.cssText=m?`left:-70vw;width:178vw;top:36%;height:58%`:'';
const c=[V.x+V.w/2,V.y+V.h/2],S=Math.min(V.w,V.h),R=S*.42,A=[];
A[1]=i=>[...fil(i,100,R,...c),PAL[i%6],1];A[0]=A[1];
// cidades
const CID=[['Vila Velha',29,'29%',.2,.66],['Vitória',18,'18%',.52,m?.33:.37],['Serra',10,'10%',.8,.12],['Cariacica',7,'7%',.14,.18],['Guarapari e Viana',4,'4%',.53,.86],['Outros lugares',32,'31%',.86,.62]],k=S*(m?.031:.034);let cum=0;const cm=CID.map(q=>{const o={ini:cum,...q};cum+=q[1];return o});
const pc=q=>[V.x+V.w*(m?mix(.12,.88,q[3]):q[3]),V.y+V.h*q[4]*.92];
A[2]=i=>{const q=cm.find(q=>i<q.ini+q[1])||cm[5];return[...fil(i-q.ini,q[1],k*Math.sqrt(q[1])*1.05,...pc(q)),q===cm[5]?ARE:PAL[i%6],1]};
ROT[2]=cm.map(q=>{const[x,y]=pc(q);return[q[0],x,y+k*Math.sqrt(q[1])*1.05+(m?18:28),q[2]]});
// mulheres
const x1=c[0]-S*(m?.17:.16),x2=c[0]+S*(m?.37:.44),ra=m?.31:.36,rb=m?.12:.15;A[3]=i=>i<66?[...fil(i,66,S*ra,x1,c[1]),CHA,1]:[...fil(i-66,34,S*rb,x2,c[1]+S*.2),ARE,1];ROT[3]=[['mulheres de 25 a 44 anos',x1,c[1]+S*ra+(m?20:34),'66 de cada 100'],['todo o resto',x2,c[1]+S*.35+(m?18:30),'34']];
// relógio
A[4]=i=>{const a=i/100*Math.PI*2-Math.PI/2,f=Math.abs(i-50)<=5;return[c[0]+Math.cos(a)*S*.42,c[1]+Math.sin(a)*S*.42,S*(f?.024-Math.abs(i-50)*.0012:.0085),f?CHA:LIN,1]};ROT[4]=[['',c[0],c[1]+S*.42+(m?26:44),'18h']];
// o que assistem
const lar=m?.27:.25,pw=S*lar,gx=S*.07,by=c[1]+S*.43,b=pw/5,COL=[[85,'Story'],[12,'Vídeo'],[3,'Foto']],px=j=>c[0]+(j-1)*(pw+gx);
A[5]=i=>{const j=i<85?0:i<97?1:2,n=i-[0,85,97][j];return[px(j)-pw/2+(n%5+.5)*b*.94+pw*.03,by-(Math.floor(n/5)+.5)*b*.94,b*.41,[CHA,CAF,LIN][j],1]};ROT[5]=COL.map((q,j)=>[q[1],px(j),by+(m?20:34),q[0]+'']);
// meses
const ME=[5,4,5,1,5,4,3,3,6,0,1,3],ML='jan fev mar abr mai jun jul ago set out nov dez'.split(' '),mw=V.w*.98/12,mr=Math.min(mw*.4,V.h*.06),mx=j=>V.x+V.w*.01+mw*(j+.5),my=c[1]+S*.3,MM=[];ME.forEach((n,j)=>{for(let q=0;q<n;q++)MM.push([j,q])});
A[6]=i=>i<40?[mx(MM[i][0]),my-mr-MM[i][1]*mr*2.12,mr,ME[MM[i][0]]<2?CAF:CHA,1]:[mx(i%12),my+S*.3,0,ARE,0];ROT[6]=ML.map((t,j)=>[t,mx(j),my+(m?20:32),'',ME[j]?0:mr]);
// oito entram
const dx=c[0]+S*.27,dw=S*.36;A[7]=i=>i<8?[dx-dw*.27+(i%3)*dw*.27,by-dw*.13-Math.floor(i/3)*dw*.27,dw*.12,CHA,1]:[...fil(i-8,92,S*.27,c[0]-S*.27,c[1]+S*.1),ARE,1];ROT[7]=[['no seu perfil',dx,by+(m?20:34),'8']];V.porta=[dx,by,dw,S*.62];
// 537
const nc=Math.round(Math.sqrt(537*V.w/V.h)),cw=V.w/nc,li=Math.ceil(537/nc),ch=Math.min(cw,V.h/li);A[8]=i=>{const p=i==0?Math.floor(li*.55)*nc+Math.floor(nc*.62):i<=Math.floor(li*.55)*nc+Math.floor(nc*.62)?i-1:i;return[V.x+(p%nc+.5)*cw,c[1]+(Math.floor(p/nc)-li/2+.5)*ch,ch*(i==0?1.15:.3),i==0?CHA:LIN,i==0?1:.75]};
ALVO=A.map(f=>{const o=[];for(let i=0;i<N;i++){if(i<100||f===A[8]){const v=f(i);v[3]=rgb(v[3]);o.push(v)}else o.push([c[0],c[1],0,rgb(LIN),0])}return o});V.c=c;V.R=R;V.S=S;
}
const arc=(x,y,r)=>{cx.beginPath();cx.arc(x,y,Math.max(0,r),0,7);cx.fill()};
const pain=(x,b,w,h)=>{cx.beginPath();cx.moveTo(x-w/2,b);cx.lineTo(x-w/2,b-h+w/2);cx.arc(x,b-h+w/2,w/2,Math.PI,0);cx.lineTo(x+w/2,b);cx.closePath()};
function multidao(p){const u=p*NC,k=Math.min(NC-1,Math.floor(u)),f=u-k;
fd.forEach((d,j)=>{const a=j?fx(u,j+.16,j+.34):1,b=j==NC-1?1:1-fx(u,j+(j?.9:.42),j+(j?1.04:.62)),o=a*b;d.style.opacity=o;d.style.visibility=o<.01?'hidden':'';d.style.transform=`translateY(${(1-a)*46-(1-b)*46}px)`});
$('.desce').style.opacity=1-fx(u,.05,.25);
const some=1-fx(u,.45,.8);$('#risco').style.opacity=some;rp.forEach((e,i)=>e.style.strokeDashoffset=1-es((nasce*1.9-i*.09)/1));
const F=[MAR,MAR,MAR,'#FBF5EC',ARE,MAR,'#FFFDF8',MAR,CAF];const f0=rgb(F[Math.max(0,k-1)]),f1=rgb(F[k]),ft=fx(f,.05,.35);const bg=f0.map((v,i)=>Math.round(mix(v,f1[i],ft)));$('.palco',ini).style.background=`rgb(${bg})`;const esc=k==8?ft:0;fd[8].style.color=esc>.5?'#fff':'';
cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,W,H);
if(k==0){const r=rp.at(-1).getBoundingClientRect(),o=$('.palco',ini).getBoundingClientRect(),x0=r.left+r.width/2-o.left,y0=r.top+r.height/2-o.top,r0=r.width/2*.96,c=es((nasce-.75)/.25)*1,m=fx(f,.35,.97);cx.fillStyle=CHA;arc(mix(x0,V.c[0],m),mix(y0,V.c[1],m)-Math.sin(m*Math.PI)*V.S*.12,mix(r0*mola(c),V.R*1.02,m));return}
const A=ALVO[k-1],B=ALVO[k],T=.5;
if(k==1&&f<.3){cx.globalAlpha=1-fx(f,.02,.2);cx.fillStyle=CHA;arc(V.c[0],V.c[1],V.R*1.02);cx.globalAlpha=1}
// peças fixas de cada cena
const viz=j=>j==k?fx(f,.18,.4):j==k-1?1-fx(f,0,.14):0;let v;
if((v=viz(5))>0){cx.globalAlpha=v;ROT[5].forEach((q,j)=>{cx.fillStyle=k==5||1?'#FFFFFF':'';pain(q[1],V.c[1]+V.S*.43+4,V.S*(cel()?.27:.25)+10,V.S*.92*mola(cl(v*1.1)));cx.fill()})}
if((v=viz(7))>0){const[x,b,w,h]=V.porta;cx.globalAlpha=v;cx.strokeStyle=CHA;cx.lineWidth=V.S*.06;pain(x,b+2,w+V.S*.07,h);cx.stroke()}
if((v=viz(4))>0){cx.globalAlpha=v;cx.strokeStyle=CAF;cx.lineCap='round';const g=mix(-2.2,0,es(v));cx.lineWidth=V.S*.018;cx.beginPath();cx.moveTo(...V.c);cx.lineTo(V.c[0]+Math.sin(Math.PI+g)*V.S*.2,V.c[1]-Math.cos(Math.PI+g)*V.S*.2);cx.stroke();cx.lineWidth=V.S*.011;cx.beginPath();cx.moveTo(...V.c);cx.lineTo(V.c[0]+Math.sin(g*6)*V.S*.32,V.c[1]-Math.cos(g*6)*V.S*.32);cx.stroke();cx.fillStyle=CHA;arc(...V.c,V.S*.024)}
for(let i=N-1;i>=0;i--){const a=A[i],b=B[i];if(!a[4]&&!b[4])continue;const at=k==1?0:hs(i)*.4,e=es((f/T-at)/(1-.4)),s=Math.sin(e*Math.PI)*V.S*.05*(hs(i+9)-.5)*2;let x=mix(a[0],b[0],e)+s,y=mix(a[1],b[1],e)-Math.abs(s)*1.2,r=mix(a[2],b[2],e);
 if(k==1){const q=mola(cl((f-.04)/.4));x=mix(V.c[0]+(b[0]-V.c[0])*.86,b[0],q);y=mix(V.c[1]+(b[1]-V.c[1])*.86,b[1],q);r=b[2]*mix(1.15,1,q)}
 if(k==7&&f>T&&i<8)y-=Math.abs(Math.sin(f*22+i*1.7))*V.S*.012*(1-fx(f,.8,1));if(k==8&&i==0)r*=1+.12*Math.sin(f*26);
 const al=mix(a[4],b[4],e);if(al<.01||r<.2)continue;cx.globalAlpha=al*(k==1?fx(f,0,.1):1);cx.fillStyle=`rgb(${a[3].map((v,j)=>Math.round(mix(v,b[3][j],e)))})`;arc(x,y,r)}
// legendas
cx.textAlign='center';const T1=cel()?14:17,T2=cel()?20:30;for(const j of[k-1,k]){const R=ROT[j];if(!R||!(v=viz(j)))continue;cx.globalAlpha=v;cx.fillStyle=CAF;R.forEach(q=>{let y=q[2];if(q[3]){cx.font=`700 ${T2}px Redonda`;cx.fillText(q[3],q[1],y+T2*.35);y+=T2*.62}if(q[0]){cx.font=`${T1}px Redonda`;cx.fillText(q[0],q[1],y+T1*.75)}if(q[4]){cx.setLineDash([5,6]);cx.lineWidth=2.5;cx.strokeStyle=CAF;cx.beginPath();cx.arc(q[1],V.c[1]+V.S*.3-q[4],q[4]-1,0,7);cx.stroke();cx.setLineDash([])}})}
cx.globalAlpha=1}

/* ---------- três sustos ---------- */
$('.susto>div').innerHTML=[
['Comentário engana','O post com mais comentário do ano não trouxe ninguém. O que mais trouxe gente quase não teve.','A gente olha quem salvou e quem chamou, não a curtida. O de março teve anúncio por trás.',['24','comentários na dica de dezembro. Trouxe 0 seguidores'],['70','seguidores no carrossel de casamento de março. Só 2 comentários']],
['Seguidor não é cliente','Olhamos dez perfis da região. Tem perfil enorme em que quase ninguém reage.','Você já tá no nível de quem trabalha igual. O que falta é aparecer mais.',['2','curtidas num post comum de um perfil com 21 mil seguidores'],['736','visualizações num vídeo comum seu, com 3,5 mil']],
['Anúncio rende quando pede conversa','O mesmo dinheiro rende muito ou nada. Depende do que a gente pede pra pessoa fazer.','Por isso a ideia é: primeiro o vídeo prova que presta, depois vira anúncio.',['R$ 71','num post de junho. Ninguém chamou'],['R$ 3,64','por pessoa que chamou, num post de maio']]
].map(a=>`<article class="ve"><div><h3>${a[0]}</h3><p>${a[1]}</p><p style="margin-top:12px">${a[2]}</p></div><div>${[a[3],a[4]].map((f,i)=>`<figure class="${i?'f':''}"><b>${f[0]}</b><figcaption>${f[1]}</figcaption></figure>`).join('')}</div></article>`).join('');

/* ---------- pessoas ---------- */
const FP=['#E7D8BD','#F3DCD0','#FBE9B4','#DCC8A6'];
$('#gentes').innerHTML=GENTES.map((g,i)=>`<section class="pes" style="--bg:${FP[i]}"><div><h2>${g.n}</h2><p class="s">${g.s}</p><p>${g.vida}</p>${g.diz[0]?`<q>${g.diz[0]}</q>`:''}<dl><div><dt>O medo dela</dt><dd>${g.medo}</dd></div><div><dt>O que faz ela chamar</dt><dd>${g.chama}</dd></div></dl>${opina(g.id,'Você já atendeu alguém assim?')}</div><div class="ret"><img src="p/${g.img}.webp" alt="" loading="lazy"></div></section>`).join('');

/* ---------- celular ---------- */
const sim=q=>`<svg viewBox="0 0 2400 2000" aria-hidden="true"><path d="M0 2000V400A400 400 0 0 1 800 400V2000Z" fill="${q=='d'?LIN:'#F8BAC8'}"/><path d="M900 0A1500 1500 0 0 1 2400 1500V2000H1800V1500A900 900 0 0 0 900 600Z" fill="${q=='d'?ARE:'#FDDD69'}"/><circle cx="1300" cy="1600" r="400" fill="${q=='d'?CHA:'#7CCDE6'}"/></svg>`;
const PASS=[['Hoje é assim','Tenta falar o seu @ em voz alta. E olha o tanto de link: a pessoa quer te chamar e não sabe onde.'],['Um @ que dá pra falar','Decor Dreams Eventos. Sem ponto e sem risquinho.','A gente só descobre se tá livre na hora de trocar.'],['A bio responde três coisas','O que você faz, onde, e o que a pessoa faz agora. E o nome em negrito aparece na busca do Instagram.'],['Um botão só','Cai direto no seu WhatsApp, com a mensagem já escrita: “Vim pelo Instagram e queria um orçamento”.'],['Os destaques viram mosaico','O casal no altar, a coroa dos 15, as aspas de quem elogiou.'],['E a Kids ganha um perfil só dela','Assim a mãe não entra e dá de cara só com casamento.']];
const ig=$('#instagram');$('.passos',ig).innerHTML=PASS.map((x,i)=>`<div><h2>${x[0]}</h2><p>${x[1]}</p>${x[2]?`<small>${x[2]}</small>`:''}${i==4?opina('pfd','Ficou com a sua cara?'):i==5?opina('pfk','E esse aqui?'):''}</div>`).join('');
const GD=['casamento-5','anturio-1','quinze-2','seg2-1','releitura-5','seg1-3','pecas-1','filme-6','casamento-2'],GK=['mesa-6','soneca-5','voto-1','filmekids-2','mesa-1','n4-2','mesa-3','filmekids-6','soneca-2'];
let est=-1;function tela(s){if(s===est)return;const an=est;est=s;const q=s==5?'k':'d',I=INSTA[q],bio=PERFIL[q].bio,n=(c,j)=>(s==c||s==5)&&an!=-1?' troca'+(s==c&&s<5?' brilha':''):'';
$('.ftela').innerHTML=`<p class="ar${n(1)}">${s?I.arroba:'_decor.dreams_'}</p><div class="per"><div class="av${n(1)}">${s?sim(q):'<img src="../i/antiga.webp" alt="">'}</div><div class="${n(2)}">${s>1?`<b>${I.nome}</b>${bio.map(b=>`<span>${b}</span>`).join('')}`:'<b>Franciana Trancoso | Decoração de Eventos</b><span>6 anos transformando sonhos em celebrações inesquecíveis</span><span>•Casamentos • 15 anos •Corporativo</span><span>📍Grande Vitória | Interior -ES</span>'}</div></div><div class="li">${s>2?`<span class="z${n(3)}">Chamar no WhatsApp</span>`:'<span>WhatsApp</span><span>WhatsApp</span><span>Pétalas, na Shopee</span><span>Facebook</span>'}</div><div class="ds">${I.dest.slice(0,5).map((d,j)=>`<i>${s>3?`<img class="${an!=-1&&s>an||s==5?'troca':''}" style="--i:${j}" src="d/${d[0]}.webp" alt="">${d[1]}`:'<u></u>'}</i>`).join('')}</div><div class="gr">${(q=='d'?GD:GK).slice(0,cel()?6:9).map(g=>`<img src="p/${g}.webp" alt="">`).join('')}</div>`;
$('.cel').style.background=['#EEE7DC',MAR,MAR,MAR,ARE,'#FFF1C2'][s]}
const ande=(sec,n,p)=>{const u=p*n,k=Math.min(n-1,Math.floor(u));$$('.passos>div',sec).forEach((d,j)=>{const a=j?fx(u,j,j+.22):1,b=j==n-1?1:1-fx(u,j+.86,j+1);d.style.opacity=a*b;d.classList.toggle('v',a*b>.5);d.style.visibility=a*b<.01?'hidden':'';d.style.transform=`translateY(${(1-a)*40-(1-b)*40}px)`});return[k,u-k]};
$('.dest ul').innerHTML=[...INSTA.d.dest,...INSTA.k.dest].map((d,i)=>`<li style="--i:${i}"><img src="d/${d[0]}.webp" alt="" width="360" height="360"><b>${d[1]}</b><span>${d[2]}</span></li>`).join('');$('.dest').classList.add('ve');

/* ---------- google ---------- */
const go=$('#google'),BUS='decoradora de casamento em vila velha';$('.glogo').innerHTML=sim('d');
$('.passos',go).innerHTML=[['Quem escreve isso já quer contratar','No Instagram a pessoa passeia. No Google ela procura.'],['Agora você tá lá','O seu perfil existia vazio, aberto 24 horas, e ninguém via. Preenchemos tudo: serviços, fotos, cidades, horário e WhatsApp.','O desenho é nosso. As informações são as de verdade, de 24 de dezembro.'],['Só falta o que os clientes acham','Uma decoradora de Vitória que aparece nessa busca tem 78 avaliações. Você ainda não tem nenhuma de cliente.']].map(x=>`<div><h2>${x[0]}</h2><p>${x[1]}</p>${x[2]?`<small>${x[2]}</small>`:''}</div>`).join('');
$('.estr').innerHTML='<i></i>'.repeat(78);const estr=$$('.estr i');
$('.bilhete p').textContent=ZAPAV;$('.bilhete .cop').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(ZAPAV);b.textContent='copiado'}catch{b.textContent='segura o texto pra copiar'}setTimeout(()=>b.textContent='copiar a mensagem',1900)};
function google_(p){const u=p*3;ande(go,3,p);$('#dig').textContent=BUS.slice(0,Math.round(cl(u/.62+.12)*BUS.length));const m=mola(cl((u-.92)/.5));const g=$('.gcard');g.style.opacity=fx(u,.9,1.05);g.style.transform=`translateY(${(1-m)*Math.min(innerHeight*.5,340)}px) scale(${mix(.9,1,m)})`;const mob=cel();$('.busca').style.transform=`translateY(${-fx(u,2,2.3)*(mob?0:60)}px)`;estr.forEach((e,i)=>e.style.setProperty('--s',mola(cl((u-2.05-i*.006)/.3))))}

/* ---------- entra no olho ---------- */
const ol=$('#olho');$('.falas',ol).innerHTML='<div><h2>E se fosse uma história?</h2><p>Dessas que a gente para tudo pra ver o final.</p></div>';
$('svg',ol).innerHTML=`<g id="olg">${[610,990].map(x=>`<path d="M${x-150} 760V480A150 150 0 0 1 ${x+150} 480V760Z" fill="#fff" stroke="${CAF}" stroke-width="16"/>`).join('')}<g id="pup"><circle cx="610" cy="560" r="74" fill="${CAF}"/><circle cx="990" cy="560" r="74" fill="${CAF}"/><circle class="br" cx="636" cy="530" r="22" fill="#fff"/><circle class="br" cx="1016" cy="530" r="22" fill="#fff"/></g></g>`;
let mxo=0,myo=0;addEventListener('pointermove',e=>{mxo=(e.clientX/innerWidth-.5)*2;myo=(e.clientY/innerHeight-.5)*2;pede()},{passive:true});
function olho(p){const z=(cel()?.52:1)*Math.exp(cl((p-.38)/.55)**2*(cel()?4.4:3.6)),a=fx(p,.36,.5),px=mix(mxo*42,0,a),py=mix(myo*40,0,a);$('#pup').setAttribute('transform',`translate(${px} ${py})`);const cxx=mix(800,990,a),cy=mix(450,560,a);$('#olg').setAttribute('transform',`translate(${800} ${mix(450,450,a)}) scale(${z}) translate(${-cxx} ${-cy})`);$$('.br',ol).forEach(b=>b.style.opacity=1-fx(p,.5,.62));const f=$('.falas>div',ol);f.style.opacity=1-fx(p,.3,.42);f.style.transform=`translateY(${-fx(p,.3,.45)*60}px)`}
$$('[data-op-de]').forEach(d=>d.innerHTML=opina(d.dataset.opDe,d.dataset.q));
const tv=$('.tv'),vd=$('video',tv);$('.toca').onclick=()=>{tv.classList.add('t');vd.play()};vd.onplay=()=>tv.classList.add('t');new IntersectionObserver(e=>{if(!e[0].isIntersecting&&!vd.paused)vd.pause()},{threshold:.15}).observe(tv);

/* ---------- ideias em trilho ---------- */
const POSTC=v=>POSTS.find(p=>p.id==v)||POSTS.find(p=>p.q=='Me conta sua festa'),LI=IDEIAS.flatMap(([t,s,l])=>l.map(x=>({...x,g:t}))).filter(x=>x.id!='i3');
$('.trilho').innerHTML=LI.map(x=>`<article class="ide"><figure><img src="p/${x.v?POSTC(x.v).capa:x.img}.webp" alt="" loading="lazy"></figure><div><small>${x.g}</small><h3>${x.n}</h3><p>${x.p}</p><p class="ou">Ou então: ${x.o.charAt(0).toLowerCase()+x.o.slice(1)}</p>${opina(x.id,'O que você acha?')}</div></article>`).join('');
const rolo=$('#rolo'),tri=$('.trilho'),ims=$$('.ide img');let cur=0;
function trilho(p){const d=tri.scrollWidth-innerWidth;cur=p;tri.style.transform=`translate3d(${-d*p}px,0,0)`;ims.forEach(i=>{const r=i.parentElement.getBoundingClientRect();if(r.right>-50&&r.left<innerWidth+50)i.style.setProperty('--px',`${-(r.left+r.width/2)/innerWidth*19}%`)})}
// foco por teclado leva a cena até o cartão
tri.addEventListener('focusin',e=>{if(cel()||!e.target.matches(':focus-visible'))return;$('#rolo .palco').scrollLeft=0;const a=e.target.closest('.ide'),d=tri.scrollWidth-innerWidth;scrollTo(0,rolo.offsetTop+cl((a.offsetLeft-innerWidth*.15)/d)*(rolo.offsetHeight-innerHeight))});

/* ---------- ano e conta ---------- */
$('.estrada ol').innerHTML=ETAPAS.map(e=>`<li class="ve"><span>${e[0]}</span><b>${e[1]}</b><p>${e[2]}</p></li>`).join('');
const est2=$('.estrada'),pa=$('.estrada .a');pa.style.strokeDasharray='1 1';
function soma(){const c=+$('#rc').value,f=+$('#rf').value,x=c*f/10,r=Math.round(x);$('#vc').textContent=c;$('#vf').textContent=f;const n=Math.max(4,Math.min(12,Math.ceil(x)));$('.fds>div').innerHTML=Array.from({length:n},(_,i)=>`<i class="${i>3?'x':''}" style="--c:${cl(x-i)}"></i>`).join('');$('#res').innerHTML=`<b>${r}</b> ${r==1?'festa':'festas'} por mês. ${r>=4?'Dá uma por fim de semana.':'Ainda sobra fim de semana vazio.'}`}
$('#rc').oninput=$('#rf').oninput=soma;soma();conta();

/* ---------- maestro ---------- */
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -20% 0px'});$$('.ve').forEach(e=>io.observe(e));
const PINOS=[[ini,multidao],[ig,p=>tela(ande(ig,6,p)[0])],[go,google_],[ol,olho],[rolo,p=>cel()||trilho(p)]];
const nav=$$('.topo nav a'),alv=nav.map(a=>$(a.hash));let ult=0,na=0;const pede=()=>{na||=requestAnimationFrame(roda)};
function roda(){na=0;const y=scrollY,H_=innerHeight;for(const[s,f]of PINOS){const r=s.getBoundingClientRect();if(r.bottom<-20||r.top>H_+20)continue;f(cl(-r.top/Math.max(1,r.height-H_)))}
const e=est2.getBoundingClientRect();if(e.top<H_&&e.bottom>0)pa.style.strokeDashoffset=1-cl((H_*.72-e.top)/e.height);
$$('.pes').forEach(s=>{const r=s.getBoundingClientRect();if(r.top<H_&&r.bottom>0)$('img',s).style.setProperty('--py',`${-cl((H_-r.top)/(H_+r.height))*11}%`)});
$('#fio').style.transform=`scaleX(${y/(document.documentElement.scrollHeight-H_)})`;const t=$('.topo');if(Math.abs(y-ult)>6){t.classList.toggle('some',y>ult&&y>H_*.5);ult=y}
let c=0;alv.forEach((s,i)=>{if(s.getBoundingClientRect().top<H_*.5)c=i});nav.forEach((a,i)=>i==c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
const gruda=()=>$$('.pes').forEach(e=>e.style.top=Math.min(0,innerHeight-e.offsetHeight)+'px');new ResizeObserver(gruda).observe($('#gentes'));
const mede=()=>{medir();gruda();if(!cel())rolo.style.height=tri.scrollWidth-innerWidth+innerHeight*1.15+'px';else{rolo.style.height='';tri.style.transform=''}pede()};
addEventListener('scroll',pede,{passive:true});let lw=innerWidth;addEventListener('resize',()=>{if(cel()&&innerWidth==lw&&Math.abs(H-$('.palco',ini).clientHeight)<120){pede();return}lw=innerWidth;est=-1;mede()});
await Promise.race([document.fonts.load('700 30px Redonda'),new Promise(r=>setTimeout(r,1500))]);mede();document.fonts.ready.then(mede);
if(!calmo){const t0=performance.now();(function a(t){nasce=cl((t-t0)/2300);pede();if(nasce<1)requestAnimationFrame(a)})(t0)}
if(location.hash&&$(location.hash))requestAnimationFrame(()=>$(location.hash).scrollIntoView());
