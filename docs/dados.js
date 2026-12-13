const caderno = 'https://github.com/laercioop/fsspx-map-br/blob/main/fsspx_brasil_trajetoria_sacerdotal_1999_2026.md';
const arquivoAtual = 'https://fsspx.com.br/pt/boletins-mensais-do-priorado-padre-anchieta';

export const fontes = {
  caderno: ['Caderno de pesquisa', caderno, 'Referência original a localizar'],
  danjou: ['Pe. Joël Danjou · Relato do apostolado no Brasil', 'https://fsspx.news/en/news/apostolate-society-saint-pius-x-brazil-9207'],
  autonomia: ['FSSPX Notícias · Casa Autônoma do Brasil', 'https://fsspx.news/en/news/society-st-pius-x-establishes-autonomous-house-brazil-1-sunday-lent-16233'],
  'sede-aruja': ['FSSPX Notícias · Retrospectiva do apostolado no Brasil', 'https://fsspx.de/de/news/fuenfzehn-patres-und-ein-ordensbruder-das-apostolat-der-bruderschaft-brasilien-46282'],
  '2020-12': ['Boletim de dezembro de 2020', 'https://domantonio.fsspx.com.br/boletim-mensal-do-priorado-padre-anchieta-dezembro-2020/'],
  '2021-05': ['Boletim de maio de 2021 · p. 3', 'https://domantonio.fsspx.com.br/wp-content/uploads/2021/05/boletim-maio-2021-3-724x1024.jpg'],
  '2022-03': ['Boletim de março de 2022 · página da edição', 'https://domantonio.fsspx.com.br/boletim-mensal-do-priorado-padre-anchieta-marco-2022/', 'Dados do caderno. Anexos indisponíveis na conferência.'],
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
};

export const pessoas = {
  lambilliotte: { nome: 'Pe. Lambilliotte', busca: 'Lambilliote' },
  herrera: { nome: 'Pe. Carlos Emmanuel Herrera' },
  danjou: { nome: 'Pe. Joël Danjou' },
  maret: { nome: 'Pe. Daniel Maret' },
  rivero: { nome: 'Pe. Alejandro Rivero' },
  gotte: { nome: 'Pe. Aníbal Götte' },
  montagut: { nome: 'Pe. Juan María de Montagut Puertollano' },
  fabio: { nome: 'Pe. Fábio Calixto' },
  aureo: { nome: 'Pe. Áureo Mendes da Silva Filho' },
  mouroux: { nome: 'Pe. Jean-François Mouroux', busca: 'Padre Francisco' },
  santiago: { nome: 'Pe. Santiago Caliri' },
  olivieri: { nome: 'Pe. Olivieri Alberto Toti Neto' },
  fernando: { nome: 'Pe. Fernando Pereira' },
  marcelo: { nome: 'Pe. Marcelo Oliveira Jiménez' },
  cormack: { nome: 'Pe. Cormack McCall' },
  raphael: { nome: 'Pe. Raphael Diniz da Silva' },
  reinaldo: { nome: 'Pe. Reinaldo Barbosa' },
  denis: { nome: 'Pe. Denis Quigley' },
  joao: { nome: 'Pe. João Maria Ferreira da Costa' },
  canepa: { nome: 'Pe. Francisco José Canepa Muskett' },
  vincent: { nome: 'Pe. Vincent Richter' },
};

function local(nome, uf, lat, lng, perfil = {}) {
  return { nome, uf, lat, lng, ...perfil };
}

export const locais = {
  santa: local('Santa Maria', 'RS', -29.6868, -53.8149, { casa: 'Priorado Imaculado Coração de Maria', rotulo: 'right' }),
  sp: local('São Paulo', 'SP', -23.5329, -46.6395, { casa: 'Priorado Padre Anchieta', rotulo: 'left' }),
  aruja: local('Arujá', 'SP', -23.3965, -46.32, { casa: 'Casa Dom Vital', rotulo: 'right' }),
  arraial: local('Arraial Novo', 'RJ', -21.1331, -41.6779, { casa: 'Priorado São Sebastião', municipio: 'Bom Jesus do Itabapoana', rotulo: 'top' }),
};

export const tipos = {
  casa: { nome: 'Equipes e casas', singular: 'Equipe ou casa sacerdotal' },
  movimento: { nome: 'Nomeações e transferências', singular: 'Nomeação ou transferência' },
};

export const registros = [];

function marco(id, data, tipo, lugares, padres, titulo, texto, referencias, extras = {}) {
  registros.push({ id, data, tipo, lugares, padres, titulo, texto, referencias, ...extras });
}

function equipe(data, lugar, padres, texto) {
  marco(`equipe-${data}-${lugar}`, data, 'casa', [lugar], padres, locais[lugar].casa, texto, [data], { residencia: lugar });
}

marco('lambilliotte-santa-maria', '1999-10', 'movimento', ['santa'], ['lambilliotte'], 'Primeira nomeação para Santa Maria',
  'O Pe. Lambilliotte foi nomeado para Santa Maria, no Rio Grande do Sul. É a primeira nomeação residencial identificada no levantamento.', ['danjou'], { destaque: true });
marco('herrera-santa-maria', '1999', 'movimento', ['santa'], ['herrera'], 'Um segundo sacerdote em Santa Maria',
  'O Pe. Carlos Emmanuel Herrera, do Chile, foi nomeado pouco depois do Pe. Lambilliotte. A data exata segue em aberto.', ['danjou'], { ate: 2000, rotulo: 'c. 1999–2000' });
marco('priorado-santa-maria', '2001', 'casa', ['santa'], [], 'Abertura do primeiro priorado',
  'A FSSPX abriu formalmente o Priorado Imaculado Coração de Maria em Santa Maria.', ['autonomia'], { destaque: true });
marco('danjou-prior', '2001', 'casa', ['santa'], ['danjou'], 'Pe. Joël Danjou, prior de Santa Maria',
  'O autor do relato sobre a instalação da Fraternidade no Brasil é apresentado como prior de Santa Maria. O período exato de seu mandato é desconhecido.', ['danjou'], { ate: 2005, rotulo: 'Primeira metade dos anos 2000' });
marco('priorado-anchieta', '2005', 'casa', ['sp'], [], 'Estabelecimento do priorado paulista',
  'A retrospectiva alemã citada no caderno situa a abertura do segundo priorado brasileiro em 2005.', ['caderno'], { destaque: true });
marco('equipe-2010-sp', '2010-08', 'casa', ['sp'], ['maret', 'rivero', 'gotte'], 'Primeira equipe paulista identificada',
  'O registro de agosto identifica o Pe. Daniel Maret como prior, com os padres Alejandro Rivero e Aníbal Götte na comunidade.', ['caderno']);
marco('maret-prior-2013', '2013', 'casa', ['sp'], ['maret'], 'Pe. Daniel Maret no priorado paulista',
  'O caderno ainda identifica o Pe. Maret como prior de São Paulo em 2013. A data de encerramento do mandato segue em aberto.', ['caderno']);
marco('aureo-santa', '2013', 'movimento', ['santa'], ['aureo'], 'Primeira nomeação do Pe. Áureo',
  'Segundo o levantamento, foi destinado a Santa Maria depois da ordenação em La Reja.', ['caderno']);
marco('priorado-sao-sebastiao', '2014', 'casa', ['arraial'], [], 'Fundação do Priorado São Sebastião',
  'O terceiro priorado brasileiro abriu em Arraial Novo, na região de Calheiros, município de Bom Jesus do Itabapoana.', ['autonomia'], { destaque: true });
marco('aureo-arraial', null, 'casa', ['arraial'], ['aureo'], 'Pe. Áureo no Priorado São Sebastião',
  'O caderno registra o Pe. Áureo como prior, com datas de início e fim a estabelecer.', ['caderno'], { residencia: 'arraial' });
marco('montagut-prior', '2016-12', 'casa', ['sp'], ['montagut'], 'Pe. Montagut, prior em São Paulo',
  'O Pe. Juan María de Montagut figura como prior em dezembro de 2016. O comunicado de 2017 também o identifica nessa função.', ['caderno', 'autonomia']);
marco('casa-autonoma', '2017-03-19', 'casa', ['sp'], ['montagut'], 'Equipe paulista na criação da Casa Autônoma',
  'O comunicado registra quatro residentes no priorado de São Paulo. Ele identifica o Pe. Juan María de Montagut como prior e anuncia sua nomeação para dirigir a Casa Autônoma do Brasil.',
  ['autonomia'], { destaque: true });
marco('mouroux-prior-2020', '2020-12', 'casa', ['sp'], ['mouroux'], 'Pe. Mouroux como prior em São Paulo',
  'O boletim de dezembro identifica o Pe. Jean-François Mouroux como prior. A composição completa de dezembro ainda precisa ser recuperada.', ['2020-12', 'caderno'],
  { residencia: 'sp', destaque: true });
marco('sede-aruja-2020', '2020', 'casa', ['aruja'], [], 'Sede da Casa Autônoma transferida para Arujá',
  'A retrospectiva da Fraternidade situa a transferência da sede para a Casa Dom Vital em 2020. A primeira lista nominal localizada para Arujá é de maio de 2021.', ['sede-aruja', '2021-05'],
  { destaque: true });
equipe('2021-05', 'sp', ['mouroux', 'herrera', 'fabio', 'fernando', 'joao'],
  'Cinco sacerdotes no Priorado Padre Anchieta, sob o Pe. Mouroux. O Pe. João Maria já aparece nesta edição.');
equipe('2021-05', 'aruja', ['montagut', 'maret', 'olivieri'],
  'Três sacerdotes na Casa Dom Vital. O Pe. Montagut era superior e o Pe. Olivieri acumulava secretaria e economia.');
equipe('2022-03', 'sp', ['mouroux', 'herrera', 'fabio', 'fernando', 'marcelo'],
  'Cinco sacerdotes registrados na composição paulista transcrita no caderno. O Pe. Mouroux é identificado como prior.');
equipe('2022-03', 'aruja', ['montagut', 'maret', 'olivieri', 'santiago'],
  'Quatro sacerdotes aparecem na Casa Dom Vital. O Pe. Olivieri consta como secretário e o Pe. Santiago como ecônomo.');
equipe('2023-01', 'sp', ['mouroux', 'herrera', 'fabio', 'fernando', 'marcelo', 'cormack'],
  'Seis sacerdotes aparecem na lista do Priorado Padre Anchieta, incluindo os padres Fábio e Marcelo, cujas transferências são anunciadas na mesma edição.');
equipe('2023-01', 'aruja', ['montagut', 'maret', 'olivieri', 'santiago'],
  'Quatro nomes na Casa Dom Vital, com o Pe. Montagut como superior, o Pe. Santiago como ecônomo e o Pe. Olivieri como secretário.');
marco('saidas-2023', '2023-01', 'movimento', ['sp'], ['fabio', 'marcelo'], 'Anúncio de duas transferências ao exterior',
  'O boletim anuncia o destino do Pe. Fábio Calixto para a Espanha e o do Pe. Marcelo Oliveira Jiménez para a Argentina. O mês da saída efetiva segue em aberto.', ['2023-01'], { destaque: true });
marco('maret-arraial', '2023-03', 'movimento', ['arraial', 'aruja'], ['maret'], 'Pe. Daniel Maret, de Arujá para Arraial Novo',
  'O boletim de março registra sua nomeação para o Priorado São Sebastião, após a passagem pela Casa Dom Vital.', ['2023-03', '2023-01'],
  { destaque: true, ligacoes: [['aruja', 'arraial']], residencia: 'arraial' });
marco('raphael-sp', '2023-03', 'movimento', ['sp'], ['raphael'], 'Pe. Raphael Diniz nomeado para São Paulo',
  'A edição registra a nomeação para o Priorado Padre Anchieta e já o lista na comunidade.', ['2023-03']);
equipe('2023-03', 'sp', ['mouroux', 'herrera', 'fernando', 'raphael', 'cormack'],
  'A composição publicada em março lista cinco sacerdotes em São Paulo, sob o Pe. Mouroux.');
equipe('2023-03', 'aruja', ['montagut', 'santiago', 'olivieri'],
  'Três sacerdotes aparecem na Casa Dom Vital depois da nomeação do Pe. Maret para o Rio de Janeiro.');
equipe('2024-08', 'sp', ['mouroux', 'herrera', 'fernando', 'raphael', 'cormack'],
  'A edição registra cinco sacerdotes no Priorado Padre Anchieta, sob o Pe. Mouroux.');
equipe('2024-08', 'aruja', ['montagut', 'santiago', 'olivieri'],
  'A edição registra os três responsáveis na Casa Dom Vital, com o Pe. Montagut como superior.');
marco('denis-sp', '2025-01', 'movimento', ['sp'], ['denis'], 'Chegada anunciada do Pe. Denis',
  'O levantamento menciona o anúncio da chegada do Pe. Denis Quigley. Ele aparece na lista de julho.', ['2025-01', '2025-07']);
equipe('2025-07', 'sp', ['mouroux', 'fernando', 'denis', 'raphael', 'cormack'],
  'Cinco sacerdotes aparecem na lista de julho, sob o Pe. Mouroux.');
equipe('2025-07', 'aruja', ['montagut', 'santiago', 'herrera', 'olivieri', 'reinaldo'],
  'A lista de julho registra cinco sacerdotes na Casa Dom Vital. As datas exatas das mudanças dos padres Herrera e Reinaldo seguem em aberto.');
marco('joao-retorno', '2026-02', 'movimento', ['sp'], ['joao'], 'Retorno do Pe. João Maria ao priorado paulista',
  'O boletim de fevereiro registra sua residência no Priorado Padre Anchieta, em São Paulo.', ['2026-02'], { residencia: 'sp' });
marco('canepa-aruja-maio', '2026-05', 'casa', ['aruja'], ['canepa'], 'Pe. Canepa na Casa Dom Vital',
  'O Pe. Francisco José Canepa Muskett figura na composição de Arujá em maio.', ['2026-05'], { residencia: 'aruja' });
marco('mouroux-franca', '2026-06', 'movimento', ['sp'], ['mouroux'], 'Nomeação do Pe. Mouroux para a França',
  'A partida do Brasil foi anunciada para o fim de junho. O destino específico na França ainda precisa ser estabelecido.', ['2026-06']);
marco('joao-prior', '2026-07', 'movimento', ['sp'], ['joao', 'mouroux'], 'Pe. João Maria sucede o Pe. Mouroux',
  'O boletim de julho noticia a sucessão no Priorado Padre Anchieta. A edição de dezembro identifica o Pe. João Maria como prior.', ['2026-07', '2026-12'], { destaque: true });
marco('canepa-aruja-agosto', '2026-08', 'casa', ['aruja'], ['canepa'], 'Novo registro do Pe. Canepa em Arujá',
  'O Pe. Canepa ainda integra a lista da Casa Dom Vital em agosto.', ['2026-08'], { residencia: 'aruja' });
equipe('2026-12', 'sp', ['joao', 'fernando', 'denis', 'raphael', 'cormack', 'canepa'],
  'Seis sacerdotes aparecem no Priorado Padre Anchieta, sob o Pe. João Maria. O Pe. Canepa aparece agora na equipe paulista.');
equipe('2026-12', 'aruja', ['montagut', 'santiago', 'herrera', 'olivieri', 'reinaldo', 'vincent'],
  'Seis sacerdotes aparecem na Casa Dom Vital, incluindo o Pe. Vincent Richter. As duas casas paulistas somam doze nomes nesta edição. O total nacional permanece desconhecido.');
