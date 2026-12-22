const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sua=t=>{t=lim(t);return t*t*(3-2*t)};
document.documentElement.classList.add('js');
$$('.g2 path,.br,.cg').forEach(e=>e.setAttribute('pathLength',1));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.v').forEach(e=>io.observe(e));
if(!calmo&&matchMedia('(pointer:fine)').matches){try{const{default:Lenis}=await import('../vendor/lenis.mjs');const l=new Lenis({lerp:.11,anchors:true});const f=t=>{l.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}catch(e){}}
/* quadros do filme */
const N=72,FIM={"esq":[0,0],"dir":[1,0],"topo":[.5,1]},Q=Array(N);let pend=0;
const FI=await fetch('q/fim.json').then(r=>r.json()).catch(()=>FIM);
const carrega=i=>new Promise(r=>{if(Q[i])return r();const m=new Image;m.onload=()=>{Q[i]=m;pede();r()};m.onerror=r;m.src=`q/${String(i).padStart(3,'0')}.webp`});
(async()=>{await carrega(0);for(const p of[8,4,2,1])for(let i=0;i<N;i+=p*4)await Promise.all([0,1,2,3].map(k=>i+k*p<N?carrega(i+k*p):0))})();
const perto=i=>{for(let d=0;d<N;d++){if(Q[i-d])return Q[i-d];if(Q[i+d])return Q[i+d]}};
const filmes=$$('.filme').map(s=>({s,c:$('canvas',s),x:$('canvas',s).getContext('2d'),de:+s.dataset.de,ate:+s.dataset.ate,cenas:$$('.cena',s).map(e=>({e,t:e.dataset.t.split(',').map(Number)})),ult:-1}));
const lock=$('#lock'),vb=lock.viewBox.baseVal,MX=+lock.dataset.mx,MY=+lock.dataset.my,letras=$$('.l',lock),sub=$('.sub',lock),cobre=$('.cobre');
let W,H,D;const mede=()=>{W=innerWidth;H=$('.palco').clientHeight;D=Math.min(devicePixelRatio||1,1.75);filmes.forEach(f=>{f.c.width=W*D;f.c.height=H*D;f.ult=-1})};
function pinta(f,t){const i=t*(N-1),a=perto(Math.round(i));if(!a)return;const k=Math.max(W/a.width,Math.min(H/a.height,W*.8/(.42*a.width))),w=a.width*k,h=a.height*k,ox=(W-w)/2,oy=h<H?(H-h)*.46:(H-h)/2;if(f.ult!==a){f.x.setTransform(D,0,0,D,0,0);if(oy>0){f.x.drawImage(a,0,0,a.width,3,ox,-1,w,oy+3);f.x.drawImage(a,0,a.height-4,a.width,3,ox,oy+h-3,w,H-oy-h+4)}f.x.drawImage(a,ox,oy,w,h);f.ult=a}f.g={ox,oy,w,h}}
function arco(a,x,l,h,w,c){const r=l/2;a.setAttribute('d',`M${x} 0V${-(h-r)}A${r} ${r} 0 0 1 ${x+l} ${-(h-r)}V0`);a.setAttribute('stroke-width',w);a.setAttribute('stroke',c)}
const a1=$('#a1'),a2=$('#a2'),velho=$('#velho'),caixa=$('.arcoanim');
let na=0;const pede=()=>{if(!na)na=requestAnimationFrame(roda)};
function roda(){na=0;$('.topo').classList.toggle('on',scrollY>H*2.2);
 for(const f of filmes){const r=f.s.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)continue;const p=lim(-r.top/(r.height-H));
  const vira=f.s.id==='vira',pf=vira?lim(p/.5):p;pinta(f,mix(f.de,f.ate,pf));
  for(const{e,t}of f.cenas){const ini=t[0]<=0?1:sua((p-t[0])/.05),out=t[1]>=1?1:1-sua((p-t[1]+.05)/.05);const o=ini*out;e.style.opacity=o;e.style.translate=`0 ${(1-ini)*30-(1-out)*30}px`}
  if(vira&&f.g){const c=sua((p-.46)/.09);cobre.style.opacity=c;lock.style.opacity=sua((p-.46)/.05);
   const g=f.g,x0=g.ox+FI.esq[0]*g.w,x1=g.ox+FI.dir[0]*g.w,y0=g.oy+(1-FI.esq[1])*g.h,k0=(x1-x0)/172;
   const k1=Math.min(W*.78/vb.width,H*.46/vb.height,1.45),tx1=(W-vb.width*k1)/2,ty1=(H*.86-vb.height*k1)/2,u=sua((p-.75)/.09),k=mix(k0,k1,u);
   const tx=mix(x0-(MX-vb.x)*k0,tx1,u),ty=mix(y0-(MY-vb.y)*k0,ty1,u);lock.style.width=vb.width+'px';lock.style.height=vb.height+'px';lock.style.transform=`translate(${tx}px,${ty}px) scale(${k})`;
   letras.forEach((l,i)=>{const q=sua((p-.835-i*.006)/.04);l.style.opacity=q;l.style.transform=`translateY(${(1-q)*40}px)`});sub.style.opacity=sua((p-.92)/.04)}}
 const ra=caixa.getBoundingClientRect();if(ra.bottom>0&&ra.top<H){const u=sua(lim((H*.72-ra.top)/(H*.6)));const c=u<.5?'#E3A3C6':'#5A4334';velho.style.opacity=1-lim(u*2.2);
  arco(a2,mix(-110,-8,u),mix(220,144,u),mix(310,232,u),mix(8,27,u),mista(u));arco(a1,mix(-110,-127,u),mix(220,119,u),mix(310,180,u),mix(8,27,u),mista(u))}
 for(const i of usos){const r=i.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<H&&!calmo)i.style.setProperty('--py',`${-lim((H-r.top)/(H+r.height))*10.5}%`)}}
const hx=(a,b,u)=>Math.round(mix(a,b,u)),mista=u=>`rgb(${hx(227,90,u)},${hx(163,67,u)},${hx(198,52,u)})`,usos=$$('.uso img');
mede();addEventListener('resize',()=>{mede();pede()});addEventListener('scroll',pede,{passive:true});pede();
/* tamanho */
const tam=$('.tam'),rt=$('input',tam),nt=$('#tamn'),ft=()=>{const m=Math.min($('.tam-p').clientHeight*.86,$('.tam-p').clientWidth*.42),v=mix(m,30,(rt.value/100)**.8);tam.style.setProperty('--t',v+'px');nt.textContent=rt.value<30?'Do tamanho de um cartaz, as duas se seguram.':rt.value<72?'Num cartão, a assinatura e os raminhos já somem.':'Na foto do Instagram, uma virou risquinho. A outra continua sendo um “m”.'};rt.oninput=ft;ft();addEventListener('resize',ft);
$('.cmp input').oninput=e=>$('.cmp').style.setProperty('--x',e.target.value+'%');
/* zoom */
const z=$('#zoom');$$('[data-g]').forEach(b=>b.onclick=()=>{const c=$('div',z);c.replaceChildren(...b.dataset.g.split(',').map(s=>Object.assign(new Image,{src:s,alt:$('img',b).alt})));z.showModal();z.scrollTop=0});z.onclick=e=>{if(e.target===z||e.target.matches('button'))z.close()};
/* fotos de fora: se alguma cair, volta o desenho */
$$('.fotos').forEach(f=>$$('img',f).forEach(i=>{i.loading='eager';const ok=()=>i.naturalWidth?f.classList.add('ok'):i.classList.add('x');i.complete?ok():(i.onload=ok,i.onerror=()=>i.classList.add('x'))}));
