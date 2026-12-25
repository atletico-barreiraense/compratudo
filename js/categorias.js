const FAIXAS = [
  { nome: 'Qualquer preço', de: 0, ate: Infinity },
  { nome: 'Até R$ 3.000', de: 0, ate: 3000 },
  { nome: 'R$ 3.000 a R$ 4.500', de: 3000, ate: 4500 },
  { nome: 'Acima de R$ 4.500', de: 4500, ate: Infinity },
];
const pedida = new URLSearchParams(location.search).get('cat');
const LINHA = 'flex items-center gap-2 cursor-pointer py-1';

function opcao(tipo, nome, valor, texto, marcada) {
  const label = document.createElement('label');
  label.className = LINHA;
  const input = Object.assign(document.createElement('input'), { type: tipo, name: nome, value: valor, checked: marcada });
  label.append(input, texto);
  return label;
}
const categoriaAtual = () => document.querySelector('[name=cat]:checked').value;
const daCategoria = () => PRODUTOS.filter((p) => categoriaAtual() === '' || p.categoria === categoriaAtual());

function montarMarcas() {
  const lista = daCategoria();
  const marcas = [...new Set(lista.map((p) => p.marca))].sort();
  $('brandFilters').replaceChildren(...marcas.map((m) => opcao('checkbox', 'marca', m, `${m} (${lista.filter((p) => p.marca === m).length})`, false)));
}
function mostrar() {
  const marcas = [...document.querySelectorAll('[name=marca]:checked')].map((i) => i.value);
  const faixa = FAIXAS[Number(document.querySelector('[name=preco]:checked').value)];
  const lista = daCategoria().filter((p) => (marcas.length === 0 || marcas.includes(p.marca)) && p.preco >= faixa.de && p.preco <= faixa.ate);
  const titulo = CATEGORIAS[categoriaAtual()] || 'Todos os produtos';
  $('categoryTitle').textContent = titulo;
  document.title = `${titulo} — ComparaTudo`;
  $('resultCount').textContent = `${lista.length} ${lista.length === 1 ? 'produto encontrado' : 'produtos encontrados'}.`;
  $('categoryGrid').replaceChildren(...lista.map((p) => cartao(p)));
  $('noResult').classList.toggle('hidden', lista.length > 0);
}

const inicial = Object.hasOwn(CATEGORIAS, pedida ?? '') ? pedida : '';
$('categoryFilters').append(opcao('radio', 'cat', '', 'Todas', inicial === ''), ...Object.entries(CATEGORIAS).map(([id, nome]) => opcao('radio', 'cat', id, nome, id === inicial)));
$('priceFilters').append(...FAIXAS.map((f, i) => opcao('radio', 'preco', i, f.nome, i === 0)));
montarMarcas();
$('filters').addEventListener('change', (e) => {
  if (e.target.name === 'cat') montarMarcas();
  mostrar();
});
mostrar();
