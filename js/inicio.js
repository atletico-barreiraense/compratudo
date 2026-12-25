let favoritos = lerFavoritos();
let categoria = 'todos';
const campos = [$('searchInput'), $('searchInputMobile')];

const coracao = (id) => {
  const e = favoritos.includes(id);
  return `<button type="button" data-fav="${id}" aria-pressed="${e}" aria-label="Favorito" class="absolute top-2.5 right-2.5 w-9 h-9 bg-slate-900/80 backdrop-blur-md hover:bg-slate-800 rounded-xl flex items-center justify-center text-xs transition border border-slate-700/80 active:scale-75 duration-200 shadow-md">${e ? '❤️' : '🤍'}</button>`;
};

function mostrar() {
  const busca = semAcento(campos[0].value).split(/\s+/);
  const lista = PRODUTOS.filter((p) => (categoria === 'todos' || p.categoria === categoria)
    && busca.every((b) => semAcento(`${p.nome} ${p.marca} ${CATEGORIAS[p.categoria]}`).includes(b)));
  $('productGrid').replaceChildren(...lista.map((p, i) => cartao(p, coracao(p.id), i * 0.05)));
  $('noResult').classList.toggle('hidden', lista.length > 0);
}

function contarFavoritos() {
  for (const id of ['favBadge', 'favBadgeMobile']) {
    $(id).textContent = favoritos.length;
    $(id).classList.toggle('hidden', favoritos.length === 0);
  }
}

let sumir = 0;
function avisar(texto, icone) {
  $('toastText').textContent = texto;
  $('toastIcon').textContent = icone;
  $('toast').classList.remove('-translate-y-20', 'opacity-0');
  clearTimeout(sumir);
  sumir = setTimeout(() => $('toast').classList.add('-translate-y-20', 'opacity-0'), 2500);
}

$('productGrid').addEventListener('click', (e) => {
  const botao = e.target.closest('[data-fav]');
  if (!botao) return;
  const id = botao.dataset.fav;
  favoritos = lerFavoritos(); // outra aba pode ter mudado a lista
  const tinha = favoritos.includes(id);
  favoritos = tinha ? favoritos.filter((f) => f !== id) : [...favoritos, id];
  const guardou = guardarFavoritos(favoritos);
  botao.textContent = tinha ? '🤍' : '❤️';
  botao.setAttribute('aria-pressed', String(!tinha));
  contarFavoritos();
  if (!guardou) avisar('Este navegador não deixou salvar.', '⚠️');
  else avisar(tinha ? 'Removido dos favoritos' : 'Adicionado aos favoritos!', tinha ? '🗑️' : '💖');
});

const LIGADO = ['bg-blue-600', 'text-white', 'shadow-lg', 'shadow-blue-600/30'];
const DESLIGADO = ['bg-slate-900', 'text-slate-300', 'border', 'border-slate-800', 'hover:bg-slate-800'];
document.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
  categoria = b.dataset.cat;
  document.querySelectorAll('[data-cat]').forEach((o) => {
    o.classList.remove(...(o === b ? DESLIGADO : LIGADO));
    o.classList.add(...(o === b ? LIGADO : DESLIGADO));
    o.setAttribute('aria-pressed', String(o === b));
  });
  mostrar();
}));

// As duas buscas (computador e celular) ficam sempre iguais
campos.forEach((c) => c.addEventListener('input', () => {
  campos.forEach((o) => { if (o !== c) o.value = c.value; });
  mostrar();
}));
$('mobileSearchButton').addEventListener('click', () => {
  if (!$('mobileSearchBox').classList.toggle('hidden')) $('searchInputMobile').focus();
});
// Voltou para a página, ou mexeu em outra aba: relê os favoritos
const reler = () => { favoritos = lerFavoritos(); contarFavoritos(); mostrar(); };
window.addEventListener('storage', reler);
window.addEventListener('pageshow', (e) => { if (e.persisted) reler(); });

$('productCount').textContent = PRODUTOS.length;
contarFavoritos();
mostrar();
