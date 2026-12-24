/** Demonstração na página: uma tabela ou uma conversa de WhatsApp. Sempre com dados fictícios. */
type Demo =
  | { kind: 'table'; caption: string; head: string[]; rows: string[][]; /** Células com estes textos ganham destaque. */ mark: string[] }
  | { kind: 'chat'; caption: string; messages: { from: 'cliente' | 'atendente'; text: string }[] }

export type Product = {
  /** Endereço da página: diz o que a pessoa busca no Google, não o nome do produto. */
  slug: string
  name: string
  logo: { src: string; width: number }
  /** Uma linha para a home e para os links entre as páginas. */
  short: string
  seoTitle: string
  description: string
  h1: string
  lead: string
  demo: Demo
  problem: { title: string; text: string }
  features: { title: string; text: string }[]
  /** Um resultado medido, quando existe. Sem número medido, fica de fora. */
  proof?: string
  limit: { title: string; text: string }
  /** Página do projeto em /projetos com a história completa. */
  caseSlug: string
  faq: { q: string; a: string }[]
}

// Os produtos ficam aqui no código (como os serviços). Para somar um: um item nesta lista e o logo em public/produtos/.
export const PRODUCTS: Product[] = [
  {
    slug: 'escala-5x2-para-lojas',
    name: 'CincoDois',
    logo: { src: '/produtos/cincodois.svg', width: 505 },
    short: 'Monta a escala 5x2 de todas as lojas e confere as horas.',
    seoTitle: 'Escala 5x2 para lojas, com as 42 horas conferidas',
    description:
      'O CincoDois monta a escala 5x2 de todas as suas lojas, confere as 42 horas, respeita feriados e férias e envia para cada loja. Diagnóstico grátis.',
    h1: 'A escala 5x2 de todas as suas lojas, conferida e enviada',
    lead: 'Você cadastra as lojas e as pessoas uma vez. Todo mês, o CincoDois monta a escala com um clique e manda para cada loja por e-mail.',
    demo: {
      kind: 'table',
      caption: 'Exemplo de uma semana, com pessoas fictícias',
      head: ['Pessoa', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      rows: [
        ['Ana, gerente', '•', 'Folga', '•', '•', '•', '•', 'Folga'],
        ['Bruno, gerente', '•', '•', 'Folga', '•', '•', 'Folga', '•'],
        ['Carla', 'Folga', '•', '•', '•', '•', '•', 'Folga'],
        ['Diego', '•', '•', '•', 'Folga', '•', 'Folga', '•'],
      ],
      mark: ['Folga'],
    },
    problem: {
      title: 'A escala fecha em uma loja e fura na outra',
      text: 'Agora são duas folgas por semana e no máximo 42 horas. Na planilha, basta um feriado ou uma pessoa de férias para refazer tudo. O erro só aparece quando a loja abre e falta gente.',
    },
    features: [
      { title: 'Monta o mês de todas as lojas', text: 'Cada pessoa fica com duas folgas por semana, e uma delas cai de segunda a sexta.' },
      { title: 'Reveza os domingos', text: 'Ninguém passa do limite de domingos seguidos, contando também o mês anterior.' },
      { title: 'Não deixa a loja sem gerente', text: 'Duas gerências da mesma loja nunca folgam no mesmo dia.' },
      { title: 'Conta com feriado e férias', text: 'Você marca se a loja abre no feriado e quem está fora. A escala já sai com isso.' },
      { title: 'Confere as horas antes de enviar', text: 'O sistema mostra quem ficou com horas fora do combinado, para você acertar antes.' },
      { title: 'Envia para cada loja', text: 'A loja recebe só a escala dela, em PDF e Excel. Se algo mudar, o sistema avisa que precisa enviar de novo.' },
    ],
    proof: 'Hoje ele monta a escala de 24 lojas com um clique.',
    limit: {
      title: 'Quando você não precisa dele',
      text: 'Se você tem uma loja só e uma equipe pequena, um planejador grátis da internet pode resolver. O CincoDois faz diferença com várias lojas ou muita gente para encaixar. Ele também não substitui o seu contador, que confere a escala com o acordo coletivo da sua categoria.',
    },
    caseSlug: 'escala-5x2',
    faq: [
      { q: 'As duas folgas precisam cair no sábado e no domingo?', a: 'Não. A Emenda Constitucional 141 pede dois dias de descanso por semana, um deles de preferência no domingo. Acordos coletivos podem ter regras próprias, então confirme com o seu contador.' },
      { q: 'Como fica a loja que abre todos os dias?', a: 'As pessoas folgam em dias diferentes. O sistema distribui as folgas na semana e faz o rodízio dos domingos.' },
      { q: 'E se alguém faltar ou sair de férias?', a: 'Você registra a ausência e gera a escala de novo. O sistema marca quais lojas precisam receber a versão nova.' },
      { q: 'O que muda quando o limite cair para 40 horas?', a: 'A emenda prevê a queda de 42 para 40 horas um ano depois da primeira mudança, em dezembro de 2027. A conta de horas da escala vai precisar mudar junto, e nós combinamos esse ajuste.' },
      { q: 'Quanto custa?', a: 'Depende de quantas lojas você tem e das suas regras. Depois do diagnóstico grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
  {
    slug: 'atendente-whatsapp-clinicas',
    name: 'Já Respondo',
    logo: { src: '/produtos/ja-respondo.svg', width: 685 },
    short: 'Responde o paciente no WhatsApp e marca a consulta na agenda.',
    seoTitle: 'Atendente de WhatsApp para clínicas, com agenda',
    description:
      'O Já Respondo atende o paciente no WhatsApp, mostra os horários livres e marca a consulta na agenda, até com a recepção fechada. Peça uma demonstração.',
    h1: 'Seu WhatsApp marca consulta mesmo com a recepção fechada',
    lead: 'O paciente chama à noite, escolhe um horário livre e a consulta entra na agenda. De manhã, a recepção já encontra tudo marcado.',
    demo: {
      kind: 'chat',
      caption: 'Demonstração, com clínica e paciente fictícios',
      messages: [
        { from: 'cliente', text: 'Oi! Tem horário pra limpeza?' },
        { from: 'atendente', text: 'Tenho estes horários:\n1. Terça, 9h\n2. Terça, 14h\n3. Quarta, 10h\nResponda com o número.' },
        { from: 'cliente', text: '2' },
        { from: 'atendente', text: 'Pronto! Sua limpeza está marcada para terça, às 14h.' },
      ],
    },
    problem: {
      title: 'Quem chama à noite não espera até amanhã',
      text: 'O paciente pergunta se tem horário e fica sem resposta. Aí ele chama outra clínica. Durante o dia, a recepção para o atendimento do balcão para abrir a agenda e responder a mesma pergunta.',
    },
    features: [
      { title: 'Responde na hora', text: 'Tira as dúvidas comuns, como endereço, formas de pagamento e serviços.' },
      { title: 'Mostra só horário livre', text: 'Ele lê a agenda e conta a duração de cada serviço, o almoço e o fim do expediente.' },
      { title: 'Marca, remarca e cancela', text: 'O paciente responde com o número do horário, e a agenda é atualizada.' },
      { title: 'Lembra o paciente na véspera', text: 'Ele confirma ou remarca pelo próprio WhatsApp.' },
      { title: 'Chama a sua equipe', text: 'Em caso de dor, reclamação ou pedido para falar com alguém, a conversa passa para uma pessoa.' },
    ],
    limit: {
      title: 'O que ele não faz',
      text: 'Ele não dá orientação de saúde nem opina sobre tratamento. Essas perguntas vão para a sua equipe. Ele também não inventa horário: a inteligência artificial só conversa, e quem consulta a agenda é o sistema.',
    },
    caseSlug: 'agendamento-pelo-whatsapp',
    faq: [
      { q: 'Funciona com a agenda que a clínica já usa?', a: 'A demonstração funciona com o Google Agenda. Se a sua clínica usa outro sistema, eu verifico no diagnóstico se dá para ligar os dois, antes de fechar qualquer coisa.' },
      { q: 'O que acontece quando ele não sabe responder?', a: 'A conversa passa para a sua equipe, que continua dali.' },
      { q: 'Quais dados do paciente ficam guardados?', a: 'O necessário para marcar a consulta: nome, telefone, serviço e horário. No diagnóstico, combinamos onde isso fica guardado e quem pode ver.' },
      { q: 'O WhatsApp cobra alguma coisa?', a: 'A Meta, dona do WhatsApp, cobra por mensagem no serviço usado por sistemas. As respostas a quem chamou têm 1.000 mensagens grátis por mês em cada número. Lembretes são cobrados à parte. Eu mostro essa conta antes de você decidir.' },
      { q: 'Quanto custa?', a: 'Depende da agenda e do que ele vai responder. Depois do diagnóstico grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
  {
    slug: 'conciliacao-cartao-pix-banco',
    name: 'Tira-Teima',
    logo: { src: '/produtos/tira-teima.svg', width: 520 },
    short: 'Compara vendas, cartão, Pix e banco e mostra o que não bateu.',
    seoTitle: 'Conciliação de cartão, Pix e banco para lojas',
    description:
      'O Tira-Teima compara as vendas com a maquininha, o Pix e o extrato do banco e mostra qual venda não caiu na conta. Peça um diagnóstico grátis.',
    h1: 'Descubra qual venda não caiu na conta',
    lead: 'O Tira-Teima compara o que a loja vendeu com o que entrou no banco. Você recebe uma planilha com o que bateu e o que precisa de atenção.',
    demo: {
      kind: 'table',
      caption: 'Exemplo com vendas fictícias',
      head: ['Venda', 'Esperado', 'No banco', 'Resultado'],
      rows: [
        ['Cartão, 10h12', 'R$ 174,60', 'R$ 174,60', 'Bateu'],
        ['Pix, 11h40', 'R$ 95,00', 'R$ 95,00', 'Bateu'],
        ['Cartão, 14h05', 'R$ 232,80', 'R$ 0,00', 'Não caiu'],
        ['Cartão, 16h30', 'R$ 310,40', 'R$ 304,00', 'Veio a menos'],
      ],
      mark: ['Não caiu', 'Veio a menos'],
    },
    problem: {
      title: 'O sistema diz um valor, a maquininha diz outro',
      text: 'E o banco mostra um terceiro, porque a taxa já saiu e o dinheiro cai em outro dia. Conferir venda por venda toma horas. Por isso muita diferença passa sem ninguém ver.',
    },
    features: [
      { title: 'Confere o cartão venda por venda', text: 'Mostra a venda que está no caixa e falta na maquininha, e a que foi lançada errada.' },
      { title: 'Confere o Pix', text: 'Encontra cada Pix pelo valor e pelo horário.' },
      { title: 'Desconta as taxas', text: 'Calcula quanto deveria entrar e compara com o que foi depositado.' },
      { title: 'Confere o extrato do banco', text: 'Procura cada depósito por data, loja e bandeira do cartão.' },
      { title: 'Separa por loja', text: 'A planilha traz um resumo de cada loja e uma aba para cada tipo de diferença. As suas anotações continuam lá na próxima vez.' },
    ],
    proof: 'São cinco conferências de uma vez: cartão, Pix, contas a receber, depósitos e extrato.',
    limit: {
      title: 'O que continua com você',
      text: 'O Tira-Teima aponta a diferença e mostra onde ela está. Quem fala com a operadora do cartão ou com o banco para resolver é a sua empresa.',
    },
    caseSlug: 'conciliador',
    faq: [
      { q: 'Por que a venda no cartão não bate com o extrato?', a: 'A operadora desconta a taxa, junta várias vendas em um depósito e paga em outro dia. Se uma venda se perde no meio, fica difícil perceber só olhando o extrato.' },
      { q: 'Quais arquivos eu preciso mandar?', a: 'Os relatórios que você já consegue baixar: vendas do sistema, vendas da maquininha, Pix recebidos e extrato do banco. No diagnóstico, vemos quais você tem.' },
      { q: 'Funciona com a minha maquininha e o meu sistema?', a: 'Cada um gera um arquivo diferente. Eu olho os seus no diagnóstico e digo se dá para usar, antes de você fechar.' },
      { q: 'Preciso passar a senha do banco?', a: 'Não. O Tira-Teima trabalha com os arquivos que você baixa.' },
      { q: 'Quanto custa?', a: 'Depende de quantos relatórios entram na conferência. Depois do diagnóstico grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
  {
    slug: 'arquivos-para-contabilidade',
    name: 'Spedito',
    logo: { src: '/produtos/spedito.svg', width: 640 },
    short: 'Baixa do sistema os arquivos que a contabilidade pede todo mês.',
    seoTitle: 'Arquivos para a contabilidade baixados sozinhos',
    description:
      'O Spedito baixa do seu sistema as notas (XML), o ICMS, o SPED e os relatórios de todas as lojas e guarda tudo com o nome certo. Diagnóstico grátis.',
    h1: 'Os arquivos do mês de todas as lojas, baixados sozinhos',
    lead: 'O Spedito entra no sistema que você já usa, baixa as notas, o ICMS, o SPED e os relatórios de cada loja e guarda tudo na pasta certa.',
    demo: {
      kind: 'table',
      caption: 'Exemplo com lojas fictícias. Vazio: a loja não teve movimento.',
      head: ['Loja', 'Notas', 'ICMS', 'SPED', 'Relatórios'],
      rows: [
        ['Loja 01', 'Pronto', 'Pronto', 'Pronto', 'Pronto'],
        ['Loja 02', 'Pronto', 'Pronto', 'Conferir', 'Pronto'],
        ['Loja 03', 'Vazio', 'Pronto', 'Pronto', 'Vazio'],
        ['Loja 04', 'Pronto', 'Pronto', 'Pronto', 'Pronto'],
      ],
      mark: ['Conferir'],
    },
    problem: {
      title: 'Todo mês, alguém para dois dias só para baixar arquivo',
      text: 'A pessoa abre o sistema, escolhe a loja, espera, salva e dá nome ao arquivo. Depois faz tudo de novo na loja seguinte. Se pular um, a contabilidade só avisa quando o prazo está perto.',
    },
    features: [
      { title: 'Baixa tudo de todas as lojas', text: 'Você escolhe o mês e as lojas. O robô faz o caminho no sistema como uma pessoa faria.' },
      { title: 'Guarda com o nome certo', text: 'Cada arquivo vai para a pasta dele, com a loja no nome.' },
      { title: 'Continua quando o sistema trava', text: 'Ele fecha o programa, abre de novo e segue de onde parou.' },
      { title: 'Mostra o que precisa conferir', text: 'No fim, uma tela mostra o que saiu, qual loja não teve movimento e onde o sistema avisou erro.' },
    ],
    proof: 'Na primeira rodada completa, em dezembro de 2026, foram mais de 250 arquivos em menos de 5 horas. À mão, eram 2 dias por mês.',
    limit: {
      title: 'O que continua com a contabilidade',
      text: 'O Spedito busca e organiza os arquivos. Ele não calcula imposto, não corrige nota e não entrega declaração. Isso segue com o seu contador.',
    },
    caseSlug: 'robo-dos-arquivos-da-contabilidade',
    faq: [
      { q: 'Preciso trocar de sistema?', a: 'Não. O robô usa o sistema que a sua empresa já tem. No diagnóstico, eu vejo as telas e digo se dá para automatizar.' },
      { q: 'Quais arquivos ele baixa?', a: 'Hoje ele baixa as notas em XML, o ICMS, o SPED e os relatórios do mês. A lista é ajustada ao que a sua contabilidade pede.' },
      { q: 'E se um arquivo sair com erro?', a: 'O robô anota a loja e o arquivo, e continua com os outros. No fim, você vê a lista do que precisa conferir.' },
      { q: 'Onde os arquivos ficam?', a: 'Nos computadores da sua empresa ou em um servidor só dela.' },
      { q: 'Quanto custa?', a: 'Depende do sistema e da quantidade de arquivos. Depois do diagnóstico grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
]
