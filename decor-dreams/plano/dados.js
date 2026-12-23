// Tudo que muda no plano mora aqui. Roteiros prontos ficam em roteiros.js
const PERFIL={
d:{nome:"Decor Dreams",faz:"A Decor Dreams ensina",
 frase:"Quem vai casar tá com medo de errar. Aqui você explica o que ninguém explicou pra ela, do jeito que você fala no WhatsApp.",
 ficha:[["Pra quem","Noiva, família da debutante e empresa"],["O que posta","Dois vídeos por semana ensinando. Um mais leve a cada 15 dias"],["Jeito de falar","Conversa de amiga que entende do assunto. Sem palavra difícil"],["De onde parte","O perfil que você já tem. As fotos boas ficam"]],
 semana:["Ensina",0,"Ensina",0,"Vídeo leve, a cada 15 dias","Story","Folga"],
 passos:[["Ela te acha","Vídeo que responde uma dúvida: data, prazo, flor, salão."],["Ela confia","Você mostrando que sabe. O rabisco, as flores, a peça separada."],["Ela chama","Story “Me conta sua festa” e o botão do WhatsApp."],["Ela fecha","Resposta na hora e o rabisco junto do orçamento."],["Ela volta","Você lembra dela na próxima festa e agradece quem indicou."]],
 ano:[["Janeiro","A marca nova chega","O filme, o vídeo do nome e cinco vídeos que ensinam.","2 em cada 10 fechando"],["Fevereiro","Quem só assiste começa a chamar","Você rabisca no story a festa de quem mandar áudio.","22 pessoas chamando"],["Março","Mostrar que você entrega","Pedir avaliação no Google. O rabisco antigo do lado da festa pronta.","6 avaliações"],["Abril","Quem já fez festa indica","Mensagem pras clientes antigas e um agrado pra quem indica.","1 festa por indicação"],["Maio","Festa de verdade","A cliente vendo tudo pronto, com autorização dela.","Vídeo pronto pra 2 meses"],["Junho","Chegar em gente nova","Post junto com fotógrafo, cerimonial e espaço de festa.","45% das visualizações de quem não segue"],["Julho","Olhar o semestre","Repetir o que trouxe cliente e cortar o que não trouxe."],["Agosto","Empresas e formaturas","Procurar quem organiza festa de fim de ano."],["Setembro","Repetir o que vendeu","Voltar com os vídeos que mais trouxeram conversa."],["Outubro","Rotina","O destaque do mês é da Kids. Aqui segue ensinando."],["Novembro","Abrir a agenda de 2028","Casamento e 15 anos do ano seguinte."],["Dezembro","Agradecer","Mensagem pra cada cliente do ano."]]},
k:{nome:"Decor Dreams Kids",faz:"A Kids diverte",
 frase:"Mãe segue perfil que faz bem pra ela no fim do dia. Aqui tem mesa se transformando, brincadeira e uma novelinha que ela espera toda semana.",
 ficha:[["Pra quem","Mãe, pai e avó de criança pequena"],["O que posta","Uma novelinha por semana e um vídeo divertido. De vez em quando, uma dica"],["Jeito de falar","Leve e carinhoso. Dá pra rir e dá pra chorar"],["De onde parte","Do zero. O seu perfil pessoal é arquivado e vira a Kids"]],
 semana:[0,"Diversão ou dica",0,"Novelinha",0,"Story","Folga"],
 passos:[["Ela te acha","A novelinha e os vídeos de transformação, que uma mãe manda pra outra."],["Ela confia","As peças de verdade, a montagem e o cuidado com cada coisa."],["Ela chama","Story “Me conta sua festa” e o botão do WhatsApp."],["Ela fecha","Resposta na hora e o rabisco junto do orçamento."],["Ela volta","Criança faz aniversário todo ano. Você chama uns 3 meses antes."]],
 ano:[["Janeiro","A Kids nasce","O filme, 1 mesa e 5 festas, e o primeiro episódio da novelinha.","2 em cada 10 fechando"],["Fevereiro","Quem só assiste começa a chamar","A festa perfeita: pais x mães. E o anúncio que leva pro WhatsApp.","22 pessoas chamando"],["Março","Mostrar que você entrega","Mãe contando como foi, sem texto decorado.","6 avaliações"],["Abril","Quem já fez festa faz de novo","Mensagem pros aniversários que vêm aí.","1 festa de cliente antiga"],["Maio","Festa de verdade","A criança vendo a mesa pela primeira vez, com autorização dos pais.","Vídeo pronto pra 2 meses"],["Junho","Rotina","O destaque do mês é da Decor. A novelinha continua."],["Julho","Vender o mês das crianças","Começar cedo, porque outubro enche."],["Agosto","Rotina","O destaque do mês é da Decor."],["Setembro","Repetir o que vendeu","Voltar com os temas que mais trouxeram conversa."],["Outubro","Mês das crianças","Mostrar as festas acontecendo."],["Novembro","Rotina","O destaque do mês é da Decor."],["Dezembro","Agradecer","Mensagem pra cada família do ano."]]}
};
// vídeos que têm assunto e estrutura, mas a fala ainda depende dela
const PAUTA=[
{id:"salao",m:"d",n:"O que perguntar pro salão antes de assinar",quando:"Quarta, 13 de janeiro, 18h",ideia:"Ela descobre que a decoração começa no contrato do salão.",
 pontos:["Posso levar a minha decoradora ou tem que ser a de vocês?","Que horas a montagem começa e até que horas dá pra desmontar?","O que não pode prender na parede e no teto?"],
 certo:["Tem espaço que só aceita fornecedor da lista dele, e o horário de montagem muda de um pro outro.","https://www.casamentos.com.br/artigos/8-coisas-que-devera-perguntar-antes-de-contratar-o-espaco-do-casamento--c6509"],
 audio:["O que você sempre pergunta do salão?","Já deu problema por não perguntar? O que aconteceu?"]},
{id:"prazo",m:"d",n:"Com quanto tempo fechar a decoração",quando:"Segunda, 18 de janeiro, 18h",ideia:"Ela sai sabendo se tá adiantada, no prazo ou correndo.",
 pontos:["Casamento: com quantos meses","15 anos: com quantos meses","Chegou em cima da hora: o que ainda dá pra fazer"],
 certo:["Os guias não combinam entre si. Tem um que manda contratar de 15 a 12 meses antes. Por isso aqui vale o seu prazo.","https://www.tenda.com/blog/eu-dou-conta/como-planejar-casamento"],
 audio:["Com quanto tempo você gosta de fechar casamento? E 15 anos?","Qual foi a festa mais em cima da hora que você já pegou?"]},
{id:"mes",m:"d",n:"Qual é o melhor mês pra casar",quando:"Quarta, 20 de janeiro, 18h",ideia:"Ela percebe que fugir do mês cheio dá mais escolha.",
 pontos:["O mês em que todo mundo casa","O mês em que quase ninguém casa","O que muda na decoração: calor, chuva e flor"],
 certo:["Em 2025, dezembro teve 103,7 mil casamentos e fevereiro, 63 mil. É número de cartório, do IBGE. Não é número de festa.","https://www.spacemoney.com.br/curiosidades/dezembro-lidera-casamentos-no-brasil-ibge/"],
 audio:["Aqui na Grande Vitória, qual mês você escolheria? Por quê?","O que o calor e a chuva atrapalham na montagem?"]},
{id:"flor",m:"d",n:"Flor natural ou artificial?",quando:"Segunda, 25 de janeiro, 18h",ideia:"Ela para de ter vergonha de perguntar e aprende quando usar cada uma.",
 pontos:["Onde a natural faz diferença","Onde a artificial resolve e ninguém percebe","Como escolher se a festa for no sol"],
 certo:["Flor da estação sai mais barata, e festa ao ar livre pede flor que aguenta calor.","https://www.decorfacil.com/flores-para-casamento"],
 audio:["Quando você usa natural e quando usa artificial?","Qual flor aguenta o nosso calor e qual morre em uma hora?"]},
{id:"prazokids",m:"k",n:"Quanto tempo antes começar a festa",quando:"Terça, 19 de janeiro, 18h",ideia:"A mãe para de sofrer e fica com uma ordem do que fazer primeiro.",
 pontos:["O que resolver primeiro","O que pode esperar","E se a festa for mês que vem?"],
 audio:["Com quanto tempo você gosta de fechar festa infantil?","O que a mãe deixa pra última hora e não devia?"]},
{id:"pecas",m:"k",n:"Separa uma festa comigo",quando:"Quinta, 21 de janeiro, 18h",ideia:"Você separando as peças de um tema e contando o porquê de cada uma.",
 pontos:["A prateleira cheia e você escolhendo a primeira peça","Uma peça que quase entrou e por que saiu","Tudo junto na mesa, pronto pra carregar"],
 audio:["Quando chega um tema, qual peça você pega primeiro?","Qual peça sua tem história?"]},
{id:"novela",m:"k",n:"Novelinha, episódio 1",quando:"Quinta, 28 de janeiro, 18h",ideia:"Uma história curta feita com IA, com o mesmo personagem toda semana. Termina deixando vontade de ver a próxima.",
 pontos:["Dá pra entender mesmo sem ter visto o anterior","A festa é o lugar onde a história acontece, não a propaganda","Se a mãe espera o próximo, continua. Se ninguém liga, a gente muda"],
 falta:"Eu tô escolhendo a história. Você não precisa gravar nada: essa fica comigo."}
];
// [data,'18h'|'story',perfil,tipo,id | título,detalhe]
const POSTS=[
["2027-01-05","story","a","Aviso",0,"O símbolo se montando","Sem falar o nome. Só o desenho e “11.01”."],
["2027-01-09","story","a","Aviso",0,"A caneta riscando o arco","Quinze segundos, sem explicar."],
["2027-01-11","18h","d","Estreia","filme"],["2027-01-11","18h","k","Estreia","filmekids"],
["2027-01-13","18h","d","Ensina","salao"],["2027-01-14","18h","k","Diversão","mesa"],["2027-01-15","18h","d","Leve","nome"],
["2027-01-18","18h","d","Ensina","prazo"],["2027-01-19","18h","k","Dica","prazokids"],["2027-01-20","18h","d","Ensina","mes"],["2027-01-21","18h","k","Bastidor","pecas"],["2027-01-23","story","a","Story","story"],
["2027-01-25","18h","d","Ensina","flor"],["2027-01-26","18h","k","Diversão","voto"],["2027-01-27","18h","d","Ensina","orcamento"],["2027-01-28","18h","k","Novelinha","novela"],["2027-01-29","18h","d","Leve","casamento"],["2027-01-30","story","a","Story","story"]
];
const TAREFAS=[
["Antes do Natal",[["2026-12-23","Pedir a revisão da conta de anúncios","Só você consegue pedir. Me chama que a gente faz junto."],["2026-12-23","Ligar a resposta automática do WhatsApp","O texto já tá comigo."],["2026-12-24","Criar o perfil no Google","Um só. Como empresa que vai até o cliente, seu endereço não aparece."]]],
["Até terça, 29 de dezembro",[["2026-12-29","Responder as perguntas em áudio","Tão ali em cima, no amarelo. É o mais importante da lista."],["2026-12-29","Separar as fotos boas","Foto com criança, só com autorização dos pais."],["2026-12-29","Mandar mensagem pra clientes antigas e parceiros","Quem pediu orçamento e sumiu também entra."]]],
["Semana de gravar",[["2027-01-01","Ler os roteiros em voz alta","Enroscou na boca, troca a palavra."],["2027-01-02","Gravar em casa, às 9h","Você falando, perto da janela.",["orcamento","salao","prazo","mes","flor","prazokids","voto","filme","filmekids"]],["2027-01-02","Comprar as flores à tarde","Pra usar no domingo."],["2027-01-03","Gravar as peças às 9h e a rua às 16h30","Na rua, a mesma pessoa responde o nome e o casamento.",["mesa","pecas","filme","nome","casamento"]]]],
["Semana de conferir",[["2027-01-07","Aprovar os vídeos","Eu mostro, você fala o que muda."],["2027-01-08","Conferir foto, nome, bio e destaques","Dos dois perfis. Fica pronto, sem trocar ainda."],["2027-01-10","Gravar a cena final do casamento","Com o que o povo pediu na rua.",["casamento"]]]],
["No ar",[["2027-01-11","Trocar os dois perfis às 9h","Foto, nome, bio, destaques e link."],["2027-01-11","Responder os comentários à noite","Todos, do seu jeito."],["2027-01-20","Ligar o anúncio que leva pro WhatsApp","Se a conta já estiver liberada."],["2027-01-23","Mandar os rabiscos no WhatsApp","Pra quem contou a festa no story."],["2027-01-31","Olhar os números comigo","Quantas chamaram, quantas fecharam e de qual perfil vieram."]]]
];
const COMIGO=["Escrever os vídeos que ensinam, em cima dos seus áudios, até 31 de dezembro","Editar tudo e te mostrar até 7 de janeiro","Fazer a novelinha da Kids","Deixar foto, bio e destaques prontos pra trocar","Cuidar do calendário e dos anúncios"];
const DATAS=[["29 dez","Seus áudios chegam","Deles saem os roteiros"],["2 e 3 jan","A gente grava","Um dia em casa, um dia com peças e rua"],["8 jan","Tudo pronto","Vídeo, foto, bio e destaques"],["11 jan","Estreia","Os dois perfis mudam no mesmo dia"]];
const LADO=[["Trabalho","Mostrar que você entende do assunto","Fazer a mãe gostar de estar ali"],["Pra quem","Casamento, 15 anos e empresas","Aniversário de criança"],["Principal","Vídeo que ensina","Novelinha toda semana"],["De vez em quando","Vídeo leve","Dica"],["Dias","Segunda e quarta. Sexta sim, sexta não","Terça e quinta"]];
const VERBA=[["R$ 120","Anúncio que leva pro WhatsApp"],["R$ 50","O vídeo que foi melhor sem pagar"],["R$ 30","Uma ideia nova pra testar"]];
