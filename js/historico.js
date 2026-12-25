// O preço desejado fica só neste aparelho (o site não tem servidor e não envia e-mail).
const CHAVE = 'compraTudoMetas';
opcoesDeProdutos($('alertProduct'), 's23');

function lerMetas() {
  const m = ler(CHAVE);
  if (!m || typeof m !== 'object') return {};
  return Object.fromEntries(PRODUTOS.map((p) => [p.id, m[p.id]]).filter(([, v]) => Number.isFinite(v) && v > 0));
}
/** "3.500,00", "3500" ou "3500.50" → número (ou null) */
function lerPreco(texto) {
  let t = texto.replace(/[R$\s]/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return /^\d+(\.\d{1,2})?$/.test(t) && Number(t) > 0 ? Number(t) : null;
}
function mostrar() {
  const metas = lerMetas();
  const lista = PRODUTOS.filter((p) => metas[p.id]);
  $('goalList').replaceChildren(...lista.map((p) => {
    const linha = document.createElement('li');
    linha.className = 'flex items-center justify-between gap-3 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs';
    const texto = document.createElement('span');
    const chegou = p.preco <= metas[p.id];
    texto.textContent = `${chegou ? '✅' : '⏳'} ${p.curto}: quer pagar ${dinheiro(metas[p.id])}. Preço de exemplo: ${dinheiro(p.preco)}.`;
    const apagar = document.createElement('button');
    apagar.type = 'button';
    apagar.textContent = '❌';
    apagar.setAttribute('aria-label', `Apagar a meta de ${p.curto}`);
    apagar.className = 'px-2 py-1';
    apagar.addEventListener('click', () => { const m = lerMetas(); delete m[p.id]; guardar(CHAVE, m); mostrar(); });
    linha.append(texto, apagar);
    return linha;
  }));
  $('goals').classList.toggle('hidden', lista.length === 0);
}
$('alertForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const preco = lerPreco($('alertPrice').value);
  if (preco === null) {
    $('alertMessage').textContent = 'Digite um preço, como 3.500,00.';
    $('alertPrice').focus();
    return;
  }
  const guardou = guardar(CHAVE, { ...lerMetas(), [$('alertProduct').value]: preco });
  $('alertMessage').textContent = guardou ? 'Meta guardada neste aparelho.' : 'Este navegador não deixou salvar.';
  if (guardou) $('alertPrice').value = '';
  mostrar();
});
mostrar();
