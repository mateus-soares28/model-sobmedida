# Möbel Interiores

Site institucional estático em HTML, CSS e JavaScript. As bibliotecas já estão incluídas na pasta `vendor`. Não há dependências para instalar.

## Abrir no VS Code

1. Extraia o ZIP inteiro e use **Arquivo > Abrir Pasta** no VS Code. Se você já tem a pasta descompactada, abra a pasta que contém `index.html`.
2. Com a extensão Live Server, clique em **Open with Live Server** no `index.html`. Se preferir usar o terminal com Python, execute `python -m http.server 4173 --bind 127.0.0.1` nessa pasta e abra `http://127.0.0.1:4173/` no navegador.
3. Recarregue a página para ver a entrada. Role até os ambientes para ver as fotos surgirem e clique em uma delas para abrir a galeria.

## Arquivos

- `index.html` contém textos, fotos, contatos e a estrutura da página.
- `styles.css` contém o estilo responsivo e a entrada do título, implementada em CSS.
- `animations.js` contém o movimento da capa, da galeria e da foto de projeto, com GSAP e ScrollTrigger.
- `main.js` cuida do menu e da galeria, incluindo a abertura da foto com Motion.

Se o sistema estiver configurado para reduzir movimento, o título e a galeria usam transições de opacidade. Os links de contato e redes sociais usam a internet.

## Fotos, fontes e movimento

- As fotos e a marca gráfica vêm do [Instagram da Möbel](https://www.instagram.com/mobelinteriores_/). A foto da capa e o balcão da galeria são do [mesmo projeto de cozinha](https://www.instagram.com/mobelinteriores_/p/DfZ2brqkbYc/). Os demais ambientes incluem links para as publicações de origem.
- Cormorant Garamond e Manrope são servidas localmente. As licenças SIL Open Font License acompanham os arquivos.
- GSAP e ScrollTrigger 3.15.1 estão incluídos em `vendor`. A galeria usa a função `animate` do Motion 14.14.0, empacotada a partir de `motion/mini`. [Licença do GSAP](https://gsap.com/standard-license/) e [licença do Motion](vendor/motion-LICENSE.md).
