// Produtos de exemplo
const produtos = [
  {
    nome: "CIE - Carteira de Identificação do Estudante",
    categoria: "Entretenimento",
    preco: "R$ 35,90",
    imagem: "https://cienacional.org/wp-content/uploads/2025/01/2_20250103_105043_0001-1024x1024.png",
    linkAfiliado: "www.transforma360.com.br/p/cie/carteira-nacional-de-estudante.html"
  },
  {
    nome: "Cabelo, Pele & Unhas - Lizz ante Nutri",
    categoria: "Estética",
    preco: "R$ 147,00",
    imagem: "https://encapsulados.lojalizzante.com.br/wp-content/uploads/2024/08/Garantia-Lizz-Ante-Nutri-1.png",
    linkAfiliado: "https://app.monetizze.com.br/r/ADG25492427"
  },
  {
    nome: "Clareador Nutralfit",
    categoria: "Estática",
    preco: "R$ 139,00",
    imagem: "https://nutralfit.com.br/wp-content/uploads/2025/06/nutrsaGroup-882-739x1024.png",
    linkAfiliado: "https://nutralfit.com.br/newclareadormon/?mcr=AVW25491770"
  },
  {
    nome: "Collagen Vitta",
    categoria: "Suplemento",
    preco: "Apartir de R$157,00",
    imagem: "https://collagennatturabio.com.br/wp-content/uploads/2024/07/BRINDE-1-1024x1024.png",
    linkAfiliado: "https://www.transforma360.com.br/p/collagen-vitta/Colagen_vitta.html"
  },
  {
    nome: "Ozen Vita",
    categoria: "Beleza",
    preco: "R$ 67,00",
    imagem: "https://www.transforma360.com.br/p/ozen-vitta/img/20251028_211336_0000.png",
    linkAfiliado: "https://www.transforma360.com.br/p/ozen-vitta/ozenvitta.html"
  },
  {
    nome: "Óleo Relaxante",
    categoria: "Bem-estar",
    preco: "R$ 89,00",
    imagem: "https://via.placeholder.com/300x200?text=Óleo+Relaxante",
    linkAfiliado: "https://monetizze.com.br/produto006?mcr=SEUID"
  }
];

// UTM fixos
const utmParams = "utm_source=site&utm_medium=card&utm_campaign=principal";

// Container
const container = document.getElementById("produtos");

// Montagem dos cards
produtos.forEach(produto => {
  const separador = produto.linkAfiliado.includes("?") ? "&" : "?";
  const finalUrl = produto.linkAfiliado + separador + utmParams;

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome}">
    <h3>${produto.nome}</h3>
    <p>${produto.categoria}</p>
    <p>${produto.preco}</p>
    <a href="${finalUrl}" target="_blank" rel="noopener sponsored nofollow">
      Ver Oferta
    </a>
  `;

  container.appendChild(card);
});
