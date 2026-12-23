const PERFIL={
d:{nome:"Decor Dreams",faz:"A Decor Dreams ensina",frase:"Quem vai casar tá com medo de errar. Aqui você explica o que ninguém explicou pra ela, com a mão na massa.",
 bio:["Decoração de casamento, 15 anos e empresas","Do primeiro rabisco à última cadeira","Grande Vitória, ES"],
 ficha:[["Pra quem","Noiva, família da debutante e empresa"],["Promessa","Eu acompanho desde o primeiro rabisco"],["Jeito de falar","Amiga que entende do assunto"],["De onde parte","O perfil que você já tem. As fotos boas ficam"]],
 semana:["Antes de fechar",0,"Releitura ou flor",0,"Campanha do mês, 2 vezes","Story","Folga"],
 quadros:["Antes de fechar","Releitura","Flor com história","Campanha"]},
k:{nome:"Decor Dreams Kids",faz:"A Kids emociona",frase:"A mãe segue o perfil que faz bem pra ela no fim do dia. Aqui tem uma novelinha toda quinta e mesa se transformando na terça.",
 bio:["Festa de criança, do tema à mesa","Novelinha nova toda quinta","Grande Vitória, ES"],
 ficha:[["Pra quem","Mãe, pai e avó de criança pequena"],["Promessa","A festa é dele. O cuidado é com você também"],["Jeito de falar","Leve e carinhoso. Dá pra rir e dá pra chorar"],["De onde parte","Do zero. O seu perfil pessoal é arquivado"]],
 semana:[0,"Dica, mesa ou brincadeira",0,"Novelinha",0,"Story","Folga"],
 quadros:["Novelinha","Dica","Mesa","1 ou 2"]}
};
// O molde de cada quadro: por que existe, como é por dentro, como termina
const QUADRO={
"Antes de fechar":{m:"d",dia:"Toda segunda",dura:"20 segundos",serve:"Tira um medo por vez. É o que faz a pessoa confiar e chamar.",img:"seg1-3",passos:["Fala o medo na primeira frase","O rabisco prova","Uma coisa só pra ela fazer","Salva, segunda tem outra"],cta:"Salva, segunda tem outra. Tá com essa dúvida agora? Me chama no WhatsApp."},
"Releitura":{m:"d",dia:"Quarta sim, quarta não",dura:"40 segundos",serve:"Mostra que referência não é cópia, e abre o orçamento pela ideia.",img:"releitura-6",passos:["A foto do Pinterest, com o nome de quem fez","Você mede e monta falando","A sua versão pronta, em silêncio","“A inspiração era essa, eu fiz isso, por causa de…”"],cta:"Manda a sua referência com a data e o lugar. Eu rabisco a versão que dá pra fazer."},
"Flor com história":{m:"d",dia:"Quarta sim, quarta não",dura:"35 segundos",serve:"É o que mais tem chance de chegar em gente nova.",img:"anturio-3",passos:["Uma coisa que ninguém sabe sobre a flor","Você monta enquanto conta","Onde ela funciona e quanto dura","Como ela fica na foto"],cta:"Qual flor eu conto na próxima? Comenta o nome."},
"Campanha":{m:"a",dia:"Duas sextas por mês na Decor",dura:"40 a 60 segundos",serve:"Ataca o problema do mês. É a aposta maior.",img:"casamento-5",passos:["Uma situação que a pessoa reconhece","A gente vê acontecer, sem explicação","O começo e o fim lado a lado na tela","Você olha pra câmera e pergunta"],cta:"Conta aqui embaixo. A melhor resposta vira rabisco no story."},
"Novelinha":{m:"k",dia:"Toda quinta",dura:"60 a 90 segundos",serve:"Faz a pessoa voltar toda semana e mandar pra outra mãe.",img:"n4-6",passos:["Já começa no meio da cena","Uma emoção que fecha no episódio","A decoração resolve alguma coisa","Uma pergunta que fica aberta"],cta:"Me conta o que você acha. Segue, que quinta tem o próximo."},
"Dica":{m:"k",dia:"Terça",dura:"30 segundos",serve:"Resolve uma dúvida de mãe.",img:"soneca-3",passos:["A dúvida do jeito que a mãe fala","Um objeto de papel que explica","A resposta curta","A pergunta de volta"],cta:"Como foi na festa do seu? Me conta."},
"Mesa":{m:"k",dia:"Terça",dura:"25 segundos",serve:"Mostra o trabalho sem parecer anúncio.",img:"mesa-3",passos:["A mesa vazia","A transformação, sem fala","O detalhe mais bonito","Qual é a próxima?"],cta:"Me conta o tema e a data no WhatsApp. Eu rabisco."},
"Adivinha":{m:"k",dia:"Terça",dura:"25 segundos",serve:"A pessoa fica até o fim pra saber se acertou.",img:"pecas-4",passos:["A primeira peça","Uma que não entra","O tema aparece","Acertou em qual?"],cta:"Em qual peça você acertou? E qual tema eu faço no próximo?"},
"1 ou 2":{m:"k",dia:"Terça",dura:"30 segundos",serve:"Enche de comentário.",img:"voto-5",passos:["A regra em três segundos","Três situações","Uma que você não julga","Manda a próxima"],cta:"Vota aí e manda a próxima, que eu julgo."},
"Diversão":{m:"k",dia:"Terça",dura:"30 segundos",serve:"Aproxima. A mãe se vê ali.",img:"filmekids-3",passos:["Uma frase de criança","Você leva a sério","O resultado","E o seu?"],cta:"E o seu, já pediu o quê? Escreve aqui."},
"Pergunta":{m:"d",dia:"Quando aparece muito",dura:"30 segundos",serve:"Responde a dúvida que mais repete.",img:"quinze-4",passos:["A pergunta do jeito que veio","A ordem na mesa","O que pode esperar","Me fala o seu caso"],cta:"Me fala o mês da festa que eu te digo por onde começar."},
"Marca":{m:"d",dia:"Uma vez",dura:"30 segundos",serve:"Ensina o nome e o símbolo.",img:"simbolo-5",passos:["Peça por peça","O símbolo aparece","O nome falado","A pergunta"],cta:"Quais seriam as três peças da sua festa?"},
"Me conta sua festa":{m:"a",dia:"Todo sábado, no story",dura:"5 telas",serve:"Transforma quem só assiste em conversa.",img:"story-6",passos:["Papel em branco","O áudio da pessoa","O desenho","Manda o seu"],cta:"Manda um áudio com a data e o que você imaginou."},
"Aviso":{m:"a",dia:"Antes da estreia",dura:"1 tela",serve:"Deixa todo mundo esperando.",img:"simbolo-1",passos:[],cta:"Ativa o lembrete no story."},
"Datas livres":{m:"a",dia:"A cada 15 dias, no story",dura:"1 tela",serve:"Dá pressa pra quem já quer.",img:"seg1-3",passos:["O calendário na mesa","Os dias livres circulados","Me chama"],cta:"Tem o seu dia aí? Me chama."}
};
const METODO=[
["Onde a gente tá?","Olhar sem dó","Lemos os dois perfis, 37 vídeos do ramo e 1.210 comentários de noiva, mãe e debutante.","O nome é pouco lembrado, muita gente assiste e não chama, e quem chama some depois do preço ou da demora."],
["Por que tá aqui?","Achar o motivo","Separamos o caminho da cliente em seis portas e vimos onde ela para.","Todo mundo mostra a festa pronta. A pessoa acha bonito e continua com medo: de errar, de faltar, de atrasar."],
["Onde dá pra chegar?","Escolher um número","Uma meta só, que dá pra contar nos dedos.","Uma festa por fim de semana. São 22 pessoas chamando no mês e 2 em cada 10 fechando."],
["Qual é a ideia?","Uma frase que segura tudo","Tem que ser verdade, ser só dela e render o ano inteiro.","A festa já começou. Na Decor ela começa no rabisco. Na Kids, na mãe que faz acontecer."],
["Como chega lá?","Um furo por mês","Cada mês ataca um problema só, com uma aposta e um número pra conferir.","Doze campanhas, sete quadros fixos e a data de cada post."],
["Tá chegando?","Olhar e trocar","No fim do mês a gente olha o número junto. Funcionou, fica. Não funcionou, já tem o plano B escrito.","Reunião de trinta minutos no último dia do mês, com três números."]
];
const FONTES=[["As perguntas são do ciclo de planejamento do Stephen King, da agência JWT, de 1974","https://creative.salon/articles/features/stephen-king-planning-50-years"],["A ordem situação, objetivo, estratégia e controle vem do SOSTAC, do PR Smith","https://www.cim.co.uk/content-insights/articles/sostac-plans-in-the-ai-age/"],["Repetir sempre os mesmos sinais da marca vem do Byron Sharp e da Jenni Romaniuk","https://www.ipsos.com/en-nz/getting-brand-assets-right"]];
const GENTE=[
["A noiva","d","E se ficar diferente da foto?","Releitura e Antes de fechar","Ver que você mede, desenha e avisa antes"],
["A mãe da debutante","d","Já tô atrasada?","A ordem do que contratar","Uma lista curta e alguém que responde na hora"],
["Quem organiza festa da empresa","d","E se o chefe não gostar?","Festa da firma, em agosto","Um rabisco pra mostrar antes de aprovar"],
["A mãe da criança","k","Vou dar conta?","Novelinha, dica e mesa","Sentir que ela também cabe na festa"]
];
const SINAIS=[["O rabisco","Aparece em todo vídeo da Decor"],["A mão","Quase nunca o rosto primeiro"],["A sua voz","O nome falado no fim: decór dríms"],["O símbolo","Fecha todo vídeo"],["A Bola","Só na Kids, sempre com o remendo"]];
const PORTAS=[["Descobre","Flor com história e novelinha"],["Reconhece","Símbolo, voz e rabisco em tudo"],["Confia","Antes de fechar e Releitura"],["Chama","Me conta sua festa e WhatsApp"],["Fecha","Resposta na hora e rabisco no orçamento"],["Volta","Mensagem 3 meses antes da data"]];
const RISCOS=[["A conta de anúncios não volta","O dinheiro espera. Os posts e o story seguem, que não dependem dela."],["Aparece festa e falta tempo de gravar","Segunda e quinta não param. Quarta e terça podem pular uma semana."],["A novelinha não pega","Se o terceiro episódio tiver menos da metade do primeiro, a gente encurta a temporada e mantém o final em maio."]];
const TAREFAS=[
["Antes do Natal",[["2026-12-23","Pedir a revisão da conta de anúncios","Só você consegue pedir. Me chama que a gente faz junto."],["2026-12-23","Ligar a resposta automática do WhatsApp","O texto já tá comigo."],["2026-12-24","Criar o perfil no Google","Um só. Como empresa que vai até o cliente, seu endereço não aparece."]]],
["Até terça, 29 de dezembro",[["2026-12-29","Responder as perguntas em áudio","Tão na tela “Você”, no amarelo. É o mais importante da lista."],["2026-12-29","Separar as fotos boas","Foto com criança, só com autorização dos pais."],["2026-12-29","Mandar mensagem pra clientes antigas e parceiros","Quem pediu orçamento e sumiu também entra."]]],
["Gravar janeiro",[["2027-01-02","Mesa da cozinha, às 9h","É tudo a sua mão no papel. Rende mais do que parece.",["s1","s2","s3","s5","quinze","soneca","filme","filmekids"]],["2027-01-03","Parede branca, às 9h","Uma arrumação só, trocando a mesa.",["releitura1","simbolo","mesa","filme","filmekids"]],["2027-01-03","Praça, às 16h30","Seis pessoas bastam. Aborda dez.",["casamento"]],["2027-01-04","Flores, à tarde","Compra de manhã, monta na luz boa.",["flor1","filme"]],["2027-01-09","Acervo, às 9h","Prateleira, caixa e a porta baixa.",["pecas","voto","s4"]],["2027-01-10","A cena final do casamento","Com o que o povo pediu na praça.",["casamento"]]]],
["Conferir e estrear",[["2027-01-07","Aprovar os vídeos da estreia","Eu mostro, você fala o que muda."],["2027-01-08","Conferir foto, nome, bio e destaques","Dos dois perfis. Fica pronto, sem trocar ainda."],["2027-01-11","Trocar os dois perfis às 9h","Foto, nome, bio, destaques e link."],["2027-01-11","Responder os comentários à noite","Todos, do seu jeito."],["2027-01-20","Ligar o anúncio que leva pro WhatsApp","Se a conta já estiver liberada."],["2027-01-31","Olhar os números comigo","Quantas chamaram, quantas fecharam e de qual perfil vieram."]]]
];
const COMIGO=["Editar tudo e te mostrar antes de sair","Escrever a fala final com o que você me responder","Fazer a novelinha inteira","Trocar foto, bio e destaques","Cuidar do calendário e dos anúncios","Trazer os números no último dia do mês"];
const DATAS=[["29 dez","Seus áudios chegam","Eu acerto as falas com eles"],["2 a 4 jan","A gente grava","Cozinha, parede branca, praça e flores"],["8 jan","Tudo pronto","Vídeo, foto, bio e destaques"],["11 jan","Estreia","Os dois perfis mudam no mesmo dia"]];
const LADO=[["Trabalho","Mostrar que você entende do assunto","Fazer a mãe querer voltar toda semana"],["Pra quem","Casamento, 15 anos e empresas","Aniversário de criança"],["Segunda a sexta","Segunda, quarta e duas sextas por mês, às 18h","Terça e quinta, às 19h"],["O carro-chefe","A série “Antes de fechar”","A novelinha"]];
const VERBA=[["R$ 120","Anúncio que leva pro WhatsApp"],["R$ 50","O vídeo que foi melhor sem pagar"],["R$ 30","Uma ideia nova pra testar"]];
const LINKS=[["O site da marca","Símbolo, letra, cores, versões e os filmes","../"],["O livro da marca","Em PDF, pra mandar pra gráfica e fornecedor","../brand-book-decor-dreams.pdf"],["A abertura animada","Pros stories da semana de estreia","../m/decor-dreams_abertura_v.mp4"],["A abertura da Kids","A bola brincando no arco","../m/decor-dreams-kids_abertura_v.mp4"],["O encerramento","Fecha todos os vídeos, com a sua voz","../m/decor-dreams_encerramento_h.mp4"],["O painel de clientes","Uma prévia com nomes inventados. Entra depois do lançamento","../painel/?exemplo"]];

// ---- monta os posts do ano ----
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,dt=k=>{const[a,m,d]=k.split('-').map(Number);return new Date(a,m-1,d)};
const POSTS=(()=>{const P=[],T=[];VIDEOS.forEach(v=>P.push({...v,hora:v.m=='k'?'19h':'18h',pronto:1}));
const dias=(a,b,w)=>{const r=[];for(let d=dt(a),f=dt(b);d<=f;d.setDate(d.getDate()+1))if(d.getDay()==w)r.push(iso(d));return r};
const add=(data,m,q,x,extra={})=>P.push({id:'p'+data+m,data,hora:m=='k'?'19h':'18h',m,q,n:x[0],abre:x[1],ideia:x[2],cta:QUADRO[q].cta,...extra});
dias('2027-02-01','2027-12-13',1).forEach((d,i)=>add(d,'d','Antes de fechar',[`Antes de fechar ${i+6}: ${FECHAR[i][0].charAt(0).toLowerCase()+FECHAR[i][0].slice(1)}`,FECHAR[i][1],FECHAR[i][2]],i==45?{cta:"Obrigada por salvar. Dia 3 de janeiro tem a 52."}:{}));
dias('2027-02-03','2027-12-15',3).forEach((d,i)=>add(d,'d',i%2?'Flor com história':'Releitura',(i%2?FLOR:RELEITURA)[i>>1]));
dias('2027-02-02','2027-12-14',2).filter(d=>d!='2027-11-02').forEach((d,i)=>add(d,'k',TERCA[i][0],TERCA[i].slice(1)));
SEXTA.forEach(x=>add(x[0],'d','Campanha',x.slice(1)));
NOVELA.forEach((t,k)=>t.eps.forEach((e,i)=>{if(e[0]=='2027-01-28')return;add(e[0],'k','Novelinha',[`${t.t} Ep. ${i+1}: ${e[1]}`,'',e[2]],{fica:e[3],temp:k,cta:e[3]+(i==t.eps.length-1?' Conta aqui.':' Conta aqui e segue, que quinta tem o próximo.'),capa:k==0?['n2-1','n2-2','n2-3','n2-4','n2-5','n2-6','n3-1','n3-2','n3-3','n3-4','n3-5','n3-6','n4-1','n4-2'][i-1]:0})}));
INTERVALO.forEach(x=>add(x[0],'k','Novelinha',x.slice(1),{q:'Novelinha',cta:'Marca quem assiste com você.'}));
[["2027-01-05","O símbolo se montando","Só o desenho, em silêncio, e “11.01” na tela.","simbolo-1"],["2027-01-07","Uma caixa fechada","Sua mão passa fita numa caixa. Na tela: “segunda eu abro”.","pecas-6"],["2027-01-09","A caneta riscando o arco","Quinze segundos de som de caneta. Na tela: “11.01”.","filme-2"],["2027-01-10","É amanhã","O salão pronto, de luz apagada. A luz acende e corta.","filme-5"],["2027-01-27","Amanhã começa","A Bola na prateleira olha pra câmera. Na tela: “quinta, 19h”.","n4-6"]].forEach(x=>P.push({id:'a'+x[0],data:x[0],hora:'story',m:'a',q:'Aviso',n:x[1],ideia:x[2],capa:x[3],cta:QUADRO.Aviso.cta}));
dias('2027-01-23','2027-12-11',6).forEach(d=>P.push({...STORY,id:'story'+d,data:d,hora:'story',pronto:1}));
dias('2027-01-22','2027-12-10',5).filter((d,i)=>i%2==0).forEach(d=>P.push({id:'l'+d,data:d,hora:'story',m:'a',q:'Datas livres',n:'Datas livres',ideia:'Sua mão circula no calendário os fins de semana abertos dos próximos três meses.',capa:'seg1-3',cta:QUADRO['Datas livres'].cta}));
return P.sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:(a.hora>b.hora?1:-1))})();
const fimDoMes=m=>iso(new Date(2027,m,0));
const AGENDA=(()=>{const A=[];TAREFAS.forEach(t=>t[1].forEach(x=>A.push({data:x[0],n:x[1],ideia:x[2],ids:x[3]})));
Object.entries(GRAVA).forEach(([m,d])=>{const g=dt(d);g.setDate(g.getDate()+3);A.push({data:d,n:`Gravar ${MESES[m-1].n.toLowerCase()}`,ideia:'O domingo do mês. De manhã, a mesa da cozinha. À tarde, flores e montagem.',grava:+m},{data:iso(g),n:`Aprovar os vídeos de ${MESES[m-1].n.toLowerCase()}`,ideia:'Eu mostro no celular, você fala o que muda.'})});
for(let m=2;m<=12;m++)A.push({data:m==12?'2027-12-18':fimDoMes(m),n:'Olhar os números juntos',ideia:MESES[m-1].sinal+'. É isso que a gente confere.'});
A.push({data:'2027-07-01',n:'Rever o semestre',ideia:'O que fica, o que sai e o que muda de julho a dezembro.'});return A.sort((a,b)=>a.data<b.data?-1:1)})();
