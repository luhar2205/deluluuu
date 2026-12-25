/* Regras do painel: quando chamar, o que dizer, o calendário e a conta da verba. Sem tela aqui, pra dar pra testar. */
const HJ=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const dt=s=>{const[a,m,d]=String(s||'').split('-').map(Number);return a&&m&&d?new Date(a,m-1,d):null};
const iso=d=>d?`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`:'';
const dias=(a,b)=>Math.round((b-a)/864e5);
const TIPOS={infantil:'festa infantil',casamento:'casamento','15':'15 anos',cha:'chá de bebê',empresa:'festa de empresa',outro:'outra festa'};
const ST={conversa:'conversando',orcamento:'orçamento enviado',fechada:'fechada',feita:'feita',perdida:'não fechou'};
/* próxima vez que a data (dia e mês) acontece; 29/2 vira 28/2 */
function proxima(d,h){let f=a=>{const x=new Date(a,d.getMonth(),d.getDate());return x.getMonth()===d.getMonth()?x:new Date(a,d.getMonth()+1,0)};let x=f(h.getFullYear());if(dias(h,x)<-3)x=f(h.getFullYear()+1);return x}
const MSG={
oi:'Oi, {cliente}! Aqui é a Franciana, da Decor Dreams. O aniversário {de} {pessoa} tá chegando, faltam uns {meses} meses{anos}. Vocês já pensaram em fazer festinha esse ano? Se quiser, eu já te mando umas ideias.',
data:'Oi, {cliente}! Tudo bem? Tô organizando minha agenda de {mes} e lembrei {de} {pessoa}. Quer que eu guarde o fim de semana {doaniversario} pra vocês enquanto pensam no tema?',
ultima:'Oi, {cliente}! Faltam {dias} dias pro aniversário {de} {pessoa}. Se ainda quiserem comemorar, dá pra montar algo bonito e menor, em casa mesmo. Quer que eu te mostre?',
parabens:'Oi, {cliente}! Hoje é dia {de} {pessoa}! 🎈 Parabéns pra família toda. Um beijo da Franciana.',
pos:'Oi, {cliente}! Já deu pra descansar da festa? Me conta o que vocês acharam. Se você topar, eu adoraria publicar umas fotos e a tua opinião na página. E se tiver rosto de criança, só posto se vocês autorizarem, tá?',
bodas:'Oi, {cliente}! Hoje faz {n} {anopl} do casamento de vocês. Passei pra desejar felicidade. Foi muito bom montar aquela festa! Um beijo, Franciana.',
bebe:'Oi, {cliente}! Como tá o bebê? Daqui a pouco vem o primeiro aninho! Muita família começa a ver isso uns 5 meses antes. Quer que eu te mande umas ideias?',
quinze:'Oi, {cliente}! {pessoa} vai fazer 15 anos em {mes}, né? Festa de 15 pede mais tempo de preparo. Vocês já estão pensando em como vai ser? Posso ajudar desde o começo.',
retorno:'Oi, {cliente}! Conseguiu ver a proposta da festa? Se quiser mudar alguma coisa ou ajustar o valor, me fala que a gente resolve junto.',
sinal:'Oi, {cliente}! Tá chegando a festa, faltam {dias} dias. Vamos fechar os últimos detalhes? Preciso confirmar o horário de montagem e o endereço.'};
const NMSG={oi:'5 meses antes do aniversário',data:'3 meses antes do aniversário',ultima:'45 dias antes do aniversário',parabens:'no dia do aniversário',pos:'depois da festa',bodas:'aniversário de casamento',bebe:'antes do primeiro aninho',quinze:'um ano antes dos 15',retorno:'orçamento parado há 4 dias',sinal:'30 dias antes da festa fechada'};
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
function texto(k,v,msgs){return (msgs[k]||MSG[k]).replace(/\{(\w+)\}/g,(_,c)=>v[c]??'')}
const prim=n=>String(n||'').trim().split(/\s+/)[0]||'';
/* lista do que fazer hoje, mais urgente primeiro */
function tarefas(db,h=HJ()){
 const o=[],cfg=db.cfg||{},msgs=cfg.msgs||{},feito=db.feito||{};
 const vivos=Object.values(db.clientes||{}).filter(c=>!c.apagado),fs=Object.values(db.festas||{}).filter(f=>!f.apagado);
 const poe=(c,k,chave,quando,porque,v,peso)=>{const f=feito[chave];if(f&&(f.ok||dt(f.ate)>h))return;o.push({c,k,chave,quando,porque,peso,txt:texto(k,{cliente:prim(c.nome),...v},msgs)})};
 for(const c of vivos){if(c.naochamar)continue;const mf=fs.filter(f=>f.cliente===c.id);
  for(const p of c.pessoas||[]){const n=dt(p.nasc);if(!n||!p.nome)continue;const x=proxima(n,h),d=dias(h,x),temAno=!p.semano,id=p.semano?null:x.getFullYear()-n.getFullYear();
   if(id!==null&&id<=0)continue;const jaTem=mf.some(f=>['fechada','orcamento','conversa'].includes(f.status)&&dt(f.data)&&Math.abs(dias(dt(f.data),x))<75);
   const v={pessoa:prim(p.nome),de:p.g==='a'?'da':p.g==='o'?'do':'de',meses:Math.max(1,Math.round(d/30.4)),dias:d,mes:MES[x.getMonth()],doaniversario:'do dia '+x.getDate(),anos:id?(id===1?', e é o primeiro aninho':`, e já são ${id} anos`):''},ch=k=>`${c.id}:${p.nome}:${x.getFullYear()}:${k}`;
   if(d<=0&&d>=-3){poe(c,'parabens',ch('parabens'),x,`aniversário ${v.de} ${v.pessoa} ${d===0?'é hoje':'foi há '+(-d)+(d===-1?' dia':' dias')}`,v,0);continue}
   if(jaTem)continue;
   if(id===15&&d>150&&d<=365){poe(c,'quinze',ch('quinze'),x,`${v.pessoa} faz 15 anos em ${v.mes} de ${x.getFullYear()}`,v,3);continue}
   const k=d<=150&&d>90?'oi':d<=90&&d>45?'data':d<=45&&d>7?'ultima':null;
   if(k)poe(c,k,ch(k),x,`faltam ${d} dias pro aniversário ${v.de} ${v.pessoa}${id?` (${id} ${id===1?'ano':'anos'})`:''}`,v,k==='ultima'?1:k==='data'?2:3)}
  for(const f of mf){const D=dt(f.data);if(!D)continue;const d=dias(h,D);
   if(f.status==='fechada'&&d<=30&&d>=0)poe(c,'sinal',f.id+':sinal',D,`festa em ${d} dias: ${TIPOS[f.tipo]}`,{dias:d},0);
   if(f.status==='orcamento'&&d>0&&f.mudou&&dias(dt(f.mudou),h)>=4)poe(c,'retorno',f.id+':retorno:'+f.mudou,D,`orçamento parado há ${dias(dt(f.mudou),h)} dias`,{},1);
   if(f.status==='feita'&&d<=-3&&d>=-25)poe(c,'pos',f.id+':pos',D,`a festa foi há ${-d} dias`,{},1);
   if(f.tipo==='casamento'&&f.status==='feita'){const x=proxima(D,h),n=x.getFullYear()-D.getFullYear(),q=dias(h,x);if(n>0&&q<=0&&q>=-3)poe(c,'bodas',f.id+':bodas:'+n,x,`${n} ${n===1?'ano':'anos'} de casamento`,{n,anopl:n===1?'ano':'anos'},0)}
   if(f.tipo==='cha'&&f.status==='feita'&&-d>=210&&-d<=300&&!(c.pessoas||[]).some(p=>dt(p.nasc)&&!p.semano&&dias(D,dt(p.nasc))>=-60&&dias(D,dt(p.nasc))<220))poe(c,'bebe',f.id+':bebe',D,`o chá de bebê foi há ${Math.round(-d/30.4)} meses`,{},2)}}
 return o.sort((a,b)=>a.peso-b.peso||a.quando-b.quando)}
/* cartão fidelidade: cada festa feita acende uma peça do símbolo */
const selos=(db,id)=>Object.values(db.festas||{}).filter(f=>!f.apagado&&f.cliente===id&&f.status==='feita').length;
/* conta do cofrinho de anúncio */
const PAD={pct:10,min:200,inicio:0};
function contas(db,ano){const c={...PAD,...(db.cfg||{})},L=Object.values(db.lanc||{}).filter(l=>!l.apagado),M={};
 for(const l of L){const k=String(l.data).slice(0,7);M[k]??={entrou:0,custo:0,anuncio:0};M[k][l.tipo]+=+l.valor||0}
 let saldo=+c.inicio||0;const o=[];for(const k of Object.keys(M).sort()){const m=M[k];m.sobrou=m.entrou-m.custo;m.guardou=Math.max(0,m.sobrou*c.pct/100);saldo+=m.guardou-m.anuncio;m.saldo=saldo;if(+k.slice(0,4)===ano)o.push({mes:+k.slice(5)-1,...m})}
 return{meses:o,saldo,cfg:c}}
const parte=v=>{const a=Math.round(v*.6/5)*5,b=Math.round(v*.25/5)*5;return[a,b,Math.max(0,v-a-b)]};
/* planilha colada: nome; telefone; criança; data; tipo; tema */
function importa(t){const o=[],erros=[];t.split(/\r?\n/).forEach((l,i)=>{if(!l.trim())return;const p=l.split(/\t|;/).map(s=>s.trim());if(/^nome/i.test(p[0])&&i===0)return;const[nome,fone,pessoa,data,tipo,tema]=p,m=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(data||'');if(!nome){erros.push(i+1);return}
 let d=null;if(m){const a=m[3]?(m[3].length===2?2000+ +m[3]:+m[3]):HJ().getFullYear();const x=new Date(a,m[2]-1,+m[1]);if(x.getMonth()===m[2]-1)d=x}if(data&&!d){erros.push(i+1);return}
 const s=(tipo||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),tp=/casa/.test(s)?'casamento':/15|debut/.test(s)?'15':/cha|beb/.test(s)?'cha':/empres|confra/.test(s)?'empresa':/infan|crian|aniv/.test(s)||pessoa?'infantil':'outro';o.push({nome,fone:fone||'',pessoa:pessoa||'',data:iso(d),tipo:tp,tema:tema||''})});return{o,erros}}
const PLANO=[
[0,'2027-01-02','A porta abriu','as duas','Lançamento da marca nova, dia 2 ao meio-dia. Troca foto, bio, nome e destaques dos dois perfis no mesmo dia, e o site entra no ar.',['separar a lista de quem fez festa em 2025 e 2026','trocar tudo no dia 2, ao meio-dia','postar o filme de abertura','pôr o link do site na bio dos dois perfis','chamar no WhatsApp quem já é cliente e mostrar o montador'],'Kids'],
[1,'2027-02-09','Bloquinho na sala','Kids','Carnaval pequeno, em casa ou no salão do prédio: painel, arco e confete pra fotos. Bom pra quem quer festa sem gastar muito.',['definir com ela preço e o que vai no kit','postar o kit até 25 de janeiro','chamar as famílias com aniversário de março a julho'],'Kids'],
[2,'2027-03-28','A caça ao ovo','Kids','Cantinho de Páscoa pra casa, escola e condomínio. Uma montagem atende várias crianças.',['oferecer pra 10 condomínios e escolas até 5 de março','gravar uma montagem do vazio ao pronto','chamar as famílias com aniversário de abril a agosto'],'Kids'],
[3,'2027-04-05','Primeiro aninho','Kids','Mês das famílias com bebê. Chamar quem fez chá de bebê entre junho e setembro de 2026.',['separar a lista de chás','carrossel: o que cabe numa festa de 1 ano','começar a abrir o segundo semestre da Decor'],'metade Kids, metade Decor'],
[4,'2027-05-09','A festa de verdade','as duas','Tem festa marcada em maio. É a hora de gravar tudo com a marca nova: montagem, detalhe e reação da família.',['pedir autorização de imagem no contrato','gravar montagem, detalhes e entrada','pedir depoimento de 3 a 7 dias depois','post de Dia das Mães dia 9'],'Decor'],
[5,'2027-06-12','Já tem data?','Decor','Dia dos Namorados é época de pedido. Falar com noivas de 2028, usando as festas de maio.',['carrossel: 5 coisas pra decidir antes da decoração','arraiá infantil pela Kids','chamar as famílias com aniversário de julho a novembro'],'Decor'],
[6,'2027-07-15','Férias no quintal','Kids','Festa de tarde, simples, no meio das férias. Bom pra quem faz aniversário quando a escola tá fechada.',['montar 2 opções enxutas','revisar o semestre: o que trouxe mensagem e o que não','abrir as datas de outubro a dezembro'],'Kids'],
[7,'2027-08-08','Agenda de fim de ano','as duas','Mostrar as datas que sobraram de outubro a dezembro. Só vale se a data estiver mesmo acabando.',['postar o calendário com datas livres reais','falar com famílias de meninas que fazem 15 em 2028','post de Dia dos Pais dia 8'],'metade Kids, metade Decor'],
[8,'2027-09-22','Do vazio ao pronto','as duas','Série de vídeos de montagem, um por semana, com as festas do ano.',['escolher 4 festas com vídeo','oferecer Dia das Crianças pra escolas e condomínios','chamar as famílias com aniversário de outubro a fevereiro'],'Kids'],
[9,'2027-10-12','Festa sem aniversário','Kids','Dia das Crianças pra prédio, escola e empresa. Uma montagem, muitas famílias conhecendo a marca.',['fechar as montagens até 30 de setembro','pôr um cartão com QR code na mesa','cadastrar quem pedir contato, com autorização'],'Kids'],
[10,'2027-11-26','Preço de hoje, festa de 2028','as duas','No lugar de desconto: quem dá o sinal até o fim do mês garante a tabela de 2027 na festa de 2028.',['definir a tabela de 2028 antes','avisar primeiro quem já é cliente','anunciar pro público novo na última semana'],'metade Kids, metade Decor'],
[11,'2027-12-15','Obrigada por abrir a porta','as duas','Retrospectiva e mensagem uma por uma pras clientes do ano. É o começo das renovações.',['vídeo com uma cena de cada festa','mensagem pessoal pra cada cliente','fechar as contas e planejar 2028'],'parado, guarda pra janeiro']];
const COMEM=[['2027-02-09','Carnaval'],['2027-03-28','Páscoa'],['2027-04-05','N. Sra. da Penha'],['2027-05-09','Dia das Mães'],['2027-06-12','Dia dos Namorados'],['2027-08-08','Dia dos Pais'],['2027-10-12','Dia das Crianças'],['2027-11-26','Black Friday'],['2027-12-25','Natal']];
if(typeof module!=='undefined')module.exports={tarefas,proxima,contas,importa,parte,dt,iso,selos,texto,PLANO};
