// ========== Dados ==========
// Troque estes exemplos pelos seus produtos reais (nome, preço, link e foto).
// categoria deve ser: rosto, olhos, labios, cabelo ou acessorios.
const produtos = [
  {
    id: 1,
    nome: "Base Matte",
    categoria: "rosto",
    preco: 25,
    uso: "Uniformiza a pele com acabamento sem brilho.",
    imagem: "images/base-matte.webp",
    link: "https://shopee.com.br/",
    destaque: true
  },
  {
    id: 2,
    nome: "Blush Rosado",
    categoria: "rosto",
    preco: 18,
    uso: "Dá cor e um efeito saudável nas bochechas.",
    imagem: "images/blush-rosado.webp",
    link: "https://shopee.com.br/",
    destaque: true
  },
  {
    id: 3,
    nome: "Máscara de Cílios",
    categoria: "olhos",
    preco: 20,
    uso: "Alonga e dá volume aos cílios.",
    imagem: "images/mascara-cilios.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 4,
    nome: "Batom Cremoso",
    categoria: "labios",
    preco: 15,
    uso: "Cor intensa com acabamento macio.",
    imagem: "images/batom-cremoso.webp",
    link: "https://shopee.com.br/",
    destaque: true
  },
  {
    id: 5,
    nome: "Óleo Capilar",
    categoria: "cabelo",
    preco: 20,
    uso: "Dá brilho e ajuda a controlar o frizz.",
    imagem: "images/oleo-capilar.webp",
    link: "https://shopee.com.br/",
    destaque: true
  },
  {
    id: 6,
    nome: "Kit de Pincéis",
    categoria: "acessorios",
    preco: 28,
    uso: "Ajuda a aplicar base, blush e sombras.",
    imagem: "images/kit-pinceis.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 7,
    nome: "Pó Compacto",
    categoria: "rosto",
    preco: 22,
    uso: "Controla a oleosidade e fixa a maquiagem.",
    imagem: "images/po-compacto.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 8,
    nome: "Corretivo Líquido",
    categoria: "rosto",
    preco: 19,
    uso: "Disfarça olheiras e imperfeições.",
    imagem: "images/corretivo-liquido.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 9,
    nome: "Paleta de Sombras",
    categoria: "olhos",
    preco: 30,
    uso: "Cores neutras para looks do dia e da noite.",
    imagem: "images/paleta-sombras.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 10,
    nome: "Delineador à Prova d'Água",
    categoria: "olhos",
    preco: 14,
    uso: "Traço firme que dura o dia todo.",
    imagem: "images/delineador.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 11,
    nome: "Gloss Brilhante",
    categoria: "labios",
    preco: 12,
    uso: "Hidrata e deixa os lábios com brilho.",
    imagem: "images/gloss-brilhante.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 12,
    nome: "Lip Tint",
    categoria: "labios",
    preco: 16,
    uso: "Cor leve e natural, com efeito de lábios mordidos.",
    imagem: "images/lip-tint.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 13,
    nome: "Máscara de Hidratação",
    categoria: "cabelo",
    preco: 22,
    uso: "Hidrata e deixa os fios macios.",
    imagem: "images/mascara-hidratacao.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 14,
    nome: "Leave-in",
    categoria: "cabelo",
    preco: 18,
    uso: "Protege os fios e facilita o pentear.",
    imagem: "images/leave-in.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 15,
    nome: "Scrunchies",
    categoria: "acessorios",
    preco: 10,
    uso: "Prendem o cabelo sem marcar nem quebrar os fios.",
    imagem: "images/scrunchies.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 16,
    nome: "Esponja de Maquiagem",
    categoria: "acessorios",
    preco: 9,
    uso: "Espalha a base de forma uniforme.",
    imagem: "images/esponja-maquiagem.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 17,
    nome: "Lápis de Olho",
    categoria: "olhos",
    preco: 8,
    uso: "Define o contorno dos olhos com traço macio.",
    imagem: "images/lapis-olho.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 18,
    nome: "Lápis de Boca",
    categoria: "labios",
    preco: 10,
    uso: "Contorna os lábios e ajuda o batom a durar mais.",
    imagem: "images/lapis-boca.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 19,
    nome: "Shampoo Hidratante",
    categoria: "cabelo",
    preco: 17,
    uso: "Limpa sem ressecar e deixa os fios macios.",
    imagem: "images/shampoo-hidratante.webp",
    link: "https://shopee.com.br/",
    destaque: false
  },
  {
    id: 20,
    nome: "Pente de Dentes Largos",
    categoria: "acessorios",
    preco: 8,
    uso: "Desembaraça o cabelo molhado sem quebrar os fios.",
    imagem: "images/pente-dentes-largos.webp",
    link: "https://shopee.com.br/",
    destaque: false
  }
];

// ========== Favoritos (localStorage) ==========
function lerFavoritos() {
  const salvos = localStorage.getItem("favoritos");
  return salvos ? JSON.parse(salvos) : [];
}

function alternarFavorito(id) {
  const favoritos = lerFavoritos();

  if (favoritos.includes(id)) {
    const atualizados = favoritos.filter((item) => item !== id);
    localStorage.setItem("favoritos", JSON.stringify(atualizados));
  } else {
    favoritos.push(id);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
  }
}

// ========== Cartões de produto ==========
function formatarPreco(valor) {
  return `R$ ${valor.toFixed(2).replace(".", ",")} (aprox.)`;
}

function criarCartao(produto) {
  const favorito = lerFavoritos().includes(produto.id);

  return `
    <article class="cartao-produto">
      <img src="${produto.imagem}" alt="${produto.nome}" width="400" height="300" loading="lazy">
      <div class="cartao-corpo">
        <h3>${produto.nome}</h3>
        <p class="preco">${formatarPreco(produto.preco)}</p>
        <p>${produto.uso}</p>
        <a class="botao" href="${produto.link}" target="_blank" rel="noopener">Ver produto</a>
        <button class="favorito" type="button" data-id="${produto.id}" aria-pressed="${favorito}">
          ${favorito ? "♥ Favoritado" : "♡ Favoritar"}
        </button>
      </div>
    </article>
  `;
}

function mostrarProdutos(lista, container) {
  container.innerHTML = lista.map(criarCartao).join("");
}

function montarPaginas() {
  const destaques = document.querySelector("#lista-destaques");
  const grades = document.querySelectorAll("[data-categoria]");

  if (destaques) {
    const lista = produtos.filter((produto) => produto.destaque);
    mostrarProdutos(lista, destaques);
  }

  grades.forEach((grade) => {
    const categoria = grade.dataset.categoria;
    const lista = produtos.filter((produto) => produto.categoria === categoria);
    mostrarProdutos(lista, grade);
  });
}

// Um único ouvinte de clique para todos os botões de favoritar
document.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".favorito");

  if (!botao) {
    return;
  }

  alternarFavorito(Number(botao.dataset.id));
  montarPaginas();
});

// ========== Formulário de contato ==========
function configurarFormulario() {
  const formulario = document.querySelector("#form-contato");
  const retorno = document.querySelector("#retorno-form");

  if (!formulario) {
    return;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = formulario.nome.value.trim();
    const mensagem = formulario.mensagem.value.trim();

    if (nome === "" || mensagem.length < 10) {
      retorno.textContent = "Preencha seu nome e escreva uma mensagem com pelo menos 10 letras.";
      return;
    }

    retorno.textContent = `Obrigada, ${nome}! Sua mensagem foi enviada.`;
    formulario.reset();
  });
}

// ========== Início ==========
montarPaginas();
configurarFormulario();