# ComparaTudo

Comparador de preços de demonstração: https://atletico-barreiraense.github.io/compratudo/

O nome é ComparaTudo; o endereço continua `compratudo` para os links antigos não pararem de funcionar.

- **Produtos e preços:** ficam todos em `js/produtos.js`. São exemplos digitados à mão; o site não consulta as lojas.
- **Páginas:** um arquivo `.html` e um `.js` (na pasta `js/`) para cada uma. O que é comum fica em `js/comum.js`.
- **Visual:** `css/estilo.css` é gerado pelo Tailwind 3. Se usar uma classe nova, gere de novo:
  `npx tailwindcss@3 -i css/fonte.css -o css/estilo.css --minify`
- **Segurança:** cada página só roda arquivos deste site (Content-Security-Policy). Não use `onclick` nem `<script>` dentro do HTML: eles são bloqueados.
