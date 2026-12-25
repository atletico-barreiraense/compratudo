opcoesDeProdutos($('select1'), 's23');
opcoesDeProdutos($('select2'), 'iphone');

function comparar() {
  const dois = [1, 2].map((n) => acharProduto($(`select${n}`).value));
  dois.forEach((p, i) => {
    const n = i + 1;
    $(`img${n}`).src = p.foto;
    $(`img${n}`).alt = p.nome;
    $(`name${n}`).textContent = p.nome;
    $(`price${n}`).textContent = dinheiro(p.preco);
    $(`info${n}`).textContent = `${p.marca} · ${CATEGORIAS[p.categoria]}`;
    $(`link${n}`).href = `produto.html?id=${p.id}`;
  });
  const [a, b] = dois;
  const dif = Math.abs(a.preco - b.preco);
  $('difference').textContent = a === b ? 'Escolha dois produtos diferentes para comparar.'
    : dif === 0 ? 'Os dois têm o mesmo preço de exemplo.'
      : `${(a.preco < b.preco ? a : b).curto} custa ${dinheiro(dif)} a menos.`;
}
['select1', 'select2'].forEach((id) => $(id).addEventListener('change', comparar));
comparar();
