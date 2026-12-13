import { fontes, locais, pessoas, registros, tipos } from './dados.js';

const primeiroAno = 1999;
const ultimoAno = 2026;
const limitesBrasil = [[-34.1, -74.6], [5.8, -33.8]];
const reducaoMovimento = matchMedia('(prefers-reduced-motion: reduce)');
const telaCompacta = matchMedia('(max-width: 720px), (max-height: 510px) and (pointer: coarse)');
const lerData = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const lerMes = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' });

const ui = Object.fromEntries([
  'busca', 'padre', 'tipo', 'limpar', 'ligacoes', 'mapa', 'aviso-mapa', 'ampliar', 'reduzir', 'reenquadrar',
  'painel', 'abrir-registros', 'fechar-registros', 'titulo-painel', 'periodo-painel', 'voltar-locais',
  'contagem', 'painel-rolagem', 'resultados', 'vazio', 'atalhos-marcos',
  'todos-registros', 'ano', 'ano-valor', 'marcas-anos', 'rotulos-anos', 'visao-geral', 'sem-data', 'anterior',
  'proximo', 'reproduzir', 'cronologia', 'alternar-tempo', 'detalhes-tempo', 'abrir-fontes', 'links-fontes', 'fontes',
].map(id => [id, document.getElementById(id)]));
const atlas = ui.mapa.closest('.atlas');

const estado = { periodo: null, local: null, realce: null, todos: false, timer: null };
const marcadores = new Map();
const ordenados = [...registros].sort((a, b) => chaveCronologica(a).localeCompare(chaveCronologica(b)));
let filtrados = ordenados;
let visiveis = ordenados;
let anos = [];

const mapa = L.map(ui.mapa, {
  zoomControl: false,
  minZoom: 2,
  maxZoom: 10,
  zoomSnap: .25,
  zoomDelta: .75,
  maxBounds: [[-58, -102], [27, -14]],
  maxBoundsViscosity: .8,
  zoomAnimation: !reducaoMovimento.matches,
});
mapa.attributionControl.setPrefix(false);
mapa.attributionControl.addAttribution('<a href="https://leafletjs.com/">Leaflet</a>');
const nomesGeograficos = L.layerGroup().addTo(mapa);
const ligacoes = L.layerGroup().addTo(mapa);
const pontos = L.markerClusterGroup({
  maxClusterRadius: zoom => zoom < 5 ? 29 : 22,
  showCoverageOnHover: false,
  spiderfyOnMaxZoom: true,
  animate: !reducaoMovimento.matches,
  iconCreateFunction(cluster) {
    const total = cluster.getChildCount();
    const casas = cluster.getAllChildMarkers().map(marcador => marcador.options.title);
    cluster.options.title = `${casas.join(' · ')}. Ampliar para explorar.`;
    return L.divIcon({ html: `<div>${total}</div>`, className: 'marker-cluster', iconSize: [29, 29] });
  },
}).addTo(mapa);

function fazerElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function semAcentos(texto) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function nomeLocal(id) {
  const local = locais[id];
  return `${local.nome}, ${local.uf}`;
}

function coordenadas(id) {
  const local = locais[id];
  return [local.lat, local.lng];
}

function nomeData(registro) {
  if (registro.rotulo) return registro.rotulo;
  if (!registro.data) return 'Data em aberto';
  if (registro.data.length === 4) return registro.data;
  const data = new Date(registro.data.length === 7 ? registro.data + '-01' : registro.data);
  const texto = registro.data.length === 7 ? lerMes.format(data) : lerData.format(data);
  return texto[0].toUpperCase() + texto.slice(1);
}

function chaveCronologica({ data }) {
  if (!data) return '9999';
  return data.length === 4 ? `${data}-12-31` : data;
}

function nomePeriodo() {
  if (estado.periodo === 'sem-data') return 'Sem ano definido';
  return estado.periodo ?? `${primeiroAno}–${ultimoAno}`;
}

function mostrarRegistros(aberto, focar = true) {
  ui.painel.hidden = !aberto;
  ui['abrir-registros'].hidden = aberto;
  ui['abrir-registros'].setAttribute('aria-expanded', String(aberto));
  if (focar) {
    const destino = aberto ? ui['titulo-painel'] : ui['abrir-registros'];
    destino.focus({ preventScroll: true });
  }
}

function mostrarDetalhesTempo(expandido) {
  ui['detalhes-tempo'].hidden = !expandido;
  ui['abrir-fontes'].hidden = !expandido;
  const rotulo = expandido ? 'Recolher linha do tempo' : 'Expandir linha do tempo';
  ui['alternar-tempo'].setAttribute('aria-expanded', String(expandido));
  ui['alternar-tempo'].setAttribute('aria-label', rotulo);
  ui['alternar-tempo'].title = rotulo;
  atlas.style.setProperty('--altura-tempo', `${ui.cronologia.offsetHeight}px`);
}

function existeNoAno(registro, ano) {
  if (!registro.data) return false;
  const inicio = Number(registro.data.slice(0, 4));
  return ano >= inicio && ano <= (registro.ate ?? inicio);
}

function fonteLista(ids, comNotas = true) {
  return ids.map(id => {
    const [nome, url, nota] = fontes[id];
    const item = fazerElemento('li');
    const link = fazerElemento('a', '', nome);
    link.href = url;
    item.append(link);
    if (nota && comNotas) item.append(fazerElemento('small', '', nota));
    return item;
  });
}

function atualizarBusca() {
  const termos = semAcentos(ui.busca.value).trim().split(/\s+/).filter(Boolean);
  const temFiltro = termos.length > 0 || ui.padre.value || ui.tipo.value;
  filtrados = ordenados.filter(registro =>
    (!ui.padre.value || registro.padres.includes(ui.padre.value)) &&
    (!ui.tipo.value || registro.tipo === ui.tipo.value) &&
    termos.every(termo => registro.busca.includes(termo))
  );
  anos = Array.from({ length: ultimoAno - primeiroAno + 1 }, (_, i) => primeiroAno + i)
    .filter(ano => filtrados.some(registro => existeNoAno(registro, ano)));
  ui.limpar.hidden = !temFiltro;
  estado.todos = Boolean(temFiltro);
  estado.local = null;
  estado.realce = null;
  renderizar();
}

function selecionarPeriodo(periodo) {
  estado.periodo = periodo;
  estado.local = null;
  estado.realce = null;
  renderizar();
}

function renderizar() {
  visiveis = filtrados.filter(registro => {
    if (estado.periodo === null) return true;
    if (estado.periodo === 'sem-data') return !registro.data;
    return existeNoAno(registro, estado.periodo);
  });
  atualizarPontos();
  atualizarPainel();
  atualizarCronologia();
}

function adicionarMarcadores() {
  for (const ano of [1999, 2005, 2011, 2017, 2022, 2026]) {
    const rotulo = fazerElemento('span', ano !== primeiroAno && ano !== ultimoAno ? 'intermediario' : '', ano);
    rotulo.style.left = `${((ano - primeiroAno) / (ultimoAno - primeiroAno)) * 100}%`;
    ui['rotulos-anos'].append(rotulo);
  }

  for (const [id, pessoa] of Object.entries(pessoas).sort((a, b) => a[1].nome.localeCompare(b[1].nome, 'pt-BR'))) {
    ui.padre.add(new Option(pessoa.nome, id));
  }

  for (const [id, tipo] of Object.entries(tipos)) {
    ui.tipo.add(new Option(tipo.nome, id));
  }
}

function marcarRealce() {
  for (const [id, marcador] of marcadores) {
    const icone = marcador.getElement();
    if (!icone) continue;
    icone.classList.toggle('ativo', estado.realce === id);
    icone.classList.toggle('inativo', Boolean(estado.local && estado.local !== id));
  }
}

function atualizarPontos() {
  pontos.clearLayers();
  marcadores.clear();

  for (const id of new Set(visiveis.flatMap(registro => registro.lugares))) {
    const local = locais[id];
    const icon = L.divIcon({
      html: '<span aria-hidden="true"></span>',
      className: 'ponto',
      iconSize: [24, 24],
    });
    const title = nomeLocal(id);
    const marcador = L.marker(coordenadas(id), { icon, title, alt: title, riseOnHover: true });
    marcador.bindTooltip(local.nome, {
      className: 'etiqueta-mapa local',
      direction: local.rotulo,
      offset: [0, 4],
      permanent: true,
    });
    marcador.on('click', () => {
      parar();
      estado.local = id;
      estado.realce = id;
      atualizarPainel();
      marcarRealce();
      mostrarRegistros(true);
    });
    marcador.on('add', () => {
      const icone = marcador.getElement();
      icone?.setAttribute('aria-label', title);
      icone?.classList.toggle('ativo', estado.realce === id);
      icone?.classList.toggle('inativo', Boolean(estado.local && estado.local !== id));
    });
    marcadores.set(id, marcador);
  }
  pontos.addLayers([...marcadores.values()]);
  atualizarLigacoes();
}

function atualizarLigacoes() {
  ligacoes.clearLayers();
  if (!ui.ligacoes.checked) return;
  for (const registro of visiveis) {
    for (const [origem, destino] of registro.ligacoes ?? []) {
      L.polyline([coordenadas(origem), coordenadas(destino)], {
        color: '#4f675a',
        weight: 1.5,
        dashArray: '5 6',
        opacity: .84,
        interactive: false,
      }).addTo(ligacoes);
    }
  }
}

function enquadrarBrasil() {
  mapa.fitBounds(limitesBrasil, {
    paddingTopLeft: [20, 18],
    paddingBottomRight: [20, ui.cronologia.offsetHeight + 18],
    animate: false,
  });
}

function verNoMapa(registro) {
  parar();
  const [local] = registro.lugares;
  const marcador = marcadores.get(local);
  if (!marcador) return;

  estado.realce = local;
  mostrarRegistros(false, false);
  marcarRealce();
  if (registro.lugares.length > 1) {
    mapa.fitBounds(registro.lugares.map(coordenadas), {
      animate: !reducaoMovimento.matches,
      paddingTopLeft: [36, 48],
      paddingBottomRight: [36, ui.cronologia.offsetHeight + 24],
      maxZoom: 8,
    });
  } else {
    mapa.fitBounds([marcador.getLatLng()], {
      animate: false,
      paddingBottomRight: [0, ui.cronologia.offsetHeight],
      maxZoom: Math.max(7, mapa.getZoom()),
    });
    pontos.zoomToShowLayer(marcador, () => marcador.openTooltip());
  }
  ui.mapa.focus({ preventScroll: true });
}

function montarRegistro(registro) {
  const item = fazerElemento('li');
  const cabeca = fazerElemento('button', 'marco-cabeca');
  const detalhes = fazerElemento('div', 'marco-detalhes');
  detalhes.id = `detalhes-${registro.id}`;
  detalhes.hidden = true;
  cabeca.type = 'button';
  cabeca.id = `marco-${registro.id}`;
  cabeca.setAttribute('aria-expanded', 'false');
  cabeca.setAttribute('aria-controls', detalhes.id);

  const local = registro.lugares.slice(0, 2).map(nomeLocal).join(' · ');
  const localTexto = registro.lugares.length > 2
    ? `${nomeLocal(registro.lugares[0])} · +${registro.lugares.length - 1} localidades`
    : local || 'Brasil · Local não indicado';
  const seta = fazerElemento('span', 'marco-seta');
  seta.setAttribute('aria-hidden', 'true');
  cabeca.append(
    fazerElemento('span', 'marco-data', nomeData(registro)),
    fazerElemento('span', 'marco-titulo', registro.titulo),
    fazerElemento('span', 'marco-local', localTexto),
    seta,
  );

  detalhes.append(fazerElemento('span', 'tipo-registro', tipos[registro.tipo].singular), fazerElemento('p', '', registro.texto));
  if (registro.padres.length) {
    const nomes = registro.padres.map(id => pessoas[id].nome);
    detalhes.append(fazerElemento('p', '', nomes.join(' · ')));
  }
  if (registro.lugares.length > 2) {
    detalhes.append(fazerElemento('p', '', registro.lugares.map(nomeLocal).join(' · ')));
  }
  const listaFontes = fazerElemento('ul');
  listaFontes.append(...fonteLista(registro.referencias));
  detalhes.append(listaFontes);
  if (registro.lugares.length) {
    const mostrar = fazerElemento('button', 'texto-botao', registro.lugares.length > 1 ? 'Ver localidades no mapa' : 'Ver localidade no mapa');
    mostrar.type = 'button';
    mostrar.addEventListener('click', () => verNoMapa(registro));
    detalhes.append(mostrar);
  }

  cabeca.addEventListener('click', () => {
    parar();
    detalhes.hidden = !detalhes.hidden;
    cabeca.setAttribute('aria-expanded', String(!detalhes.hidden));
  });
  item.append(cabeca, detalhes);
  return item;
}

function atualizarPainel() {
  const registrosPainel = estado.local ? visiveis.filter(registro => registro.lugares.includes(estado.local)) : visiveis;
  const destaque = estado.periodo === null && !estado.todos && !estado.local;
  const lista = destaque ? registrosPainel.filter(registro => registro.destaque) : registrosPainel;
  ui['titulo-painel'].textContent = estado.local ? nomeLocal(estado.local) : destaque ? 'Marcos em destaque' : 'Registros históricos';
  ui['periodo-painel'].textContent = nomePeriodo();
  ui.contagem.textContent = `${registrosPainel.length} ${registrosPainel.length === 1 ? 'registro' : 'registros'}`;
  ui['voltar-locais'].hidden = !estado.local;
  ui['todos-registros'].hidden = !destaque || lista.length === registrosPainel.length;
  ui.vazio.hidden = lista.length !== 0;
  ui.vazio.textContent = estado.periodo === null
    ? 'Nenhum registro corresponde aos filtros. Ajuste a busca ou limpe os filtros.'
    : 'Nenhum registro neste recorte. Escolha outro ano ou explore todo o período.';
  ui.resultados.replaceChildren(...lista.map(montarRegistro));
  ui['painel-rolagem'].scrollTop = 0;
}

function atualizarAtalhos() {
  const marcos = estado.periodo === null && !estado.todos
    ? visiveis.filter(registro => registro.destaque)
    : visiveis;
  const lista = marcos.map(registro => {
    const item = fazerElemento('li');
    const botao = fazerElemento('button');
    botao.type = 'button';
    botao.append(fazerElemento('small', '', nomeData(registro)), document.createTextNode(registro.titulo));
    botao.addEventListener('click', () => {
      parar();
      if (estado.periodo === null) {
        selecionarPeriodo(registro.data ? Number(registro.data.slice(0, 4)) : 'sem-data');
      }
      estado.local = null;
      estado.realce = registro.lugares[0];
      atualizarPainel();
      marcarRealce();
      mostrarRegistros(true, false);
      const controle = document.getElementById(`marco-${registro.id}`);
      controle.click();
      controle.focus();
    });
    item.append(botao);
    return item;
  });
  ui['atalhos-marcos'].replaceChildren(...lista);
  ui['atalhos-marcos'].scrollLeft = 0;
}

function anoVizinho(direcao) {
  const referencia = typeof estado.periodo === 'number'
    ? estado.periodo
    : direcao > 0 ? -Infinity : Infinity;
  return direcao > 0 ? anos.find(ano => ano > referencia) : anos.findLast(ano => ano < referencia);
}

function atualizarCronologia() {
  const anoAtivo = typeof estado.periodo === 'number';
  const nome = nomePeriodo();
  ui.ano.value = anoAtivo ? estado.periodo : primeiroAno;
  ui.ano.setAttribute('aria-valuetext', String(nome));
  ui.ano.classList.toggle('geral', !anoAtivo);
  ui['ano-valor'].textContent = estado.periodo === 'sem-data' ? 'Sem ano' : nome;
  ui['visao-geral'].setAttribute('aria-pressed', String(estado.periodo === null));
  ui['sem-data'].setAttribute('aria-pressed', String(estado.periodo === 'sem-data'));
  ui['sem-data'].hidden = !filtrados.some(registro => !registro.data) && estado.periodo !== 'sem-data';
  ui.anterior.disabled = anoVizinho(-1) === undefined;
  ui.proximo.disabled = anoVizinho(1) === undefined;
  ui.reproduzir.disabled = anos.length === 0;
  const marcas = anos.map(ano => {
    const marca = fazerElemento('i', ano === estado.periodo ? 'atual' : '');
    marca.style.left = `${((ano - primeiroAno) / (ultimoAno - primeiroAno)) * 100}%`;
    return marca;
  });
  ui['marcas-anos'].replaceChildren(...marcas);
  atualizarAtalhos();
}

function botaoReproducao(ativo) {
  const rotulo = ativo ? 'Pausar linha do tempo' : 'Reproduzir linha do tempo';
  ui.reproduzir.setAttribute('aria-pressed', String(ativo));
  ui.reproduzir.setAttribute('aria-label', rotulo);
  ui.reproduzir.title = rotulo;
}

function parar() {
  if (estado.timer === null) return;
  clearInterval(estado.timer);
  estado.timer = null;
  botaoReproducao(false);
}

function reproduzir() {
  if (estado.timer !== null) {
    parar();
    return;
  }
  if (!anos.length) return;

  if (!anos.includes(estado.periodo) || anoVizinho(1) === undefined) {
    selecionarPeriodo(anoVizinho(1) ?? anos[0]);
  }
  if (anoVizinho(1) === undefined) return;
  botaoReproducao(true);
  estado.timer = setInterval(() => {
    const proximo = anoVizinho(1);
    if (proximo !== undefined) selecionarPeriodo(proximo);
    if (anoVizinho(1) === undefined) parar();
  }, 2600);
}

function ativarEventos() {
  ui['abrir-registros'].addEventListener('click', () => {
    parar();
    mostrarRegistros(true);
  });
  ui['fechar-registros'].addEventListener('click', () => mostrarRegistros(false));
  ui.painel.addEventListener('keydown', evento => {
    if (evento.key === 'Escape') mostrarRegistros(false);
  });
  ui['alternar-tempo'].addEventListener('click', () => mostrarDetalhesTempo(ui['detalhes-tempo'].hidden));
  telaCompacta.addEventListener('change', () => mostrarDetalhesTempo(!telaCompacta.matches));
  new ResizeObserver(() => {
    atlas.style.setProperty('--altura-tempo', `${ui.cronologia.offsetHeight}px`);
  }).observe(ui.cronologia);

  for (const [elemento, evento] of [[ui.busca, 'input'], [ui.padre, 'change'], [ui.tipo, 'change']]) {
    elemento.addEventListener(evento, () => {
      parar();
      atualizarBusca();
    });
  }
  ui.limpar.addEventListener('click', () => {
    parar();
    ui.busca.value = '';
    ui.padre.value = '';
    ui.tipo.value = '';
    atualizarBusca();
    ui.busca.focus();
  });
  ui['todos-registros'].addEventListener('click', () => {
    estado.todos = true;
    atualizarPainel();
    ui['titulo-painel'].focus({ preventScroll: true });
  });
  ui['voltar-locais'].addEventListener('click', () => {
    estado.local = null;
    estado.realce = null;
    atualizarPainel();
    marcarRealce();
    ui['titulo-painel'].focus({ preventScroll: true });
  });
  ui.ligacoes.addEventListener('change', atualizarLigacoes);
  ui.ampliar.addEventListener('click', () => mapa.zoomIn());
  ui.reduzir.addEventListener('click', () => mapa.zoomOut());
  ui.reenquadrar.addEventListener('click', enquadrarBrasil);
  mapa.on('dragstart', parar);
  mapa.on('zoomend', () => {
    ui.ampliar.disabled = mapa.getZoom() >= mapa.getMaxZoom();
    ui.reduzir.disabled = mapa.getZoom() <= mapa.getMinZoom();
    atualizarNomesGeograficos();
  });
  new ResizeObserver(() => mapa.invalidateSize({ pan: false })).observe(ui.mapa);

  ui.ano.addEventListener('input', () => {
    parar();
    selecionarPeriodo(Number(ui.ano.value));
  });
  ui.ano.addEventListener('click', () => {
    if (typeof estado.periodo !== 'number') selecionarPeriodo(Number(ui.ano.value));
  });
  ui.ano.addEventListener('keydown', evento => {
    const anoAtual = Number(ui.ano.value);
    const alvos = {
      ArrowLeft: anoAtual - 1, ArrowDown: anoAtual - 1,
      ArrowRight: anoAtual + 1, ArrowUp: anoAtual + 1,
      Home: primeiroAno, End: ultimoAno, ' ': anoAtual, Enter: anoAtual,
    };
    if (!Object.hasOwn(alvos, evento.key)) return;
    evento.preventDefault();
    parar();
    selecionarPeriodo(Math.min(ultimoAno, Math.max(primeiroAno, alvos[evento.key])));
  });
  for (const [botao, periodo] of [[ui['visao-geral'], null], [ui['sem-data'], 'sem-data']]) {
    botao.addEventListener('click', () => {
      parar();
      selecionarPeriodo(periodo);
      if (periodo === null) enquadrarBrasil();
    });
  }
  for (const [botao, direcao] of [[ui.anterior, -1], [ui.proximo, 1]]) {
    botao.addEventListener('click', () => {
      parar();
      const ano = anoVizinho(direcao);
      if (ano !== undefined) selecionarPeriodo(ano);
    });
  }
  ui.reproduzir.addEventListener('click', reproduzir);
  ui['abrir-fontes'].addEventListener('click', () => {
    parar();
    ui.fontes.showModal();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) parar();
  });
}

const unidadesMapa = [
  ['AC', -9.1, -70.2], ['AM', -4, -64.3], ['RR', 1.7, -62.1], ['RO', -10.6, -63.2],
  ['PA', -4.6, -53.8], ['AP', 1.3, -51.7], ['TO', -9.8, -48.5], ['MA', -5.6, -46.1],
  ['PI', -7.7, -42.3], ['CE', -5.7, -39.8], ['RN', -5.7, -36.5], ['PB', -7.2, -36.8],
  ['PE', -8.4, -38.1], ['AL', -9.5, -36.9], ['SE', -10.5, -37.3], ['BA', -12.8, -42.8],
  ['MT', -12.9, -56.5], ['MS', -19.8, -55.9], ['GO', -16.5, -51.2], ['DF', -15.7, -47.7],
  ['MG', -17.8, -44.7], ['ES', -19.2, -40.5], ['RJ', -22.3, -41.5], ['SP', -22.1, -49.4],
  ['PR', -24.5, -51.9], ['SC', -27.2, -50.8], ['RS', -29.5, -55.7],
];
const vizinhos = [
  ['COLÔMBIA', 2.6, -71.6], ['VENEZUELA', 8.4, -66.2], ['PERU', -9.4, -74.8], ['BOLÍVIA', -17.2, -64.5],
  ['PARAGUAI', -22.9, -59.9], ['ARGENTINA', -29, -63.5], ['URUGUAI', -32.85, -56.05],
];
const estadosPrincipais = new Set(['AM', 'PA', 'MT', 'BA', 'GO', 'MG', 'MS', 'PR', 'RS']);

function adicionarRotulo(texto, lat, lng, classe) {
  L.tooltip({
    permanent: true, direction: 'center', className: `etiqueta-mapa ${classe}`, interactive: false,
  }).setLatLng([lat, lng]).setContent(texto).addTo(nomesGeograficos);
}

function atualizarNomesGeograficos() {
  nomesGeograficos.clearLayers();
  const zoom = mapa.getZoom();
  for (const [uf, lat, lng] of unidadesMapa) {
    if (zoom >= 5 || estadosPrincipais.has(uf)) adicionarRotulo(uf, lat, lng, 'estado');
  }
  if (zoom < 7) {
    for (const [nome, lat, lng] of vizinhos) adicionarRotulo(nome, lat, lng, 'pais');
    adicionarRotulo('Oceano Atlântico', -14.3, -33.3, 'oceano');
  }
}

async function carregarCartografia() {
  const resultados = await Promise.allSettled([
    ['americas', { color: '#b4af90', fillColor: '#eae6cb' }, '<a href="https://www.naturalearthdata.com/">Natural Earth</a>'],
    ['brasil', { color: '#aaa88a', fillColor: '#f4edcc' }, '<a href="https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais/15774-malhas.html">IBGE</a>'],
  ].map(async ([arquivo, estilo, credito]) => {
    const resposta = await fetch(`./assets/${arquivo}.geojson`);
    if (!resposta.ok) throw new Error(arquivo);
    return { geometrias: await resposta.json(), estilo, credito };
  }));

  for (const resultado of resultados) {
    if (resultado.status === 'rejected') {
      ui['aviso-mapa'].hidden = false;
      ui['aviso-mapa'].textContent = 'Parte da cartografia ficou indisponível. Recarregue para tentar novamente. Os registros continuam acessíveis.';
      continue;
    }
    const { geometrias, estilo, credito } = resultado.value;
    L.geoJSON(geometrias, { style: { ...estilo, weight: .85, fillOpacity: 1, interactive: false } }).addTo(mapa);
    mapa.attributionControl.addAttribution(credito);
  }
  const grade = { color: '#a6a481', weight: .7, opacity: .36, dashArray: '2 6', interactive: false };
  for (let lat = -50; lat <= 20; lat += 10) {
    L.polyline([[lat, -90], [lat, -20]], grade).addTo(mapa);
  }
  for (let lng = -90; lng <= -20; lng += 10) {
    L.polyline([[-50, lng], [20, lng]], grade).addTo(mapa);
  }
  ligacoes.eachLayer(ligacao => ligacao.bringToFront());
}

for (const registro of registros) {
  const pessoasRegistro = registro.padres.flatMap(id => [pessoas[id].nome, pessoas[id].busca ?? '']);
  const locaisRegistro = registro.lugares.flatMap(id => {
    const local = locais[id];
    return [nomeLocal(id), local.casa, local.municipio ?? ''];
  });
  registro.busca = semAcentos([registro.titulo, ...pessoasRegistro, ...locaisRegistro].join(' '));
}

adicionarMarcadores();
ui['links-fontes'].append(...fonteLista(['caderno', 'danjou', 'autonomia', 'arquivo'], false));
ativarEventos();
mostrarDetalhesTempo(!telaCompacta.matches);
atualizarBusca();
enquadrarBrasil();
atualizarNomesGeograficos();
carregarCartografia();
