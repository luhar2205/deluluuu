/* Todo o texto do site mora aqui. Mudou aqui, roda "node construir.mjs" e o site inteiro atualiza.
   Regra da casa: nada de preço, nome de cliente, depoimento inventado ou número interno. */
export const ZAP = '5527999627826', IG = 'https://www.instagram.com/_decor.dreams_/';
export const CIDADES = 'Cariacica, Vitória, Vila Velha, Serra e Viana';

/* fotos: arquivo, descrição, tipo. "f" é foto real, "d" é desenho em 3D feito no montador */
export const FOTOS = [
  ['rosa', 'Mesa de madeira com bolo de quatro andares, copos-de-leite e flores em vasos altos', 'casamento', 'f'],
  ['lago-canto', 'Mesa de madeira com bolo branco, flores brancas e luminárias de madeira sobre parede verde oliva', 'casamento', 'f'],
  ['rosa-flor', 'Cerejeira rosa ao lado de uma lâmpada pendurada em corda', 'casamento', 'f'],
  ['lago-altar', 'Altar com tecido branco e flores embaixo de uma árvore', 'casamento', 'f'],
  ['3d-quinze', 'Projeto em 3D de festa de 15 anos em azul e branco, com número 15 iluminado', '15-anos', 'd'],
  ['arca', 'Festa Arca de Noé com balões em tons claros, mesa em forma de barco e bichos de pelúcia', 'infantil', 'f'],
  ['rosa-bolo', 'Bolo branco de quatro andares com arranjo alto e castiçais dourados', 'casamento', 'f'],
  ['anos60', 'Festa de 60 anos com painel preto, balões coloridos e número prateado', 'adulto', 'f'],
  ['minnie-mesa', 'Cilindros vermelhos de bolinha branca com doces e balões', 'infantil', 'f'],
  ['lago-bolo', 'Bolo branco com flores de açúcar, samambaias e luz quente', 'casamento', 'f'],
  ['3d-empresa', 'Projeto em 3D de jantar de empresa com mesas redondas e arranjos claros', 'empresas', 'd'],
  ['arca-mesa', 'Mesa em forma de barco com leões, zebras e girafas', 'infantil', 'f'],
  ['lago-caminho', 'Passarela verde entre cadeiras brancas e vasos de flor', 'casamento', 'f'],
  ['anos60-globo', 'Balões pretos, verdes e rosa com globo espelhado', 'adulto', 'f'],
  ['minnie', 'Festa vermelha e branca com cilindros, margaridas e painéis redondos', 'infantil', 'f'],
  ['3d-cerimonia', 'Projeto em 3D de cerimônia no jardim com pergolado e passarela', 'casamento', 'd'],
  ['arca-balao', 'Balões azuis e verdes sobre cilindro azul com número 1 iluminado', 'infantil', 'f'],
  ['rosa-esq', 'Copos-de-leite, malas antigas e mesinhas de vime embaixo da mesa do bolo', 'casamento', 'f'],
  ['amarelo-balao', 'Balões amarelos, azuis e vermelhos com fita de luz', 'infantil', 'f'],
  ['3d-lounge', 'Projeto em 3D de lounge com sofá terracota e folhagem', 'empresas', 'd'],
  ['minnie-painel', 'Painel listrado de vermelho com letreiro de luz e margaridas de balão', 'infantil', 'f'],
  ['lago-flor', 'Rosas brancas com folhagem sobre mesa de madeira', 'casamento', 'f'],
  ['anos60-balao', 'Balões metalizados com estrela prateada', 'adulto', 'f'],
  ['numero-luz', 'Número 5 com lâmpadas no meio de tapete claro', 'infantil', 'f'],
];
export const TIPOS = {casamento: 'casamento', '15-anos': '15 anos', empresas: 'empresa', infantil: 'infantil', adulto: 'aniversário adulto'};

export const FESTAS = [
  {id: 'casamento', nome: 'Casamento', frase: 'Cerimônia e festa com a mesma ideia, do altar até a mesa do bolo.', capa: 'rosa', fotos: ['rosa', 'lago-canto', 'rosa-flor'], pronta: 'f-lago', prontas: ['f-lago', 'f-rosa', 'f-altar', 'f-lavanda', 'f-pink', 'f-mar'],
    abre: 'Eu gosto de começar pelo que o casal já tem: o lugar, uma cor, uma foto guardada no celular. Daí nós desenhamos no papel como vai ficar a cerimônia, a mesa e a entrada. Só depois eu faço o orçamento.',
    vai: ['Altar, arco ou pergolado', 'Passarela e cadeiras da cerimônia', 'Mesa do bolo e dos doces', 'Mesas dos convidados', 'Flores, folhagem e luz', 'Entrada e cantinho das lembranças'],
    perguntas: ['A data, mesmo que seja só o mês', 'O lugar da cerimônia e o da festa', 'Quantas pessoas vocês vão chamar', 'Uma cor que vocês gostam e uma que não querem ver']},
  {id: '15-anos', nome: '15 anos', frase: 'A festa tem que parecer com ela, e não com a de todo mundo.', capa: '3d-quinze', fotos: ['3d-quinze', '3d-cerimonia', '3d-lounge'], pronta: 'f-serenity', prontas: ['f-serenity', 'quinze'],
    abre: 'Na festa de 15 eu converso com duas pessoas: a mãe e a filha. Cada uma imagina uma coisa, e o desenho no papel ajuda as duas a verem a mesma festa. A cor preferida, a música, o vestido, tudo isso entra no projeto.',
    vai: ['Mesa do bolo', 'Painéis e cortina de luz', 'Número 15 iluminado', 'Entrada da debutante', 'Pista e lounge', 'Mesas dos convidados'],
    perguntas: ['A data e o espaço', 'O que ela mais gosta: cor, música, um lugar', 'Se já tem vestido ou uma referência dele', 'Quantos convidados, entre família e amigos']},
  {id: 'empresas', nome: 'Festa de empresa', frase: 'Confraternização, jantar e evento que recebe bem quem chega.', capa: '3d-empresa', fotos: ['3d-empresa', '3d-lounge', '3d-cerimonia'], pronta: 'empresa', prontas: ['empresa', 'lounge'],
    abre: 'Evento de empresa também é gente recebendo gente. Eu penso primeiro em como a pessoa entra, onde ela senta e onde ela conversa. A marca aparece na cor e nos detalhes, sem virar propaganda no meio do jantar.',
    vai: ['Entrada e recepção', 'Mesas dos convidados', 'Lounge pra conversar', 'Palco e painel', 'Flores e folhagem', 'As cores da empresa'],
    perguntas: ['O dia, o horário e o lugar', 'Quantas pessoas vão', 'Se tem palco, jantar ou premiação', 'As cores e o logo da empresa']},
  {id: 'infantil', nome: 'Festa infantil', kids: true, frase: 'O tema é da criança. A trabalheira é nossa.', capa: 'arca', fotos: ['arca', 'minnie-mesa', 'amarelo-balao'], pronta: 'f-arca', prontas: ['f-arca', 'f-bolinha', 'f-amarelo', 'infantil'],
    abre: 'Eu comecei fazendo festa de criança dentro de casa, e continuo gostando de ver a cara delas quando entram. Me conta o que seu filho ama hoje. Pode ser um bicho, uma cor ou um assunto que ele repete o dia inteiro.',
    vai: ['Painéis e balões', 'Mesa do bolo e dos doces', 'Cilindros e bichos de pelúcia', 'Número ou nome iluminado', 'Lugar das lembrancinhas', 'Cantinho pra foto'],
    perguntas: ['O dia e o lugar, até se for em casa', 'Quantos anos vai fazer', 'Do que ele ou ela mais gosta agora', 'Quantas crianças vão']},
];

export const PASSOS = [
  ['A conversa', 'Começa no WhatsApp. Você me conta a data, o lugar e o que imagina.'],
  ['O desenho', 'Nós sentamos juntas e a festa vai pro papel. É aí que a ideia vira projeto.'],
  ['O orçamento', 'Vem depois do desenho, com tudo o que vai na sua festa escrito.'],
  ['A montagem', 'Eu separo peça por peça no galpão e levo o desenho comigo.'],
  ['A desmontagem', 'A festa acaba e nós voltamos. Você só vai pra casa.'],
];

export const DUVIDAS = [
  ['Quanto custa uma decoração?', 'Cada festa é um projeto, então o valor sai depois da conversa e do desenho. Pra começar, me conta a data, o lugar e quantas pessoas vão.'],
  ['Você atende onde?', `Na Grande Vitória: ${CIDADES}. Se a sua festa é em outra cidade do Espírito Santo, me chama que nós vemos juntas.`],
  ['Preciso saber o tema antes de chamar?', 'Não. Uma foto, uma cor ou uma música já ajudam. O resto nós descobrimos na conversa.'],
  ['O que é o montador de festa?', 'É um jeito de me mostrar o que está na sua cabeça. Você abre uma festa pronta, troca as cores, muda as peças de lugar e me manda. As peças são ilustrativas. As de verdade eu mostro no projeto.'],
  ['Você faz festa em casa?', 'Faço. Foi assim que a Decor Dreams cresceu, com festa pequena dentro de casa.'],
  ['Decora só a cerimônia ou só a mesa?', 'Me conta o que você precisa e eu te digo como dá pra fazer.'],
];

export const POSTS = [
  {s: 'casamento-no-lago-verde-oliva', t: 'Era um lago, umas cadeiras e uma árvore', d: '2025-12-05', tipo: 'casamento', ig: 'reel/DR4dqrPjlud', foto: 'lago-canto', cores: ['#7C8A5C', '#F4EFE4', '#8A4F2B'],
    r: 'Uma recepção pequena, toda em verde oliva e branco.', p: ['Quando eu cheguei, era isso: um lago, umas cadeiras e uma árvore. O casal queria uma recepção pequena, só com quem era importante pra eles.', 'Então nós fizemos tudo em verde oliva. A árvore virou altar, com tecido branco e um arranjo sobre a mesa de madeira. A passarela verde levou até ela, com vasinhos de flor dos dois lados.', 'Lá dentro, a parede verde segurou o branco do bolo e das flores. As luminárias de madeira deram aquela luz amarela de fim de tarde, e as samambaias ficaram embaixo da mesa, como se tivessem nascido ali.'],
    l: ['Lugar que já é bonito pede pouca coisa.', 'Uma cor na parede muda a mesa inteira.', 'Folhagem no chão tira a mesa do ar.'], extra: ['lago-altar', 'lago-caminho', 'lago-bolo']},
  {s: '7-coisas-antes-do-orcamento', t: '7 coisas pra decidir antes de pedir orçamento', d: '2026-12-24', tipo: 'dica', foto: '3d-madeira', cores: ['#CAA869', '#F7F0E7', '#5A4334'],
    r: 'Com essas respostas, a conversa anda bem mais rápido.', p: ['Você não precisa ter tudo decidido pra me chamar. Mas, quando essas sete respostas já existem, o desenho sai mais rápido e o orçamento vem mais certo.'],
    n: [['A data', 'Se ainda não tem o dia, serve o mês.'], ['O lugar', 'Salão, sítio, praia, condomínio ou a sala de casa.'], ['Quantas pessoas', 'Um número perto já ajuda. Ele muda o tamanho de quase tudo.'], ['A hora de montar', 'Pergunte pro espaço a que horas a decoração pode entrar e até quando tem que sair.'], ['O teto e as tomadas', 'Tire uma foto do espaço vazio. Altura e tomada mudam o que dá pra pendurar e iluminar.'], ['As cores', 'Uma que você ama e uma que você não quer ver.'], ['Quem mais já está na festa', 'Cerimonial, buffet, foto, som. Eu converso com eles pra ninguém montar em cima de ninguém.']], l: []},
  {s: 'verde-com-lavanda', t: 'Verde com lavanda: você faria?', d: '2026-08-20', tipo: 'casamento', ig: 'p/DcQizyIkYb6', cores: ['#B9A4D0', '#8FA37C', '#F3EEF6'],
    r: 'O verde dá a base, a lavanda dá o assunto.', p: ['Eu gosto de montar um cenário que faz a pessoa parar um instante só pra olhar. Nesse casamento foi assim.', 'O verde veio primeiro, pra dar vida. A lavanda entrou por cima, com um toque de branco e de lilás. Uma cor equilibra a outra e nenhuma briga pela atenção.', 'É uma paleta moderna e calma ao mesmo tempo. Fica boa de dia, com luz de janela, e continua boa quando acendem as lâmpadas.'], l: ['Deixe uma cor mandar e as outras acompanharem.', 'O branco serve pra mesa respirar.', 'Teste a paleta no montador antes de decidir.'], pal: 1},
  {s: 'rosa-pink-no-casamento', t: 'A noiva que escolheu rosa pink', d: '2026-09-08', tipo: 'casamento', ig: 'p/DdCMIAZoInV', cores: ['#D9327C', '#F6B6CF', '#F7E3EA'],
    r: 'Cor forte também é romântica.', p: ['Cada noiva chega com um jeito. Essa chegou com uma cor: rosa pink, e queria que ela fosse a dona da festa.', 'Muita gente tem medo de cor forte em casamento. Eu entendo. O que nós fizemos foi repetir o pink nas flores e deixar o resto mais quieto, pra ele aparecer sem gritar.', 'Ficou marcante e delicado, do jeito dela.'], l: ['Se a cor é forte, ela não precisa estar em tudo.', 'Flor é o melhor lugar pra cor forte.'], pal: 3},
  {s: 'casamento-a-beira-mar', t: 'Um altar de frente pra água', d: '2026-06-11', tipo: 'casamento', ig: 'p/DZc7XxwjkGx', cores: ['#8FB7C4', '#F4F1E8', '#6E8A5E'],
    r: 'Verde, branco e o barulho da água.', p: ['Foi em fevereiro, à beira-mar. Meses depois chegaram as fotos oficiais, e eu lembrei daquele dia inteiro.', 'O altar era leve, com flor branca e folhagem. Num lugar assim, a decoração não pode tapar a vista. Ela abre caminho pra paisagem.', 'Trabalhar com festa é isso: você monta, desmonta, e a lembrança fica com a família.'], l: ['De frente pra água, escolha estrutura baixa ou vazada.', 'Vento pede arranjo firme e tecido bem preso.'], pal: 7},
  {s: 'luz-da-tarde', t: 'A luz da tarde também decora', d: '2026-09-28', tipo: 'casamento', ig: 'p/Dd2CyJ3GaYB', cores: ['#E0B77A', '#F7F0E7', '#7C8A5C'],
    r: 'Uma mesa pensada pro horário em que o sol baixa.', p: ['A cerimônia foi ao ar livre, com o verde em volta. A mesa principal foi pensada pra ser leve e parecer com os noivos.', 'Na luz da tarde, tudo muda. O branco fica mais quente, o dourado aparece, a madeira ganha cor. Por isso eu sempre pergunto a que horas vai ser a festa.', 'Uma mesa bem montada faz parte da memória daquele dia.'], l: ['Pergunte pro espaço onde o sol bate na hora da festa.', 'Branco no fim da tarde vira creme na foto.'], pal: 7},
  {s: 'evento-de-empresa', t: 'Evento de empresa também precisa de acolhimento', d: '2026-09-29', tipo: 'empresas', ig: 'p/Dd30npwoGBd', cores: ['#C9A263', '#7C8A5C', '#F7F0E7'],
    r: 'Mesa bem montada, flor natural, madeira e um lugar bom pra conversar.', p: ['Nessa produção nós juntamos mesas bem estruturadas, flores naturais, madeira e um lounge confortável.', 'O convidado sente o evento antes de ele começar. É na entrada, na cadeira, na flor da mesa. Se a pessoa se sente bem recebida, a conversa acontece sozinha.', 'O trabalho é sempre em equipe: bar, iluminação, toalhas, mobiliário. Cada um cuida de um pedaço.'], l: ['Pense primeiro em como a pessoa entra e onde ela para.', 'Um lounge pequeno já muda a conversa da noite.']},
  {s: 'arca-de-noe', t: 'Arca de Noé no primeiro aninho', d: '2025-06-20', tipo: 'infantil', ig: 'p/DLILJJXsVy5', foto: 'arca', cores: ['#9CC4E8', '#A9DCC6', '#F4C7A6'],
    r: 'Balão em tom claro, bicho de pelúcia e uma mesa que é o barco.', p: ['A mesa era a própria arca. Os bichos ficaram nas janelas, em dupla, e as pelúcias desceram pro chão, pra criança chegar perto.', 'As cores são todas claras: azul, verde água, pêssego e amarelinho. O arco-íris foi feito de balão, com as nuvens nas pontas.', 'No primeiro aniversário a criança olha tudo, então eu gosto de colocar coisa bonita na altura dela também.'], l: ['Tema religioso pode ser leve e alegre.', 'Deixe alguma coisa na altura da criança.', 'Tom claro não cansa na foto.'], extra: ['arca-mesa', 'arca-balao'], pal: 8},
  {s: '15-anos-do-jeito-dela', t: '15 anos do jeito dela', d: '2026-05-26', tipo: '15-anos', ig: 'reel/DY0n94tsBN6', cores: ['#9DB7DA', '#FFFFFF', '#D8C9A8'],
    r: 'Uma noite iluminada, com a cara da debutante.', p: ['Tem noite que passa e tem noite que fica. Nessa festa de 15 anos, cada detalhe foi escolhido pra ter a cara dela.', 'Eu acompanho desde a expectativa. A festa começa muito antes, na conversa em casa, na dúvida entre uma cor e outra.', 'Ver tudo pronto e a família entrando é a parte de que eu mais gosto.'], l: ['Comece pelo que ela gosta, depois pense no tema.', 'Luz é metade da festa de noite.'], pal: 5},
  {s: 'azul-serenity', t: 'Azul serenity, uma cor que acalma', d: '2025-09-06', tipo: 'dica', ig: 'p/DOQnr71jofO', cores: ['#9DB7DA', '#F7F4EC', '#C9A263'],
    r: 'Combina com neutro, com metal e até com cor viva.', p: ['O azul serenity deixa o ambiente leve. Ele passa paz sem ficar frio, principalmente quando a luz é quente.', 'Eu gosto dele com branco e com um pouco de dourado. Também aceita cor viva, desde que ela apareça pouco.', 'Serve pra casamento, 15 anos e chá de bebê.'], l: ['Luz quente impede o azul de ficar gelado.', 'Um pouco de dourado já basta.'], pal: 5},
  {s: 'mini-wedding-rustico', t: 'Mini wedding: um toque rústico, um toque romântico', d: '2025-07-13', tipo: 'casamento', ig: 'p/DMDzfFAOzxT', cores: ['#B98352', '#F4EFE4', '#7C8A5C'],
    r: 'Fibra natural, luz de LED e flor branca.', p: ['Essa composição serve pra casamento pequeno, noivado ou aquele dia que pede aconchego.', 'Os móveis são de fibra natural. A luz é de LED, bem quentinha. As flores são brancas, com folhagem natural.', 'Festa pequena não é festa simples demais. Como tem menos gente, cada detalhe é visto de perto.'], l: ['Em festa pequena, capriche no que fica perto do olho.', 'Fibra e madeira aquecem o branco.'], pal: 0},
  {s: 'rosa-e-branco', t: 'Rosa e branco com madeira', d: '2026-06-18', tipo: 'casamento', ig: 'p/DZuycTpjtg5', cores: ['#EFB6BF', '#FFFFFF', '#8A4F2B'],
    r: 'Flores misturadas e peças rústicas, escolha da noiva.', p: ['A noiva escolheu rosa e branco. Nós usamos flores misturadas, em vez de uma só, pra não ficar certinho demais.', 'As peças rústicas entraram pra dar aconchego. A madeira escura segura o rosa e tira aquele ar de festa de menina.', 'E ninguém faz uma festa sozinho. Cerimonial, doces e fotografia trabalharam junto com nós.'], l: ['Misture três ou quatro flores do mesmo tom.', 'Madeira escura deixa o rosa mais adulto.'], pal: 2},
  {s: 'aqua-splash-2027', t: 'Aqua Splash é a cor de 2027. E no casamento?', d: '2026-12-03', tipo: 'dica', ig: 'p/DgfiJ0NkWV3', cores: ['#8FD0CF', '#FFFFFF', '#E9D9B8'],
    r: 'Um azul esverdeado que lembra água.', p: ['A Pantone escolheu o Aqua Splash como a cor de 2027. É um azul esverdeado, de água clara.', 'Em casamento ele fica bonito em tecido, na mesa posta e em flor de tom suave. Eu usaria com branco e areia, que são cores de praia, e aqui no Espírito Santo isso faz todo sentido.', 'Tendência é ponto de partida. Se a cor não tem a ver com você, não precisa usar.'], l: ['Comece pelo guardanapo ou pela vela, que são fáceis de trocar.', 'Areia combina melhor que cinza.'], pal: 6},
  {s: 'por-onde-comecar', t: 'Quem contratar primeiro numa festa?', d: '2026-05-26', tipo: 'dica', ig: 'p/DY0x2Nqsd_I', cores: ['#CAA869', '#BDA186', '#F7F0E7'],
    r: 'A ordem dos fornecedores muda o resultado.', p: ['Uma festa boa começa com planejamento. E a ordem em que você chama as pessoas ajuda muito.', 'O cerimonial organiza todo mundo. A decoração é a hora em que o sonho começa a aparecer. Depois vêm a fotografia, o buffet e a música, cada um sabendo o que o outro vai fazer.', 'Decoração não é milagre. É planejamento, amor e responsabilidade.'], l: ['Feche o lugar e a data antes de tudo.', 'Apresente os fornecedores uns pros outros.']},
  {s: 'workshop-de-baloes', t: 'O dia em que eu ensinei a fazer balão', d: '2026-07-22', tipo: 'bastidores', ig: 'reel/DbGEiyoOUaA', foto: 'franciana-bracos', cores: ['#C9A4D8', '#7FA8D8', '#9DBB8A'],
    r: 'Meu primeiro Workshop de Balões Orgânicos.', p: ['Eu aprendi do zero, pelo caminho mais longo. Por isso quis ensinar.', 'Em julho nós fizemos o primeiro Workshop de Balões Orgânicos. Teve parte de explicação, teve mão na massa, e no fim cada uma ajudou a montar os arcos.', 'Ensinar também me fez olhar pro meu trabalho de novo.'], l: ['Balão de tamanhos misturados fica mais natural.', 'Monte em cachos pequenos e depois junte.'], extra: ['franciana-explica']},
];

export const SOBRE = {
  titulo: 'Oi, eu sou a Franciana',
  p: ['Comecei a Decor Dreams em janeiro de 2020. Poucas semanas depois a pandemia fechou tudo, e eu pensei: poxa, todos os projetos que eu fiz não vão dar certo.',
    'Aí vieram as festas em casa. Família pequena, mesa na sala, e a vontade de comemorar mesmo assim. Foi ali que a Decor Dreams cresceu.',
    'Hoje nós fazemos casamento, 15 anos, evento de empresa e festa infantil na Grande Vitória. Meu esposo é meu braço direito. Ele comprou o meu sonho.',
    'E eu compro o sonho de quem me chama. Cada pessoa tem o seu jeitinho, então cada festa é um projeto.'],
  casas: [['d', 'Decor Dreams', 'Casamento, 15 anos e festa de empresa. Aqui eu sento com o casal, com a mãe e a filha ou com quem cuida do evento, e nós desenhamos juntos.', 'festas/', 'ver as festas'], ['k', 'Decor Dreams Kids', 'Festa de criança. Foi por ela que tudo cresceu, com aniversário na sala de casa. Eu também sou mãe, então sei a correria que é.', 'festas/infantil/', 'ver festa infantil']],
  credo: [['Decoração não é milagre', 'É planejamento, amor e responsabilidade. Por isso eu começo pelo papel.'], ['Eu compro o sonho de quem me chama', 'Quando eu olho pro sonho de alguém, eu entro nele. Se é importante pra você, vira importante pra mim.'], ['Cada pessoa tem o seu jeitinho', 'Então não tem festa repetida. Uma foto de referência ajuda, mas a sua festa sai com a sua cara.'], ['A festa acaba, o trabalho não', 'Tem a desmontagem, que ninguém vê. Nós voltamos, guardamos tudo e você descansa.']],
  linha: [['2020', 'Começo em janeiro. Semanas depois, a pandemia.'], ['festas em casa', 'As famílias continuaram comemorando, e nós fomos juntas.'], ['2026', 'Primeiro Workshop de Balões Orgânicos, em julho. Confraternizações de empresa no fim do ano.'], ['2027', 'Sete anos de Decor Dreams.']],
};
