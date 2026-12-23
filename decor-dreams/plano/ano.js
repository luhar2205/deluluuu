// O ano inteiro. Cada linha: título | como abre | o que acontece
const L=t=>t.trim().split('\n').map(x=>x.split('|').map(y=>y.trim()));
const MESES=[
{n:"Janeiro",camp:"A festa já começou",furo:"Pouca gente reconhece o nome",porque:"A marca acabou de mudar. O nome precisa ficar na cabeça antes de qualquer outra coisa.",aposta:"Repetir a mesma coisa em todo vídeo: o rabisco, o símbolo e a sua voz falando o nome.",sinal:"Gente falando “Decor Dreams” nos comentários e nas mensagens",sim:"O rabisco vira assinatura de todo vídeo",nao:"O nome entra falado nos três primeiros segundos",verba:"R$ 50 no filme, R$ 120 em mensagem a partir do dia 20, R$ 30 de teste",data:"Dia 11: os dois perfis mudam"},
{n:"Fevereiro",camp:"Me conta sua festa",furo:"Muita gente assiste e não chama",porque:"Pedir orçamento dá vergonha. Contar um sonho, não.",aposta:"Trocar “peça um orçamento” por “me manda um áudio”. A conversa começa pela festa.",sinal:"22 pessoas chamando no mês",sim:"Vira fixo de sábado o ano todo",nao:"A pergunta muda pra “qual é o mês da festa?”, que é mais fácil de responder",verba:"R$ 120 no anúncio que abre o WhatsApp",data:"Carnaval, dia 9"},
{n:"Março",camp:"Olha o que era isso",furo:"Falta prova de que você entrega",porque:"Quem não te conhece só vê foto bonita, e foto bonita todo mundo tem.",aposta:"Mostrar o papel antigo do lado da festa pronta e deixar a cliente falar.",sinal:"6 avaliações novas no Google",sim:"Toda festa sai com foto do rabisco e pedido de avaliação",nao:"O pedido passa a ser feito na desmontagem, pessoalmente",verba:"R$ 50 no melhor depoimento",data:"Páscoa, dia 28"},
{n:"Abril",camp:"De novo com você",furo:"Cliente feliz some depois da festa",porque:"Criança faz aniversário todo ano, e a amiga dela também vai casar.",aposta:"Mensagem na hora certa pra quem já fez festa, e um agrado pra quem indica.",sinal:"1 festa vinda de cliente antiga ou indicação",sim:"Vira rotina: mensagem 3 meses antes de cada data",nao:"O agrado muda",verba:"R$ 120 em mensagem",data:"Nossa Senhora da Penha, dia 5"},
{n:"Maio",camp:"A mãe na foto",furo:"A marca ainda não tem uma causa que é só dela",porque:"Em toda festa a mãe tá trabalhando, e some das fotos.",aposta:"A novelinha termina dia 6 com a mãe na foto. Dia 9 é Dia das Mães, e a gente chama todo mundo pra pôr a sua.",sinal:"30 pessoas marcando o perfil com a foto da mãe",sim:"Volta todo ano em maio",nao:"A pergunta vira story em vez de post",verba:"R$ 120 no último episódio",data:"Dia das Mães, dia 9"},
{n:"Junho",camp:"Quem faz comigo",furo:"Só quem já segue vê",porque:"O público de quem casa tá no perfil do fotógrafo, do cerimonial e do espaço.",aposta:"Post feito junto com parceiro, que aparece nos dois perfis.",sinal:"45% das visualizações de quem não segue",sim:"Um parceiro por mês até dezembro",nao:"Troca o tipo de parceiro",verba:"R$ 50 no melhor post junto",data:"Dia dos Namorados, dia 12"},
{n:"Julho",camp:"Outubro já começou",furo:"Festa infantil chega em cima da hora",porque:"Outubro enche rápido e a mãe só lembra em setembro.",aposta:"Falar de outubro em julho e abrir as datas antes.",sinal:"Metade dos fins de semana de outubro fechada",sim:"A mesma coisa pra dezembro, em setembro",nao:"O aviso passa a ir direto no WhatsApp de quem já fez festa",verba:"R$ 120 em mensagem pra Kids",data:"Dia 1: a gente revê o semestre"},
{n:"Agosto",camp:"Festa da firma",furo:"Semana vazia entre um sábado e outro",porque:"Festa de empresa cai em dia de semana e ninguém fala dela.",aposta:"Mostrar festa de empresa sem cara de empresa e procurar quem organiza.",sinal:"10 empresas contatadas, 2 pedindo orçamento",sim:"Vira linha própria em 2028",nao:"Fica só nas formaturas",verba:"R$ 120 em mensagem pra empresa",data:"Dia dos Pais, dia 8"},
{n:"Setembro",camp:"De volta pelo povo",furo:"Ideia boa morre depois de um mês",porque:"O que funcionou uma vez costuma funcionar de novo.",aposta:"Refazer os três vídeos que mais trouxeram conversa, com outra festa.",sinal:"2 em cada 10 fechando",sim:"Todo trimestre tem repetição",nao:"A gente troca o assunto e mantém o formato",verba:"R$ 50 em cada repetição",data:"Primavera, dia 22"},
{n:"Outubro",camp:"A festa é deles",furo:"A Kids precisa provar que é festa de verdade",porque:"É o mês em que todo mundo posta criança.",aposta:"Mostrar criança chegando na festa, com autorização, e a debutante desenhando a dela.",sinal:"8 pessoas chamando pra Kids em uma semana",sim:"Os vídeos viram vitrine de 2028",nao:"Troca festa grande por festa pequena",verba:"R$ 120 em mensagem",data:"Dia das Crianças, dia 12"},
{n:"Novembro",camp:"2028 tá aberto",furo:"Casamento se decide com meses de antecedência",porque:"Quem casa em 2028 tá escolhendo agora.",aposta:"Abrir a agenda em público, com os sábados na parede.",sinal:"3 datas de 2028 fechadas",sim:"A agenda abre sempre em novembro",nao:"Antecipa pra outubro",verba:"R$ 120 em mensagem",data:"Black Friday, dia 26"},
{n:"Dezembro",camp:"Obrigada, viu?",furo:"O ano acaba sem ninguém agradecer",porque:"Quem se sentiu lembrada volta e indica.",aposta:"Uma mensagem pra cada cliente, com o rabisco da festa dela.",sinal:"Toda cliente do ano recebeu o rabisco",sim:"Entra no pacote de toda festa",nao:"Vira cartão impresso",verba:"R$ 50 no vídeo do ano",data:"Pausa do dia 19 ao dia 3"}
];
// Segunda na Decor, a partir de 1º de fevereiro. Numera do 6 em diante
const FECHAR=L(`A hora de montar|Seu salão deixa a decoradora entrar que horas?|Você desenha a linha do dia: chegada, montagem, foto, convidado.
A parede do fundo|Sua mesa vai ficar na frente do quê?|No rabisco, você tira o extintor e a porta do banheiro de trás do bolo.
A tomada|Ninguém lembra da tomada até a luz não acender.|Você marca no desenho onde liga cada coisa.
Quem desmonta|A festa acabou meia-noite. Quem tira tudo?|Você escreve o horário da saída do lado do da chegada.
A foto que mostraram|Você viu festa de verdade ou só foto bonita?|Duas fotos da mesma mesa: uma do fotógrafo, outra do seu celular.
A avaliação|Antes de assinar, lê a pior avaliação.|Você mostra como ler: reclamaram do quê, e o que a pessoa respondeu.
As duas vias|Se só um lado tem o papel, só um lado lembra.|Dois contratos na mesa, um vai pra pasta da cliente.
Quem vai no dia|Quem te atendeu é quem vai montar?|Você escreve os nomes de quem trabalha com você na festa.
A visita na hora certa|Foi ver o salão de manhã e a festa é de noite?|Duas fotos do mesmo canto: com sol e com lâmpada.
O que dá pra usar duas vezes|O arranjo do altar vai ficar sozinho depois do sim?|Você puxa uma seta do altar pra mesa do bolo.
Pra onde vai a flor|A festa acabou. E as flores?|Você separa o que dá pra levar pra casa e o que não aguenta.
O bolo e a mesa|Mesa enorme, bolo pequenininho. O bolo some.|Você desenha o mesmo bolo em duas mesas.
A cadeira do salão|A cadeira do salão é vermelha. E agora?|Você pinta no papel uma paleta que aceita a cadeira.
A mãe na foto|Quem vai tirar foto da sua mãe?|Você escreve no roteiro do dia: “16h10, foto com a mãe”.
O atraso|Atrasou meia hora. O que você perde?|Você risca no papel o que some primeiro: a foto da mesa intacta.
O vento|Festa ao ar livre com vela. Vai acender?|Você acende uma vela na janela aberta e outra dentro do vidro.
Se chover|Se chover às quatro, quem decide mudar?|Você desenha o plano B do lado do plano A.
O sol das cinco|Cinco da tarde, o sol tá na cara de quem?|Você desenha a mesa e gira até a sombra ajudar.
Todo mundo se falou?|Decoradora, buffet e DJ já conversaram?|Três nomes no papel e as linhas ligando.
A mesa do DJ|Ninguém te contou que o DJ ocupa espaço.|Você desenha o DJ no salão e tudo muda de lugar.
A pista|Sua pista cabe quantas pessoas dançando?|Fita no chão de casa marcando dois metros.
O caminho do garçom|A bandeja passa entre as mesas?|Você passa com uma bandeja entre duas cadeiras.
Pouca gente, salão grande|Vinte pessoas num salão de duzentas.|Você fecha o espaço no papel com painel e luz.
O teto alto|Teto alto engole arranjo pequeno.|O mesmo vaso na mesa baixa e num pé alto.
A toalha curta|A toalha não chega no chão. Tem problema?|Você mede e mostra o que aparece embaixo.
A mesa dos pais|Onde seus pais vão sentar?|Você muda a mesa deles de lugar no desenho e explica.
Empresa: a logo|A logo precisa aparecer em tudo?|Você apaga a logo de quatro lugares e deixa em um.
Empresa: quem aprova|Cinco pessoas pra aprovar uma toalha.|Você escreve um nome só no alto da folha.
Empresa: o que perguntar|Festa da firma. Pergunta isso antes.|Três linhas no papel: horário, nota e quem recebe.
Formatura: o fundo da foto|A turma tem quarenta pessoas. E o painel?|Você desenha quarenta bonequinhos na frente do painel.
Formatura: a cor do curso|A cor do curso é feia. Pode falar.|Você põe duas cores do lado e ela melhora.
A flor da estação|A flor da foto não existe em setembro.|Você troca uma flor do rabisco por outra parecida.
A cor no papel e na luz|Escolheu a cor no celular?|O mesmo tecido na janela e embaixo da lâmpada.
Três cores|Quantas cores cabem numa festa?|Você põe a quarta e o desenho briga.
O tecido e o flash|Tecido que brilha estoura na foto.|Duas fotos com flash, do seu próprio celular.
15 anos: a entrada|Por onde ela entra?|Você desenha o caminho e tira uma mesa da frente.
15 anos: o canto da foto|Vai ter fila pra foto. Onde?|Você põe o painel longe da porta no desenho.
15 anos: a mesa das amigas|Quinze amigas, uma mesa só?|Você desenha a mesa comprida e a redonda.
15 anos: quem escolhe|Ela escolhe o tema. E você, mãe?|Duas canetas, uma pra cada uma.
2028: o sábado|Quer casar em 2028? O sábado acaba primeiro.|O calendário do ano na parede e a caneta.
2028: o que segura a data|Falou com três fornecedores. Qual segura o dia?|Você marca de caneta só o que tem contrato.
2028: a ordem|Fecha o que primeiro?|Os papéis em fila: data, salão, decoração, comida, foto.
2028: quem vai com você|Vai visitar salão com oito pessoas?|Você risca seis nomes da lista.
2028: o que deixar pra depois|Isso aqui pode esperar seis meses.|Você põe lembrancinha e convite numa caixa e fecha.
Os três medos do ano|Foram 50 dicas. Três medos apareceram mais.|Você mostra os três rabiscos mais comentados.
A última do ano|A última é a mais curta.|Você escreve “obrigada” na folha e assina.`);
// Quarta na Decor: uma semana releitura, na outra flor
const RELEITURA=L(`Releitura: mesa comprida com vela|A foto tem quarenta velas acesas. E nenhum ventilador.|Vela vai pro vidro, e a fila diminui, por causa do vento.
Releitura: altar com pampas|Essa pampa é linda. E solta fiapo na comida.|Ela vai só pro fundo, longe da mesa, por causa do bolo.
Releitura: painel redondo|Todo mundo salvou esse painel redondo.|O balão vai de um lado só, por causa da porta.
Releitura: branco e verde|Só branco e verde. Parece fácil.|Entra um tom de palha, por causa da parede branca.
Releitura: 15 anos com céu de estrela|A foto é de noite. A festa dela é às quatro.|Sai a luz, entra tecido escuro, por causa do sol.
Releitura: casamento no quintal|O quintal da foto tem uma árvore de cem anos.|O arco faz o papel da árvore, por causa do espaço.
Releitura: parede de flor|Parede inteira de flor. Eu fiz com a metade.|As flores vão pra onde o rosto fica, por causa da foto.
Releitura: café da manhã em família|Festa às nove da manhã. Amo.|Sai o arranjo alto, por causa da conversa.
Releitura: arraial chique|Dá pra ter arraial sem bandeirinha de plástico.|Entra chita e palha, por causa do teto baixo.
Releitura: mesa pra dois|Um jantar em casa, do Pinterest pra sua sala.|Três coisas só, por causa do tamanho da mesa.
Releitura: flor no teto|Flor pendurada. Posso prender aí em cima?|Vira estrutura de chão, porque o salão não deixa prender.
Releitura: casamento no inverno|A foto tem lareira. A gente tem vinte e seis graus.|O quente vem do tecido e da vela, por causa do calor.
Releitura: bodas de ouro|Cinquenta anos juntos e nada de dourado demais.|O dourado fica só na louça, por causa da luz amarela.
Releitura: festa da firma|Festa de empresa que não parece reunião.|A logo sai do painel, por causa da foto.
Releitura: formatura com flor|Formatura não precisa de balão metálico.|A flor segue a cor do curso, por causa do painel.
Releitura: a entrada da cerimônia|O corredor da foto tem trinta metros. O seu tem oito.|Quatro arranjos em vez de vinte, por causa do tamanho.
Releitura: mesa tropical|Folha grande, fruta e flor.|A folha fica baixa, por causa da conversa.
Releitura: casamento na praia|Tudo que voa, voa.|Peso na base e nada de tecido solto, por causa do vento.
Releitura: 15 anos sem rosa|Ela não quer rosa. A mãe quer.|O rosa vai pra flor, e o resto é dela, por causa das duas.
Releitura: doces em andares|A mesa de doce que todo mundo derruba.|Os andares descem, por causa das crianças.
Releitura: tudo branco|Tudo branco na foto. Na vida, encarde.|Entra textura, por causa da luz do salão.
Releitura: mesa de Natal|A foto tem neve. Aqui tem ventilador.|Entra folha seca e fruta, por causa do calor.
Releitura: réveillon em casa|Dez pessoas, uma varanda.|Tudo no alto, por causa do espaço.`);
const FLOR=L(`Girassol: ele acompanha mesmo o sol?|Quando é novo, acompanha. Depois ele para.|Você monta um vaso baixo e conta por que ele pesa e pede vaso firme.
Hortênsia: a cor vem da terra|Azul ou rosa, quem decide é o chão.|A acidez da terra muda a cor. Você mostra que ela tem sede e murcha rápido fora da água.
Mosquitinho: o que não morre|Essa seca e continua bonita.|Você faz um maço, pendura de cabeça pra baixo e mostra um já seco.
Lírio: tira esse pozinho|Se você não tirar isso, mancha o vestido.|Você tira o pólen com papel e explica por que ele vai longe da noiva.
Astromélia: a que mais dura|Quer flor que dura? Conta comigo.|Você monta um vaso e mostra a mesma flor uma semana depois.
Crisântemo: a injustiçada|Aqui lembra cemitério. No Japão, é símbolo do imperador.|Você põe ele numa mesa colorida e muda a cara dele.
Rosa: isso não é espinho|Rosa não tem espinho. Tem outro nome.|O nome é acúleo, e sai fácil com o dedo. Você limpa a haste e monta.
Cravo: a flor de quem cuida|Seu preconceito com cravo acaba hoje.|Dura muito e fica rica quando vem em bola. Você faz uma.
Copo-de-leite: cuidado com criança|Linda, e não vai em mesa de criança.|A planta é tóxica se morder. Você mostra onde ela pode ir.
Lisianto: parece rosa e não é|Olha bem. Rosa?|Não tem acúleo e é mais leve. Você põe as duas juntas.
Tulipa: ela cresce no vaso|Cortou, e ela continua crescendo.|Você filma o mesmo vaso de manhã e à noite.
Gérbera: pouca água|Você tá afogando a gérbera.|Dois dedos de água bastam. Você mostra o caule que entorta.
Eucalipto: o cheiro da festa|Fecha o olho. Esse cheiro é de festa.|Você usa a folha pra encher espaço e deixa secar.
Orquídea: a baunilha é parente|Baunilha vem de uma orquídea.|Você mostra por que ela funciona sozinha, sem mais nada do lado.
Estrelícia: ela parece um pássaro|Quem inventou essa tava inspirado.|Você põe uma só num vaso alto e explica o tamanho.
Margarida: não é uma flor só|Essa flor são centenas de flores.|O miolo é um monte de florzinha. Você aproxima bem e monta um vaso simples.
Primavera: a cor é folha|Começou a primavera, e a primavera engana.|O colorido é folha. Você mostra a florzinha branca no meio.
Dália: a do México|A flor nacional do México, na mesa da sua sala.|Uma só já enche o olho. Você monta três alturas.
Helicônia: flor de calor|Festa no sol das duas? É essa.|Ela é daqui e gosta de calor. Você monta alto, longe da conversa.
Flor de laranjeira: a da noiva|A rainha Vitória casou com essa, em 1840.|Você conta e põe um galhinho no guardanapo.
Samambaia: não tem flor|Você já viu flor de samambaia? Nem vai ver.|Ela não dá flor nem semente. Você pendura e mostra o que ela resolve.
Bico-de-papagaio: a do Natal|O vermelho não é a flor. De novo.|O vermelho é folha. Você monta um centro de mesa de Natal.
A flor do ano|Foram 23 flores. Vocês escolheram uma.|Você monta o arranjo da mais comentada.`);
// Terça na Kids, a partir de 2 de fevereiro: tipo | título | abre | acontece
const TERCA=L(`Dica|Quanto tempo antes começar?|A festa é em maio. Já dá pra começar?|Cartões coloridos em ordem na mesa: data, lugar, tema, bolo.
Mesa|A fantasia virou tema|Sobrou a fantasia do Carnaval?|Você abre a fantasia na mesa e tira dela as cores da festa.
Campanha|A festa perfeita: pais x mães|Só tem um bolo aqui. O que tá faltando?|Na prancheta, primeiro as mães, depois os pais. No fim, a festa dos dois.
Adivinha|Adivinha o tema: jardim|Começa por um regador.|Peça por peça na caixa, até aparecer.
Dica|Festa de 1 ano: pra quem é?|O que é pro bebê e o que é pra foto?|Você separa os objetos em duas caixas.
1 ou 2|1 ou 2? Lembrancinha|Lembrancinha que faz barulho.|Você lê, o povo vota.
Mesa|Uma caixa de papelão, três usos|Não joga essa caixa fora.|Vira castelo, forno de pizza e carro na mesma mesa.
Mesa|Páscoa com o que tem em casa|Ovo de galinha, tinta e um prato.|Uma mesa pequena montada em quinze segundos.
Dica|Em casa ou no salão?|Sua sala cabe quantas crianças correndo?|Fita no chão da sala marcando a mesa e a corrida.
Diversão|O que ele pediu x o que eu entendi|“Quero um foguete que solta bolha.”|Você desenha o que entendeu e depois monta.
Dica|Como fazer o povo confirmar|Convidei quarenta. Confirmaram onze.|Você escreve a mensagem na tela, pronta pra copiar.
Mesa|O mesmo tema com 1 e com 6 anos|Ele ama dinossauro desde sempre.|A mesma mesa, uma fofa e uma de menino grande.
Adivinha|Adivinha o tema: fundo do mar|Começa por uma rede.|Peça por peça, até aparecer.
Campanha|Põe o celular no timer|A mãe tá sempre atrás da câmera.|Você apoia o celular no bolo, corre e entra na foto.
Dica|Tem bebê de colo na festa?|Onde a mãe do bebê vai sentar?|Você desenha um canto quieto perto da mesa.
Mesa|Dois irmãos, uma festa|Um quer futebol. O outro, unicórnio.|A mesa dividida no meio, e o meio é a melhor parte.
1 ou 2|1 ou 2? O parabéns|Cantar parabéns duas vezes, porque o tio atrasou.|Você lê, o povo vota.
Mesa|Festa junina pequenininha|Cinco crianças e um pacote de pipoca.|Uma mesa de caixote com chita.
Dica|Balão no sol|Enchi às oito. Às dez, estourou.|Um balão no sol e outro na sombra, lado a lado.
Adivinha|Adivinha o tema: fazendinha|Começa por um sino.|Peça por peça, até aparecer.
Diversão|O tema que ninguém conhece|“Ele quer festa de aspirador de pó.”|Você leva a sério e monta.
Dica|Aniversário nas férias|Metade da turma viajou. E agora?|Você mostra três datas no calendário.
Mesa|Festa do pijama|Seis colchões e uma bandeja.|A sala vira acampamento de travesseiro.
Dica|Outubro lota primeiro|Aniversário em outubro? Olha isso hoje.|O calendário de outubro com os sábados enchendo.
Adivinha|Adivinha o tema: floresta|Começa por um tronco.|Peça por peça, até aparecer.
Diversão|A lista que não para|“São só os primos.” São trinta e dois primos.|A lista de papel desenrola até o chão.
Campanha|O arco que o pai fez|Dei um pacote de balão pra um pai.|Ele faz sozinho, e você só conserta o que precisa.
Mesa|Bolo comprado, mesa feita|O bolo é do mercado. Ninguém precisa saber.|Você tira da embalagem e monta em volta.
Dica|Ele mudou de tema|Convite pronto, e agora é outro tema.|Você mostra o que dá pra aproveitar e o que muda.
Adivinha|Adivinha o tema: circo|Começa por uma pipoqueira.|Peça por peça, até aparecer.
1 ou 2|1 ou 2? Convidado|Levar o cachorro.|Você lê, o povo vota.
Mesa|Piquenique de aniversário|Uma toalha e um parque.|Tudo cabe em duas cestas.
Dica|Festa na escola|A escola deixa o quê?|Você escreve as três perguntas pra mandar pra professora.
Mesa|A mesa jardim|Chegou a primavera na mesa.|Flor de papel, terra de biscoito e um regador.
Diversão|Pergunta pra uma criança|O que não pode faltar numa festa?|Crianças respondem, com autorização, e você anota sério.
Adivinha|Adivinha o tema: brinquedo antigo|Começa por um pião.|Peça por peça, até aparecer.
Campanha|A mesa que a criança montou|Hoje quem manda é ela.|A criança decora sozinha, e ninguém corrige.
Dica|Quanto tempo dura uma festa?|Três horas ou a tarde inteira?|O relógio de papel volta, com começo e fim.
Mesa|Abóbora fofa|Dá pra ter bruxa sem assustar ninguém.|Mesa de abóbora, tule e fantasminha de tecido.
Adivinha|Adivinha o tema: sorveteria|Começa por uma casquinha.|Peça por peça, até aparecer.
Dica|Aniversário colado no Natal|Ele faz 5 no dia 20. Coitado.|Você separa o presente, a mesa e o dia.
Mesa|Um pano, quatro temas|Um pano azul e a tarde inteira.|Mar, céu, noite e piscina com o mesmo pano.
1 ou 2|1 ou 2? Fim de ano|Amigo secreto de criança.|Você lê, o povo vota.
Mesa|A mesa de Natal deles|Mesa de adulto quebra. Essa não.|Uma mesa baixa, com tudo que pode pegar.
Adivinha|Os temas do ano|Vocês acertaram quase todos.|As peças de cada tema passam uma por uma.`);
// Sexta na Decor, duas por mês: data | título | abre | acontece
const SEXTA=L(`2027-02-05|O áudio mais confuso do mês|Dois minutos de áudio. Eu entendi isso.|Você ouve um pedaço, com autorização, e desenha na hora.
2027-02-19|Cada um desenha a sua|Pedi pros dois desenharem o casamento. Separados.|Os desenhos viram de uma vez, e você junta os dois num só.
2027-03-05|Do rabisco à festa|Isso aqui era uma festa. Juro.|O papel antigo encaixa na foto da festa pronta.
2027-03-19|A cliente conta|Eu não vou falar nada. Fala você.|A cliente conta como foi, sem texto decorado, e você só escuta.
2027-04-09|A mesma família, outra festa|Eu fiz a festa dela. Agora, a da irmã.|As duas festas lado a lado, com autorização.
2027-04-23|Quem me indicou|Essa festa existe por causa de uma mensagem.|Você agradece e mostra o que foi montado.
2027-05-07|Procura as mãos|Olha essas fotos. Cadê a mãe?|Fotos de festa em que só a mão da mãe aparece. A última é com ela inteira.
2027-05-21|Ela vendo pela primeira vez|Não olha ainda.|A cliente entra no salão, com autorização, e você fica atrás da câmera.
2027-06-04|Três pessoas, uma mesa|A foto é dele. O horário é dela. A mesa é minha.|Fotógrafo, cerimonial e você em volta da mesma mesa.
2027-06-18|O que o fotógrafo vê|Ele viu uma coisa que eu não vi.|O fotógrafo aponta, você muda na hora.
2027-07-02|Os três que mais deram conversa|Vocês escolheram sem saber.|Três rabiscos na mesa e o porquê de cada um.
2027-07-16|15 anos em 2028|Ela tem 14 agora. É agora mesmo.|Os papéis em ordem, com os meses do lado.
2027-08-13|A festa da firma perfeita: chefe x equipe|Só tem uma mesa aqui. O que tá faltando?|Na prancheta, primeiro o chefe, depois a equipe. No fim, a dos dois.
2027-08-27|Do pedido à mesa|“Queremos algo inovador.” Tá.|O e-mail da empresa vira rabisco e o rabisco vira mesa.
2027-09-03|A releitura que vocês pediram|Mais de um mandou a mesma foto.|A foto mais mandada do ano ganha a sua versão.
2027-09-17|O casamento perfeito: sogra x nora|A mesma cadeira. Agora com a sogra.|Na prancheta, as duas. No fim, a cena montada.
2027-10-01|15 anos perfeito: mãe x filha|A mesma mesa. Duas canetas.|Cada uma pede, você desenha, e as duas olham o resultado.
2027-10-15|A debutante desenha|Hoje a caneta é dela.|Ela rabisca, com autorização, e você monta.
2027-11-05|Abri a agenda de 2028|São 53 sábados. Olha a parede.|O calendário na parede e os primeiros nomes cobertos.
2027-11-19|Um dia comigo|Seis da manhã, a primeira caixa.|O dia inteiro de uma festa, da caixa ao parabéns.
2027-12-03|O ano em rabiscos|Cada papel desse foi uma festa.|Os rabiscos do ano passam na mão, um por um.
2027-12-17|Obrigada|Guardei uma coisa pra cada uma.|Você põe cada rabisco num envelope e escreve o nome.`);
// Novelinha: data | episódio | o que acontece | a pergunta que fica
const NOVELA=[
{t:"Cadê a mãe?",sub:"Temporada 1, 15 episódios",capa:"n4-2",premissa:"A Rosa faz a festa da filha todo ano, e em nenhuma foto ela aparece. A Nina cresce tentando descobrir por quê. A Bola, com o remendo da avó, guarda a resposta.",segredo:"Em toda foto a mãe aparece, só que é a mão: segurando o balão, acendendo a vela, ajeitando o laço. O povo pode achar desde o primeiro episódio.",
 eps:L(`2027-01-28|O remendo|A Bola rasga, a avó costura e esconde um papel lá dentro. Na foto da festa falta alguém.|Onde tá a mãe da Nina?
2027-02-04|A vizinha|A vizinha vê a mesa de papelão que a Rosa fez e pede uma igual. É a primeira encomenda.|Ela tem com o que fazer?
2027-02-11|Três lençóis|Não tem painel. Tem lençol, varal e a flor do quintal. Fica lindo.|De quem era o lençol bordado?
2027-02-18|A chuva|Chove em cima da festa. A Rosa muda tudo pra garagem, e fica melhor do que era.|Quem apagou a luz?
2027-02-25|Seis velas, uma só|A Rosa trabalhou o dia todo. À meia-noite, na cozinha, tem um bolinho e um balão que sobrou.|O que a Nina escreveu atrás da foto?
2027-03-04|A caixa de fotos|A Nina faz 10 anos e espalha as fotos no chão. Em nenhuma tem a mãe.|Será que a mãe se esconde?
2027-03-11|A fotógrafa|A Nina passa a festa correndo atrás da mãe com a câmera. Só sai borrão e bandeja.|O que tem em todas as fotos?
2027-03-18|A porta|O painel do casamento não passa na porta. A Nina corta no papel antes de cortar de verdade.|Quem ensinou ela a desenhar?
2027-03-25|A cadeira da avó|A festa é da avó. Ela não pode levantar nem pra pegar café, e quase não aguenta.|O que ela cochichou pra Bola?
2027-04-01|O desenho|Um cliente cancela, e a Rosa pensa em parar. A Nina entrega um desenho: uma oficina com o nome da mãe.|Qual é o nome na porta?
2027-04-08|O segredo da Nina|Quase 15. A Nina não quer festa. Quer outra coisa, e só conta pra avó.|O que ela quer no lugar?
2027-04-15|A Bola sumiu|A oficina inteira de pernas pro ar. A Bola não tá em lugar nenhum.|Com quem ela tá?
2027-04-22|O remendo abre|Dentro tem uma foto: a Rosa pequena no colo da avó. Atrás, um recado: “procura as mãos”.|Você vai olhar as fotos de novo?
2027-04-29|A festa ao contrário|A rua inteira monta uma festa escondida, igual ao desenho de cinco anos atrás. É pra Rosa.|Ela vai chegar a tempo?
2027-05-06|A foto|O timer tá correndo. A Rosa vai ajeitar um balão, e a Nina puxa ela pra dentro da foto.|Domingo é dia delas. Cadê a sua foto com a sua mãe?`)},
{t:"Um pai, uma festa",sub:"Temporada 2, 10 episódios",capa:"n4-3",premissa:"O Davi nunca fez uma festa. O Theo vai fazer 4 anos e disse que sim, vai ter. A Nina, já moça, empresta a Bola.",segredo:"O pai acha que tá errando. O filho guarda cada erro como a melhor parte.",
 eps:L(`2027-06-03|Eu faço|O Theo pede uma festa. O pai diz que faz e não sabe por onde começar.|Ele vai pedir ajuda?
2027-06-10|O tutorial|O vídeo dura três minutos. Já são quatro da manhã.|O que é aquilo na parede?
2027-06-17|Fita crepe|O arco cai, o arco sobe, o arco cai. O Theo bate palma toda vez.|Quem mora no apartamento de cima?
2027-06-24|A Bola chega|A Nina bate na porta com uma caixa e um conselho.|O que ela pediu em troca?
2027-07-01|O bolo torto|O bolo sai torto. Ele vira um vulcão, de propósito.|O Theo vai perceber?
2027-07-08|O convite|Ele escreve quinze convites à mão. Erra o próprio telefone.|Quem vai conseguir confirmar?
2027-07-15|O pedido|O Theo não quer presente. Quer que o pai fique até o fim.|O pai trabalha no sábado?
2027-07-22|A cozinha cheia|Os vizinhos entram um por um, com panela e palpite.|Quem trouxe a chave?
2027-07-29|A véspera|Tá tudo pronto e tudo torto. O pai senta no chão e respira.|O que tá escrito na mão dele?
2027-08-05|A festa mais torta do mundo|Nada tá reto. O Theo não quer que mude nada.|O que o seu pai já fez torto e você amou?`)},
{t:"O menino da janela",sub:"Temporada 3, 8 episódios",capa:"n4-4",premissa:"O Caio chegou no prédio faz um mês e só olha da janela. As crianças do pátio descobrem que o aniversário dele tá perto.",segredo:"Desde o começo tem uma cadeira a mais no pátio.",
 eps:L(`2027-08-19|A janela|Tem um menino novo no terceiro andar. Ele acena e some.|Qual é o nome dele?
2027-08-26|O bilhete|Um aviãozinho de papel sobe. Outro desce.|O que ele respondeu?
2027-09-02|A reunião|Seis crianças, um banco e uma pauta: festa.|Quem vai falar com a mãe dele?
2027-09-09|A cadeira|Faltam cadeiras. Cada uma traz a sua, e nenhuma combina.|De quem é a que sobrou?
2027-09-16|O síndico|O síndico proíbe. Depois pergunta se pode ajudar.|O que ele guardava no depósito?
2027-09-23|A luz do pátio|A lâmpada queima, e o prédio inteiro acende a janela.|Ele viu tudo?
2027-09-30|Ele descobriu|O Caio desce pela primeira vez. A festa não tá pronta.|Ele vai ficar?
2027-10-07|A cadeira dele|A cadeira que sobrava era dele. Ele senta no meio.|Quem você chamaria pra sua festa hoje?`)},
{t:"O Natal da rua",sub:"Temporada 4, 7 episódios",capa:"n4-5",premissa:"Faz anos que a rua não se junta. A Bola passa de casa em casa, e todo mundo das outras histórias aparece.",segredo:"A mesa é a mesma da primeira festa da Nina.",
 eps:L(`2027-11-04|A rua vazia|Cada casa acende a sua luz e fecha a porta.|Quem vai abrir primeiro?
2027-11-11|As luzes do seu Antônio|Ele tem a caixa e não tem quem suba na escada.|O que tava no fundo da caixa?
2027-11-18|A mesa comprida|Uma mesa puxa a outra, até a esquina.|De quem é a mesa do meio?
2027-11-25|A Bola viaja|Ela dorme uma noite em cada casa.|Onde ela vai passar o Natal?
2027-12-02|A Nina volta|A Nina chega com a mãe e uma mala de rabisco.|O que ela desenhou?
2027-12-09|Acabou a luz|Escuro na rua toda. Aí alguém acende uma vela.|Quem começou a cantar?
2027-12-16|A foto da rua|Cabe todo mundo. E dessa vez a mãe aperta o botão e corre.|Quem vai estar na sua foto?`)}
];
// Quinta da Kids nas semanas sem episódio
const INTERVALO=L(`2027-05-13|Vocês escolhem|Quem devia aparecer na próxima história?|Três personagens novos na tela, e o povo vota.
2027-05-20|As mãos que vocês acharam|Vocês acharam no episódio 1.|Os melhores comentários de quem achou a mão da mãe.
2027-05-27|Vem aí: Um pai, uma festa|Ele nunca fez uma festa.|Trinta segundos da nova história.
2027-08-12|Vem aí: O menino da janela|Tem alguém olhando.|Trinta segundos da nova história.
2027-10-14|A melhor cena do ano|Essa aqui fez todo mundo chorar.|As três cenas mais comentadas.
2027-10-21|A Bola de verdade|Feltro azul, linha vermelha e um remendo.|Você costura a Bola com as suas mãos.
2027-10-28|Vem aí: O Natal da rua|Uma rua, uma mesa.|Trinta segundos da nova história.`);
const GRAVA={2:"2027-01-31",3:"2027-02-28",4:"2027-03-21",5:"2027-04-25",6:"2027-05-30",7:"2027-06-27",8:"2027-07-25",9:"2027-08-29",10:"2027-09-26",11:"2027-10-31",12:"2027-11-28"};
