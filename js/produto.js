const p = acharProduto(new URLSearchParams(location.search).get('id'));

if (!p) {
  document.title = 'Produto não encontrado — ComparaTudo';
  $('notFound').classList.remove('hidden');
} else {
  document.title = `${p.nome} — ComparaTudo`;
  $('breadcrumbCat').textContent = CATEGORIAS[p.categoria];
  $('breadcrumbCat').href = `categorias.html?cat=${p.categoria}`;
  $('productImage').src = p.foto;
  $('productImage').alt = p.nome;
  $('productName').textContent = p.nome;
  $('productPrice').textContent = dinheiro(p.preco);
  $('productOldPrice').textContent = p.antes ? dinheiro(p.antes) : '';
  $('productBadge').textContent = desconto(p);
  $('productBadge').classList.toggle('hidden', !desconto(p));
  $('storeList').replaceChildren(...LOJAS.map((loja) => {
    const div = document.createElement('div');
    div.className = 'flex flex-col sm:flex-row items-center justify-between border border-slate-800 bg-slate-950/40 p-5 rounded-2xl gap-4 hover:border-slate-700 transition';
    div.innerHTML = `
      <div class="flex items-center gap-4 w-full sm:w-auto">
        <div class="w-28 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center text-center font-extrabold text-xs ${loja.cor}">${loja.selo}</div>
        <div>
          <h3 class="font-bold text-white text-sm">${loja.nome}</h3>
          <p class="text-xs text-slate-400">Preço, frete e estoque: veja no site</p>
        </div>
      </div>
      <a href="${loja.link(p.busca)}" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 active:scale-95 text-white text-center px-6 py-3 rounded-xl font-bold text-xs transition">Ver preço na loja ➔</a>`;
    return div;
  }));

  const pintar = () => {
    const e = lerFavoritos().includes(p.id);
    $('favButton').textContent = e ? '❤️ Nos favoritos' : '🤍 Favoritar';
    $('favButton').setAttribute('aria-pressed', String(e));
  };
  $('favButton').addEventListener('click', () => {
    const lista = lerFavoritos();
    guardarFavoritos(lista.includes(p.id) ? lista.filter((f) => f !== p.id) : [...lista, p.id]);
    pintar();
  });
  pintar();
  $('productPage').classList.remove('hidden');
}
