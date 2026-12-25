// Funções usadas por mais de uma página.
const $ = (id) => document.getElementById(id);
const acharProduto = (id) => PRODUTOS.find((p) => p.id === id) || null;
const dinheiro = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const desconto = (p) => (p.antes > p.preco ? `-${Math.round((1 - p.preco / p.antes) * 100)}%` : '');
// Para a busca: "Câmera" e "camera" são iguais
const semAcento = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// ---------- Dados guardados no aparelho ----------
// Outros sites do mesmo endereço dividem esse espaço: por isso tudo é conferido antes de usar.
function ler(chave) {
  try { return JSON.parse(localStorage.getItem(chave)); } catch { return null; }
}
function guardar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); return true; } catch { return false; }
}
function lerFavoritos() {
  const lista = ler('compraTudoFavs');
  return Array.isArray(lista) ? [...new Set(lista)].filter(acharProduto) : [];
}
const guardarFavoritos = (lista) => guardar('compraTudoFavs', lista);

/** Um cartão de produto. "botao" é o código do botão de coração ou de remover. */
function cartao(p, botao = '', atraso = 0) {
  const div = document.createElement('div');
  div.className = 'card-animate bg-slate-900/90 border border-slate-800/80 rounded-3xl p-3.5 md:p-4 flex flex-col justify-between hover:border-blue-500/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group';
  div.style.animationDelay = `${atraso}s`;
  div.innerHTML = `
    <div>
      <div class="h-40 md:h-48 bg-slate-950 rounded-2xl flex items-center justify-center relative mb-3.5 overflow-hidden border border-slate-800/50">
        <img src="${p.foto}" alt="${seguro(p.nome)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out opacity-90 group-hover:opacity-100">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
        ${desconto(p) ? `<span class="absolute top-2.5 left-2.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-xl shadow-lg">${desconto(p)}</span>` : ''}
        ${botao}
      </div>
      <h3 class="text-white font-bold text-xs md:text-sm leading-snug line-clamp-2 group-hover:text-blue-400 transition-colors mb-2">${seguro(p.nome)}</h3>
      <p class="text-slate-500 text-[11px] line-through min-h-[1rem]">${p.antes ? dinheiro(p.antes) : ''}</p>
      <p class="text-[10px] md:text-xs text-slate-400 mt-0.5">Preço de exemplo:</p>
      <p class="text-base md:text-xl font-black text-emerald-400 tracking-tight">${dinheiro(p.preco)}</p>
    </div>
    <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
      <span class="text-[10px] md:text-[11px] text-slate-400 font-semibold">${LOJAS.length} lojas</span>
      <a href="produto.html?id=${p.id}" class="bg-blue-600 hover:bg-blue-500 active:scale-95 text-white px-3.5 md:px-4 py-2 rounded-xl font-extrabold text-[11px] md:text-xs transition-all duration-200 shadow-md shadow-blue-600/30 whitespace-nowrap">Ver lojas →</a>
    </div>`;
  // Sem internet para a foto? Fica só o fundo, sem o ícone de imagem quebrada
  div.querySelector('img').addEventListener('error', (e) => e.target.classList.add('invisible'));
  return div;
}

function opcoesDeProdutos(select, escolhido) {
  for (const p of PRODUTOS) select.add(new Option(p.curto, p.id, false, p.id === escolhido));
}
