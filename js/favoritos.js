const remover = (id) => `<button type="button" data-remover="${id}" aria-label="Remover dos favoritos" title="Remover dos favoritos" class="absolute top-2.5 right-2.5 w-9 h-9 bg-slate-900/80 hover:bg-rose-500/20 rounded-xl flex items-center justify-center text-xs transition border border-slate-700/80">❌</button>`;

function mostrar() {
  const lista = lerFavoritos().map(acharProduto);
  $('favoritesList').replaceChildren(...lista.map((p) => cartao(p, remover(p.id))));
  $('emptyFavorites').classList.toggle('hidden', lista.length > 0);
}
$('favoritesList').addEventListener('click', (e) => {
  const botao = e.target.closest('[data-remover]');
  if (!botao) return;
  guardarFavoritos(lerFavoritos().filter((f) => f !== botao.dataset.remover));
  mostrar();
});
window.addEventListener('storage', mostrar);
mostrar();
