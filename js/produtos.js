// Lista única de produtos, usada por todas as páginas.
// ATENÇÃO: os preços são exemplos digitados à mão. O site não consulta as lojas.
// Para mudar um preço ou criar um produto, basta mexer aqui (preços em reais, sem pontos).
const foto = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;

const PRODUTOS = [
  { id: 's23', nome: 'Smartphone Samsung Galaxy S23 5G 128GB', curto: 'Galaxy S23 5G', busca: 'Samsung Galaxy S23 5G 128GB', marca: 'Samsung', categoria: 'celular', preco: 3899, antes: 4599, foto: foto('photo-1610945265064-0e34e5519bbf') },
  { id: 'dell', nome: 'Notebook Dell Inspiron 15 Core i5 8GB SSD 256GB', curto: 'Notebook Dell Inspiron', busca: 'Notebook Dell Inspiron 15 i5 8GB', marca: 'Dell', categoria: 'notebook', preco: 3199, foto: foto('photo-1593642632823-8f785ba67e45') },
  { id: 'tv', nome: 'Smart TV 50" Crystal UHD 4K Samsung', curto: 'Smart TV 50" Samsung', busca: 'Smart TV 50 Samsung Crystal UHD 4K', marca: 'Samsung', categoria: 'tv', preco: 2239, antes: 2799, foto: foto('photo-1593359677879-a4bb92f829d1') },
  { id: 'ps5', nome: 'Console Sony PlayStation 5 Slim 1TB', curto: 'PlayStation 5 Slim', busca: 'PlayStation 5 Slim 1TB', marca: 'Sony', categoria: 'game', preco: 3699, foto: foto('photo-1606813907291-d86efa9b94db') },
  { id: 'iphone', nome: 'Smartphone Apple iPhone 15 128GB Preto', curto: 'iPhone 15', busca: 'iPhone 15 128GB', marca: 'Apple', categoria: 'celular', preco: 4799, antes: 5499, foto: foto('photo-1695048133142-1a20484d2569') },
  { id: 'macbook', nome: 'Notebook Apple MacBook Air M1 256GB', curto: 'MacBook Air M1', busca: 'MacBook Air M1 256GB', marca: 'Apple', categoria: 'notebook', preco: 6299, antes: 7299, foto: foto('photo-1517336714731-489689fd1ca8') },
];

const CATEGORIAS = { celular: 'Celulares', notebook: 'Notebooks', tv: 'Smart TVs', game: 'Consoles' };

// As lojas: cada botão abre a busca do produto no site oficial.
const LOJAS = [
  { nome: 'Magazine Luiza', selo: 'MAGALU', cor: 'text-blue-400', link: (q) => `https://www.magazineluiza.com.br/busca/${encodeURIComponent(q)}/` },
  { nome: 'Amazon Brasil', selo: 'AMAZON', cor: 'text-amber-400', link: (q) => `https://www.amazon.com.br/s?k=${encodeURIComponent(q)}` },
  { nome: 'Mercado Livre', selo: 'MERCADO LIVRE', cor: 'text-yellow-400', link: (q) => `https://lista.mercadolivre.com.br/${encodeURIComponent(q.replace(/\s+/g, '-'))}` },
];
