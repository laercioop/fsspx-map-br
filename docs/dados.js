const caderno = 'https://github.com/laercioop/fsspx-map-br/blob/main/fsspx_brasil_trajetoria_sacerdotal_1999_2026.md';
const arquivoAtual = 'https://fsspx.com.br/pt/boletins-mensais-do-priorado-padre-anchieta';

export const fontes = {
  caderno: ['Caderno de pesquisa', caderno, 'Referência original a localizar'],
  danjou: ['Pe. Joël Danjou · Relato do apostolado no Brasil', 'https://fsspx.news/en/news/apostolate-society-saint-pius-x-brazil-9207'],
  autonomia: ['FSSPX Notícias · Casa Autônoma do Brasil', 'https://fsspx.news/en/news/society-st-pius-x-establishes-autonomous-house-brazil-1-sunday-lent-16233'],
  sermoes: ['FSSPX Brasil · Arquivo de sermões', 'https://fsspx.com.br/pt/sermoes-publicados-44595'],
  carta: ['Casa Geral · Carta do Superior Geral n.º 62', 'https://fsspx.org/en/publications/june-2002-superior-generals-letter-62-36084', 'A abertura do link depende do portal'],
  '2020-12': ['Boletim de dezembro de 2020', 'https://domantonio.fsspx.com.br/boletim-mensal-do-priorado-padre-anchieta-dezembro-2020/'],
  '2021-05': ['Boletim de maio de 2021 · p. 3', 'https://domantonio.fsspx.com.br/wp-content/uploads/2021/05/boletim-maio-2021-3-724x1024.jpg'],
  '2022-03': ['Boletim de março de 2022 · página da edição', 'https://domantonio.fsspx.com.br/boletim-mensal-do-priorado-padre-anchieta-marco-2022/', 'Dados do caderno. Anexos indisponíveis na conferência.'],
  '2022-08': ['Boletim de agosto de 2022 · página da edição', 'https://domantonio.fsspx.com.br/boletim-mensal-do-priorado-padre-anchieta-agosto-2022/', 'Dados do caderno. Anexos indisponíveis na conferência.'],
  '2023-01': ['Boletim de janeiro de 2023', 'https://fsspx.com.br/media/ee3bb5aa-4781-56d7-a756-8c3a2a6f7d56/boletim-janeiro-2023.pdf'],
  '2023-03': ['Boletim de março de 2023', 'https://fsspx.com.br/media/f458988a-28a2-5989-a78d-3408240f144d/boletim-marco-2023.pdf'],
  '2024-08': ['Boletim de agosto de 2024', 'https://fsspx.com.br/media/606e776f-fac8-5741-ac5c-68f9a617e26d/boletim-agosto-2024.pdf'],
  '2025-01': ['Boletim de janeiro de 2025 · menção no caderno', caderno, 'Link direto a localizar'],
  '2025-07': ['Boletim de julho de 2025', 'https://fsspx.com.br/media/f92908f0-c469-5723-a68e-790ba97d4543/boletim-priorado-julho-2025.pdf'],
  '2026-02': ['Boletim de fevereiro de 2026', 'https://fsspx.com.br/media/4a92f669-55cd-5ae3-a35e-8a8c51393d47/boletim-priorado-fevereiro-2026.pdf'],
  '2026-05': ['Boletim de maio de 2026', 'https://fsspx.com.br/media/99d9faa7-725a-500c-ae1f-2aaf1fcd7c80/boletim-prioradosp-maio-2026.pdf'],
  '2026-06': ['Boletim de junho de 2026', 'https://fsspx.com.br/media/91505136-ae32-51a7-8b18-e372b6d4e851/boletim-prioradosp-junho-2026.pdf'],
  '2026-07': ['Boletim de julho de 2026', 'https://fsspx.com.br/media/e5fa7bc6-f60b-57ef-9158-9f6b4b19e7cc/boletim-prioradosp-julho-2026.pdf'],
  '2026-08': ['Boletim de agosto de 2026', 'https://fsspx.com.br/media/487bc0c7-05e9-5811-a328-9bc7a3b2bf25/boletim-prioradosp-agosto-2026.pdf'],
  '2026-12': ['Boletim de dezembro de 2026 · p. 4', 'https://fsspx.com.br/media/1147735a-5fca-523e-a22b-48a91b63c9f0/boletim-priorado-dezembro-2026.pdf#page=4'],
  arquivo: ['FSSPX Brasil · Índice dos boletins', arquivoAtual],
  noticias: ['FSSPX Brasil · Arquivo de notícias', 'https://fsspx.com.br/pt/fraternidade-sacerdotal-sao-pio-x-45733'],
};

export const pessoas = {
  lambilliotte: { nome: 'Pe. Lambilliotte', busca: 'Lambilliote' },
  herrera: { nome: 'Pe. Carlos Emmanuel Herrera' },
  danjou: { nome: 'Pe. Joël Danjou' },
  maret: { nome: 'Pe. Daniel Maret' },
  rivero: { nome: 'Pe. Alejandro Rivero' },
  gotte: { nome: 'Pe. Aníbal Götte' },
  rodolfo: { nome: 'Pe. Rodolfo Eccard Vieira', grupo: 'Vínculo a confirmar' },
  montagut: { nome: 'Pe. Juan María de Montagut Puertollano' },
  fabio: { nome: 'Pe. Fábio Calixto' },
  aureo: { nome: 'Pe. Áureo Mendes da Silva Filho' },
  luiz: { nome: 'Pe. Luiz Cláudio Camargo' },
  mouroux: { nome: 'Pe. Jean-François Mouroux', busca: 'Padre Francisco' },
  santiago: { nome: 'Pe. Santiago Caliri' },
  olivieri: { nome: 'Pe. Olivieri Alberto Toti Neto' },
  fernando: { nome: 'Pe. Fernando Pereira' },
  marcelo: { nome: 'Pe. Marcelo Oliveira Jiménez' },
  cormack: { nome: 'Pe. Cormack McCall' },
  raphael: { nome: 'Pe. Raphael Diniz da Silva' },
  reinaldo: { nome: 'Pe. Reinaldo Barbosa' },
  tarcisio: { nome: 'Pe. Tarcísio Ferreira da Costa' },
  denis: { nome: 'Pe. Denis Quigley' },
  joao: { nome: 'Pe. João Maria Ferreira da Costa' },
  canepa: { nome: 'Pe. Francisco José Canepa Muskett' },
  vincent: { nome: 'Pe. Vincent Richter' },
  henryk: { nome: 'Pe. Henryk Komenda', grupo: 'Sacerdote associado' },
  lourenco: { nome: 'Dom Lourenço Fleichman, OSB', grupo: 'Colaborador' },
  jean: { nome: 'Pe. Jean de la Croix, OSB', grupo: 'Antecedente' },
  fellay: { nome: 'Dom Bernard Fellay', grupo: 'Visitante' },
  juliano: { nome: 'Pe. Juliano de Souza', grupo: 'Ministério no exterior' },
};

function local(nome, uf, lat, lng, perfil = {}) {
  return { nome, uf, lat, lng, ...perfil };
}

export const locais = {
  santa: local('Santa Maria', 'RS', -29.6868, -53.8149, { casa: 'Priorado Imaculado Coração de Maria', rotulo: 'left' }),
  sp: local('São Paulo', 'SP', -23.5329, -46.6395, { casa: 'Priorado Padre Anchieta', rotulo: 'bottom' }),
  aruja: local('Arujá', 'SP', -23.3965, -46.32, { casa: 'Casa Dom Vital' }),
  arraial: local('Arraial Novo', 'RJ', -21.1331, -41.6779, { casa: 'Priorado São Sebastião', municipio: 'Bom Jesus do Itabapoana', rotulo: 'right' }),
  campinas: local('Campinas', 'SP', -22.9053, -47.0659),
  bh: local('Belo Horizonte', 'MG', -19.9102, -43.9266),
  passos: local('Passos', 'MG', -20.7193, -46.609),
  ribeirao: local('Ribeirão Preto', 'SP', -21.1699, -47.8099),
  cravinhos: local('Cravinhos', 'SP', -21.338, -47.7324, { busca: 'Ribeirão Preto' }),
  rio: local('Rio de Janeiro', 'RJ', -22.9129, -43.2003),
  niteroi: local('Niterói', 'RJ', -22.8832, -43.1034),
  anapolis: local('Anápolis', 'GO', -16.3281, -48.953),
  cuiaba: local('Cuiabá', 'MT', -15.601, -56.0974),
  campo: local('Campo Grande', 'MS', -20.4486, -54.6295),
  sorocaba: local('Sorocaba', 'SP', -23.4969, -47.4451),
  itapetininga: local('Itapetininga', 'SP', -23.5886, -48.0483),
  fortaleza: local('Fortaleza', 'CE', -3.71664, -38.5423, { rotulo: 'right' }),
  curitiba: local('Curitiba', 'PR', -25.4195, -49.2646),
  saoluis: local('São Luís', 'MA', -2.53874, -44.2825),
  parnaiba: local('Parnaíba', 'PI', -2.90585, -41.7754),
  teresina: local('Teresina', 'PI', -5.09194, -42.8034),
  indaiatuba: local('Indaiatuba', 'SP', -23.0816, -47.2101),
  itatiba: local('Itatiba', 'SP', -23.0035, -46.8464),
  riopreto: local('São José do Rio Preto', 'SP', -20.8113, -49.3758),
  vitoria: local('Vitória', 'ES', -20.3155, -40.3128),
  piuma: local('Piúma', 'ES', -20.8334, -40.7268),
  cascavel: local('Cascavel', 'PR', -24.9573, -53.459),
};

export const tipos = {
  casa: { nome: 'Casas e priorados', singular: 'Casa ou priorado' },
  missao: { nome: 'Missões', singular: 'Missão' },
  movimento: { nome: 'Nomeações e transferências', singular: 'Nomeação ou transferência' },
  atividade: { nome: 'Atividades e visitas', singular: 'Atividade ou visita' },
  instituicao: { nome: 'Marcos institucionais', singular: 'Marco institucional' },
};

export const registros = [];

function marco(id, data, tipo, lugares, padres, titulo, texto, referencias, extras = {}) {
  registros.push({ id, data, tipo, lugares, padres, titulo, texto, referencias, ...extras });
}

function equipe(data, lugar, padres, texto) {
  marco(`equipe-${data}-${lugar}`, data, 'casa', [lugar], padres, locais[lugar].casa, texto, [data]);
}

function missoes(data, atribuicoes) {
  for (const [lugar, padres] of Object.entries(atribuicoes)) {
    const nome = lugar === 'cravinhos' ? 'Cravinhos / Ribeirão Preto' : locais[lugar].nome;
    marco(`missao-${data}-${lugar}`, data, 'missao', [lugar], padres, `Missão de ${nome}`,
      'Atribuição apostólica registrada na edição. A residência é tratada nos registros das casas.', [data]);
  }
}

marco('antecedentes', null, 'atividade', ['santa'], ['jean'], 'Assistência anterior a 1999',
  'Sacerdotes de Campos e o beneditino Pe. Jean de la Croix já atendiam a comunidade de Santa Maria.', ['danjou'], { rotulo: 'Antes de 1999' });
marco('lambilliotte-santa-maria', '1999-10', 'movimento', ['santa'], ['lambilliotte'], 'Primeira nomeação para Santa Maria',
  'O Pe. Lambilliotte foi nomeado para Santa Maria, no Rio Grande do Sul. É a primeira nomeação residencial identificada no levantamento.', ['danjou'], { destaque: true });
marco('herrera-santa-maria', '1999', 'movimento', ['santa'], ['herrera'], 'Um segundo sacerdote em Santa Maria',
  'O Pe. Carlos Emmanuel Herrera, do Chile, foi nomeado pouco depois do Pe. Lambilliotte. A data exata segue em aberto.', ['danjou'], { ate: 2000, rotulo: 'c. 1999–2000' });
marco('priorado-santa-maria', '2001', 'casa', ['santa'], [], 'Abertura do primeiro priorado',
  'A FSSPX abriu formalmente o Priorado Imaculado Coração de Maria em Santa Maria.', ['autonomia'], { destaque: true });
marco('danjou-prior', '2001', 'casa', ['santa'], ['danjou'], 'Pe. Joël Danjou, prior de Santa Maria',
  'O autor do relato sobre o início da missão brasileira é apresentado como prior de Santa Maria. O período exato de seu mandato é desconhecido.', ['danjou'], { ate: 2005, rotulo: 'Primeira metade dos anos 2000' });
marco('carta-superior', '2002-06', 'instituicao', [], [], 'Comunidades brasileiras na carta do Superior Geral',
  'A carta n.º 62 registra a procura pelo apostolado da Fraternidade no Brasil.', ['carta']);
marco('missoes-de-santa-maria', '2002', 'missao', ['santa', 'sp', 'campinas', 'bh', 'passos'], [], 'Missões mensais a partir de Santa Maria',
  'O relato do Pe. Danjou situa o início do atendimento mensal a São Paulo, Campinas, Belo Horizonte e Passos. As viagens individuais e seus responsáveis seguem em aberto.', ['danjou'],
  { rotulo: 'Fim de 2002', destaque: true, ligacoes: [['santa', 'sp'], ['santa', 'campinas'], ['santa', 'bh'], ['santa', 'passos']] });
marco('priorado-anchieta', '2005', 'casa', ['sp'], [], 'Estabelecimento do priorado paulista',
  'A retrospectiva alemã citada no caderno situa a abertura do segundo priorado brasileiro em 2005.', ['caderno'], { destaque: true });
marco('primeira-pedra', '2009-10-24', 'atividade', ['sp'], ['fellay'], 'Bênção da primeira pedra da igreja paulista',
  'O levantamento registra a presença de Dom Bernard Fellay como visitante na bênção da primeira pedra da igreja do Priorado Padre Anchieta.', ['caderno']);
marco('equipe-2010-sp', '2010-08', 'casa', ['sp'], ['maret', 'rivero', 'gotte'], 'Primeira equipe paulista identificada',
  'O registro de agosto identifica o Pe. Daniel Maret como prior, com os padres Alejandro Rivero e Aníbal Götte na comunidade.', ['caderno']);
marco('rodolfo-rio-niteroi', '2011', 'missao', ['rio', 'niteroi'], ['rodolfo'], 'Apostolado no Rio de Janeiro e em Niterói',
  'Há registro de atividade do Pe. Rodolfo Eccard Vieira nas duas cidades. Sua residência e seu vínculo institucional exato seguem em pesquisa.', ['caderno']);
marco('ribeirao-2013', '2013', 'missao', ['ribeirao'], [], 'Fundação da missão de Ribeirão Preto',
  'A missão foi estabelecida durante o priorado do Pe. Daniel Maret em São Paulo. A sucessão dos primeiros responsáveis está em aberto.', ['caderno']);
marco('maret-prior-2013', '2013', 'casa', ['sp'], ['maret'], 'Pe. Daniel Maret no priorado paulista',
  'A fundação da missão de Ribeirão Preto é registrada no caderno durante o priorado do Pe. Maret.', ['caderno']);
marco('aureo-santa', '2013', 'movimento', ['santa'], ['aureo'], 'Primeira nomeação do Pe. Áureo',
  'Segundo o levantamento, foi destinado a Santa Maria depois da ordenação em La Reja.', ['caderno']);
marco('priorado-sao-sebastiao', '2014', 'casa', ['arraial'], [], 'Fundação do Priorado São Sebastião',
  'O terceiro priorado brasileiro abriu em Arraial Novo, na região de Calheiros, município de Bom Jesus do Itabapoana.', ['autonomia'], { destaque: true });
marco('aureo-arraial', null, 'casa', ['arraial'], ['aureo'], 'Pe. Áureo no Priorado São Sebastião',
  'O caderno registra o Pe. Áureo como prior, com datas de início e fim a estabelecer.', ['caderno']);
marco('aureo-es', null, 'missao', ['vitoria', 'piuma'], ['aureo'], 'Apostolado no Espírito Santo',
  'O levantamento associa o Pe. Áureo ao atendimento em Vitória e Piúma, vinculado ao Priorado São Sebastião. O período segue em aberto.', ['caderno']);
marco('montagut-prior', '2016-12', 'casa', ['sp'], ['montagut'], 'Pe. Montagut, prior em São Paulo',
  'O Pe. Juan María de Montagut figura como prior em dezembro de 2016. O comunicado de 2017 também o identifica nessa função.', ['caderno', 'autonomia']);
marco('montagut-anapolis', '2016-12', 'atividade', ['anapolis'], ['montagut'], 'Registro de atividade em Anápolis',
  'O caderno identifica a presença do Pe. Montagut. A natureza institucional do atendimento à comunidade permanece em pesquisa.', ['caderno']);
marco('casa-autonoma', '2017-03-19', 'instituicao', ['sp'], ['montagut'], 'Criação da Casa Autônoma do Brasil',
  'A Fraternidade constituiu a Casa Autônoma do Brasil, sob direção do então prior de São Paulo, Pe. Juan María de Montagut. O caderno registra 10 sacerdotes, 3 priorados e 16 centros de Missa na ocasião.',
  ['autonomia', 'caderno'], { destaque: true });
marco('luiz-santa-2017', '2017', 'atividade', ['santa'], ['luiz'], 'Pe. Luiz Cláudio em Santa Maria',
  'Primeira atividade em Santa Maria identificada para o Pe. Luiz Cláudio Camargo.', ['caderno']);
marco('fabio-inicio', '2018', 'casa', ['sp'], ['fabio'], 'Início estimado do apostolado do Pe. Fábio',
  'A despedida de janeiro de 2023 menciona cinco anos de apostolado. A data formal da chegada segue em aberto.', ['2023-01'], { rotulo: 'c. 2018' });
marco('mouroux-inicio', '2019', 'movimento', [], ['mouroux'], 'Chegada estimada do Pe. Mouroux ao Brasil',
  'A despedida menciona sete anos de apostolado. A primeira nomeação e o local de chegada ainda precisam ser documentados.', ['2026-08'], { rotulo: 'c. 2019' });
marco('luiz-santa-2019', '2019', 'atividade', ['santa'], ['luiz'], 'Cursos de formação em Santa Maria',
  'O Pe. Luiz Cláudio Camargo ministrava cursos de formação no priorado.', ['caderno']);
marco('sermoes-2020', '2020', 'atividade', [], ['mouroux', 'olivieri', 'fabio'], 'Sermões publicados durante a pandemia',
  'O arquivo brasileiro reúne sermões dos três sacerdotes em abril e maio de 2020. Os locais de registro são tratados como desconhecidos.', ['sermoes'], { rotulo: 'Abril–maio de 2020' });
marco('mouroux-prior-2020', '2020-12', 'casa', ['sp'], ['mouroux'], 'Pe. Mouroux como prior em São Paulo',
  'A edição mais antiga localizada no arquivo de boletins paulistas identifica o Pe. Jean-François Mouroux como prior.', ['2020-12', 'caderno']);
equipe('2021-05', 'sp', ['mouroux', 'herrera', 'fabio', 'fernando', 'joao'],
  'Cinco sacerdotes no Priorado Padre Anchieta, sob o Pe. Mouroux. O Pe. João Maria já aparece nesta edição.');
equipe('2021-05', 'aruja', ['montagut', 'maret', 'olivieri'],
  'Três sacerdotes na Casa Dom Vital. O Pe. Montagut era superior e o Pe. Olivieri acumulava secretaria e economia.');
missoes('2021-05', {
  campinas: ['fabio'], cravinhos: ['herrera'], sorocaba: ['olivieri'], itapetininga: ['olivieri'],
  passos: ['herrera'], campo: ['olivieri'], cuiaba: ['fabio'],
});
marco('fortaleza-2021', '2021-05', 'missao', ['fortaleza'], ['lourenco'], 'Atendimento em Fortaleza',
  'A edição menciona Dom Lourenço e outros sacerdotes que o levantamento ainda não individualizou.', ['2021-05']);
marco('juliano-cascavel', '2021-09-14', 'atividade', ['cascavel'], ['juliano'], 'Falecimento do Pe. Juliano de Souza',
  'O sacerdote brasileiro exercia seu ministério em Bogotá, na Colômbia, e faleceu em Cascavel. O caderno não localizou uma nomeação residencial brasileira.', ['caderno', 'noticias']);
equipe('2022-03', 'sp', ['mouroux', 'herrera', 'fabio', 'fernando', 'marcelo'],
  'Cinco sacerdotes registrados na composição paulista transcrita no caderno. O Pe. Mouroux é identificado como prior.');
equipe('2022-03', 'aruja', ['montagut', 'maret', 'olivieri', 'santiago'],
  'Quatro sacerdotes aparecem na Casa Dom Vital. O Pe. Olivieri consta como secretário e o Pe. Santiago como ecônomo.');
marco('tarcisio-2022', '2022', 'atividade', ['santa'], ['tarcisio'], 'Pe. Tarcísio em Santa Maria',
  'O caderno registra atividade no Priorado Imaculado Coração de Maria em 2022, com mandato e residência formal a estabelecer.', ['caderno']);
marco('total-nacional-2022', '2022-08', 'instituicao', [], [], 'Anúncio de 15 sacerdotes no Brasil',
  'O boletim anunciou um contingente nacional de 15 sacerdotes. A lista nominal e a distribuição desse total ainda não foram recuperadas.', ['2022-08']);
equipe('2023-01', 'sp', ['mouroux', 'herrera', 'fabio', 'fernando', 'marcelo', 'cormack'],
  'Seis sacerdotes aparecem na lista do Priorado Padre Anchieta, incluindo os padres Fábio e Marcelo, cujas transferências são anunciadas na mesma edição.');
equipe('2023-01', 'aruja', ['montagut', 'maret', 'olivieri', 'santiago'],
  'Quatro nomes na Casa Dom Vital, com o Pe. Montagut como superior, o Pe. Santiago como ecônomo e o Pe. Olivieri como secretário.');
marco('saidas-2023', '2023-01', 'movimento', ['sp'], ['fabio', 'marcelo'], 'Anúncio de duas transferências ao exterior',
  'O boletim anuncia o destino do Pe. Fábio Calixto para a Espanha e o do Pe. Marcelo Oliveira Jiménez para a Argentina. O mês da saída efetiva segue em aberto.', ['2023-01'], { destaque: true });
marco('maret-arraial', '2023-03', 'movimento', ['arraial', 'aruja'], ['maret'], 'Pe. Daniel Maret, de Arujá para Arraial Novo',
  'O boletim de março registra sua nomeação para o Priorado São Sebastião, após a passagem pela Casa Dom Vital.', ['2023-03', '2023-01'],
  { destaque: true, ligacoes: [['aruja', 'arraial']] });
marco('raphael-sp', '2023-03', 'movimento', ['sp'], ['raphael'], 'Pe. Raphael Diniz nomeado para São Paulo',
  'A edição registra a nomeação para o Priorado Padre Anchieta e já o lista na comunidade.', ['2023-03']);
equipe('2023-03', 'sp', ['mouroux', 'herrera', 'fernando', 'raphael', 'cormack'],
  'A composição publicada em março lista cinco sacerdotes em São Paulo, sob o Pe. Mouroux.');
equipe('2023-03', 'aruja', ['montagut', 'santiago', 'olivieri'],
  'Três sacerdotes aparecem na Casa Dom Vital depois da nomeação do Pe. Maret para o Rio de Janeiro.');
missoes('2023-03', {
  campinas: ['herrera'], cravinhos: ['cormack'], sorocaba: ['olivieri'], itapetininga: ['olivieri'],
  passos: ['herrera'], campo: ['olivieri'], cuiaba: ['fernando'], curitiba: ['reinaldo'], fortaleza: ['santiago'],
});
equipe('2024-08', 'sp', ['mouroux', 'herrera', 'fernando', 'raphael', 'cormack'],
  'A edição registra cinco sacerdotes no Priorado Padre Anchieta, sob o Pe. Mouroux.');
equipe('2024-08', 'aruja', ['montagut', 'santiago', 'olivieri'],
  'A edição registra os três responsáveis na Casa Dom Vital, com o Pe. Montagut como superior.');
missoes('2024-08', {
  campinas: ['herrera'], cravinhos: ['cormack'], sorocaba: ['olivieri'], itapetininga: ['olivieri'],
  passos: ['herrera'], campo: ['olivieri', 'raphael'], cuiaba: ['fernando'], curitiba: ['reinaldo'],
  fortaleza: ['santiago'], parnaiba: ['santiago'], teresina: ['santiago'], saoluis: ['santiago'],
});
marco('tarcisio-2024', '2024', 'atividade', ['santa'], ['tarcisio'], 'Novo registro do Pe. Tarcísio em Santa Maria',
  'O levantamento refere um registro audiovisual de atividade no mesmo priorado em 2024. A continuidade entre os registros permanece em aberto.', ['caderno']);
marco('denis-sp', '2025-01', 'movimento', ['sp'], ['denis'], 'Chegada anunciada do Pe. Denis',
  'O levantamento menciona o anúncio da chegada do Pe. Denis Quigley. Ele aparece na lista de julho.', ['2025-01', '2025-07']);
equipe('2025-07', 'sp', ['mouroux', 'fernando', 'denis', 'raphael', 'cormack'],
  'Cinco sacerdotes aparecem na lista de julho, sob o Pe. Mouroux.');
equipe('2025-07', 'aruja', ['montagut', 'santiago', 'herrera', 'olivieri', 'reinaldo'],
  'A lista de julho registra cinco sacerdotes na Casa Dom Vital. As datas exatas das mudanças dos padres Herrera e Reinaldo seguem em aberto.');
missoes('2025-07', {
  indaiatuba: ['herrera'], cravinhos: ['cormack'], sorocaba: ['olivieri'], itapetininga: ['olivieri'],
  passos: ['denis'], campo: ['denis', 'raphael'], cuiaba: ['fernando'], curitiba: ['reinaldo'],
  fortaleza: ['santiago'], parnaiba: ['olivieri'], teresina: ['olivieri'], saoluis: ['santiago'],
});
marco('joao-retorno', '2026-02', 'movimento', ['sp', 'itatiba'], ['joao'], 'Retorno do Pe. João Maria e direção do colégio',
  'O boletim registra sua nomeação para a direção do Colégio São José, em Itatiba, com residência no Priorado Padre Anchieta, em São Paulo.', ['2026-02']);
marco('canepa-aruja-maio', '2026-05', 'casa', ['aruja'], ['canepa'], 'Pe. Canepa na Casa Dom Vital',
  'O Pe. Francisco José Canepa Muskett figura na composição de Arujá em maio.', ['2026-05']);
marco('mouroux-despedida', '2026-06-13', 'atividade', ['itatiba'], ['mouroux'], 'Despedida do Pe. Mouroux em Itatiba',
  'O boletim de junho marcou sua despedida para 13 de junho, durante a festa junina. A edição de agosto registra a despedida do sacerdote.', ['2026-06', '2026-08']);
marco('mouroux-franca', '2026-06', 'movimento', ['sp'], ['mouroux'], 'Nomeação do Pe. Mouroux para a França',
  'A partida do Brasil foi anunciada para o fim de junho. O destino específico na França ainda precisa ser estabelecido.', ['2026-06']);
marco('joao-prior', '2026-07', 'movimento', ['sp'], ['joao', 'mouroux'], 'Pe. João Maria sucede o Pe. Mouroux',
  'O boletim de julho noticia a sucessão no Priorado Padre Anchieta. A edição de dezembro identifica o Pe. João Maria como prior.', ['2026-07', '2026-12'], { destaque: true });
marco('canepa-aruja-agosto', '2026-08', 'casa', ['aruja'], ['canepa'], 'Novo registro do Pe. Canepa em Arujá',
  'O Pe. Canepa ainda integra a lista da Casa Dom Vital em agosto.', ['2026-08']);
equipe('2026-12', 'sp', ['joao', 'fernando', 'denis', 'raphael', 'cormack', 'canepa'],
  'Seis sacerdotes aparecem no Priorado Padre Anchieta, sob o Pe. João Maria. O Pe. Canepa aparece agora na equipe paulista.');
equipe('2026-12', 'aruja', ['montagut', 'santiago', 'herrera', 'olivieri', 'reinaldo', 'vincent'],
  'Seis sacerdotes aparecem na Casa Dom Vital, incluindo o Pe. Vincent Richter. As duas casas paulistas somam doze nomes nesta edição. O total nacional permanece desconhecido.');
missoes('2026-12', {
  indaiatuba: ['herrera'], cravinhos: ['cormack'], sorocaba: ['olivieri'], itapetininga: ['olivieri'],
  passos: ['denis'], campo: ['denis', 'raphael'], cuiaba: ['fernando'], curitiba: ['fernando'],
  fortaleza: ['santiago'], parnaiba: ['olivieri'], teresina: ['olivieri'], saoluis: ['santiago'],
  riopreto: ['henryk'],
});
