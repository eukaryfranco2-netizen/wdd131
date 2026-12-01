// ========== Dados ==========
// Troque estes exemplos pelos seus produtos reais (nome, preço, link e foto).
// categoria deve ser: rosto, olhos, labios, cabelo ou acessorios.
const produtos = [
  {
    id: 1,
    nome: "Base Matte",
    categoria: "rosto",
    preco: 10,
    uso: "Uniformiza a pele com acabamento sem brilho.",
    imagem: "imagens/base_matte.webp",
    link: "https://shopee.com.br/Base-L%C3%ADquida-Ruby-Rose-com-Cobertura-Uniforme-e-Efeito-Matte-25g-i.454125994.21297421281?extraParams=%7B%22display_model_id%22%3A228758339406%2C%22model_selection_logic%22%3A3%7D&image_ids=sg-11134201-821fe-mhawaf7zs8b33e&incoming_source=srp&rModelId=228758339406&vItemId=22799366878&vModelId=209618959456&vShopId=1665239494",
    destaque: true
  },
  {
    id: 2,
    nome: "Blush Rosado",
    categoria: "rosto",
    preco: 13,
    uso: "Dá cor e um efeito saudável nas bochechas.",
    imagem: "imagens/blush_rosa.webp",
    link: "https://shopee.com.br/Blush-Compacto-Fenzza-Faces-Super-Fininho-e-Ultra-Pigmentado-i.1120968356.19797626305?extraParams=%7B%22display_model_id%22%3A189592974107%2C%22model_selection_logic%22%3A3%7D&image_ids=sg-11134201-7rcda-lryk60uip8bic8&incoming_source=srp&rModelId=189592974107&vItemId=23399303183&vModelId=189184560652&vShopId=1665239494",
    destaque: true
  },
  {
    id: 3,
    nome: "Máscara de Cílios",
    categoria: "olhos",
    preco: 13,
    uso: "Alonga e dá volume aos cílios.",
    imagem: "imagens/mascara_cilios.webp",
    link: "https://shopee.com.br/Mascara-Rimel-Tango-4d-2-Em-1-Alonga-E-Da-Volume-Prova-D'%C3%A1gua-i.1599569032.22494551824?extraParams=%7B%22display_model_id%22%3A199180830742%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-7r98o-mcs3lza6pueq4f&incoming_source=srp&rModelId=199180830742&vItemId=58203254790&vModelId=119727126851&vShopId=1665239494",
    destaque: false
  },
  {
    id: 4,
    nome: "Batom Cremoso",
    categoria: "labios",
    preco: 13,
    uso: "Cor intensa com acabamento macio.",
    imagem: "imagens/batom.webp",
    link: "https://shopee.com.br/Batom-Bala-Bast%C3%A3o-Dia-a-Dia-Mahav-BTD-MV-i.1537226921.23794486070?extraParams=%7B%22display_model_id%22%3A238796556426%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-81z1k-mfjz1g55d891ed&incoming_source=srp&rModelId=238796556426&vItemId=23594806546&vModelId=179412794713&vShopId=1665239494",
    destaque: true
  },
  {
    id: 5,
    nome: "Óleo Capilar",
    categoria: "cabelo",
    preco: 19,
    uso: "Dá brilho e ajuda a controlar o frizz.",
    imagem: "imagens/oleo_capilar.webp",
    link: "https://shopee.com.br/kit-%C3%93leo-de-Argan-60-ml-%E2%80%93-Hidrata%C3%A7%C3%A3o-Profunda-Brilho-Intenso-e-Fim-do-Frizz-i.958996125.23898741892?extraParams=%7B%22display_model_id%22%3A219177523068%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-81z1k-meyimttiqex227&incoming_source=srp&rModelId=219177523068&vItemId=22799269693&vModelId=179723750029&vShopId=1665239494",
    destaque: true
  },
  {
    id: 6,
    nome: "Kit de Pincéis",
    categoria: "acessorios",
    preco: 12,
    uso: "Ajuda a aplicar base, blush e sombras.",
    imagem: "imagens/kit_pinceis.webp",
    link: "https://shopee.com.br/Kit-13-P%C3%A7s-Pinc%C3%A9is-de-Maquiagem-Com-Bolsa-de-Veludo-Contorno-Kabuki-Profissional-V%C3%A1rias-Cores-Dispon%C3%ADveis-i.1249020836.23893409917?extraParams=%7B%22display_model_id%22%3A238784605862%2C%22model_selection_logic%22%3A3%7D&image_ids=sg-11134201-7rdx6-lyl7cvnyfdk2bb&incoming_source=srp&rModelId=238784605862&vItemId=58253251073&vModelId=229435671411&vShopId=1665239494",
    destaque: false
  },
  {
    id: 7,
    nome: "Pó Compacto",
    categoria: "rosto",
    preco: 15,
    uso: "Controla a oleosidade e fixa a maquiagem.",
    imagem: "imagens/po_compacto.webp",
    link: "https://shopee.com.br/P%C3%B3-Compacto-Aveludado-GLASS-BY-RUBY-ROSE-i.1665323593.58250671615?extraParams=%7B%22display_model_id%22%3A199182168713%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-81z1k-mf0jigy3uosm57&incoming_source=srp&rModelId=199182168713&vItemId=22294903899&vModelId=199618961083&vShopId=1665239494",
    destaque: false
  },
  {
    id: 8,
    nome: "Corretivo Líquido",
    categoria: "rosto",
    preco: 12,
    uso: "Disfarça olheiras e imperfeições.",
    imagem: "imagens/corretivo_liquido.webp",
    link: "https://shopee.com.br/Corretivo-L%C3%ADquido-Melu-Ruby-Rose-com-Longa-Dura%C3%A7%C3%A3o-i.313191866.20877382962?extraParams=%7B%22display_model_id%22%3A214156963020%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-820l5-mm1t0whynimffe&incoming_source=srp&rModelId=214156963020&vItemId=22794790320&vModelId=239435666526&vShopId=1665239494",
    destaque: false
  },
  {
    id: 9,
    nome: "Paleta de Sombras",
    categoria: "olhos",
    preco: 30,
    uso: "Cores neutras para looks do dia e da noite.",
    imagem: "imagens/paleta_cores.webp",
    link: "https://shopee.com.br/Paleta-de-Sombras-com-40-Cores-Acabamento-Matte-e-Shimmer-Alta-Pigmenta%C3%A7%C3%A3o-Efeito-Esfumado-e-Longa-Dura%C3%A7%C3%A3o-UF-i.1241585188.58251118591?extraParams=%7B%22display_model_id%22%3A229436151420%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-820ln-mw572wx8od1cd4",
    destaque: false
  },
  {
    id: 10,
    nome: "Delineador à Prova d'Água",
    categoria: "olhos",
    preco: 12,
    uso: "Traço firme que dura o dia todo.",
    imagem: "imagens/delineador.webp",
    link: "https://shopee.com.br/Caneta-Delineadora-A-Prova-D'agua-Ruby-Rose-Hb-090-Promo%C3%A7%C3%A3o-i.377217275.9442281213?extraParams=%7B%22display_model_id%22%3A25375535267%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-7r98o-loldoxr27lmv2d",
    destaque: false
  },
  {
    id: 11,
    nome: "Gloss Brilhante",
    categoria: "labios",
    preco: 20,
    uso: "Hidrata e deixa os lábios com brilho.",
    imagem: "imagens/gloss_brilhante.webp",
    link: "https://shopee.com.br/Lip-Gloss-3D-Hydra-Gloss-Kiko-Milano-i.1083261458.22793858785?extraParams=%7B%22display_model_id%22%3A139833047644%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-81z1k-meblwwu61fr48b&incoming_source=srp&rModelId=139833047644&vItemId=58253313599&vModelId=219616890148&vShopId=1665239494",
    destaque: false
  },
  {
    id: 12,
    nome: "Lip Tint",
    categoria: "labios",
    preco: 15,
    uso: "Cor leve e natural, com efeito de lábios mordidos.",
    imagem: "imagens/lip_tint.webp",
    link: "https://shopee.com.br/FENZZA-LIP-TINT-CHOCO-FUN-GLOSS-LABIAL-GANACHE-AU-LAIT-FLAN-FONDUE-20085-i.674234265.19198141657?extraParams=%7B%22display_model_id%22%3A219174314160%2C%22model_selection_logic%22%3A3%7D&image_ids=sg-11134201-7rfex-m3qhvn4seztzc4&incoming_source=srp&rModelId=219174314160&vItemId=22499291349&vModelId=149551506034&vShopId=1665239494",
    destaque: false
  },
  {
    id: 13,
    nome: "Máscara de Hidratação",
    categoria: "cabelo",
    preco: 21,
    uso: "Hidrata e deixa os fios macios.",
    imagem: "imagens/mascara_hidratacao.webp",
    link: "https://shopee.com.br/Kit-maca-power-argain-M%C3%A1scara-Macad%C3%A2mia-Col%C3%A1geno-500g-%C3%93leo-Argan-Macad%C3%A2mia-50ml-i.771883031.58262184140?extraParams=%7B%22display_model_id%22%3A229444505672%2C%22model_selection_logic%22%3A3%7D&image_ids=sg-11134201-8261u-mmb2i374vcardf&incoming_source=srp&rModelId=229444505672&vItemId=58203910206&vModelId=219617291171&vShopId=1665239494",
    destaque: false
  },
  {
    id: 14,
    nome: "Leave-in",
    categoria: "cabelo",
    preco: 32,
    uso: "Protege os fios e facilita o pentear.",
    imagem: "imagens/leave_in.webp",
    link: "https://shopee.com.br/Lola-Cosmetics-Morte-S%C3%BAbita-Leave-in-250ml-i.387093003.20898730165?extraParams=%7B%22display_model_id%22%3A238743591926%2C%22model_selection_logic%22%3A3%7D&image_ids=sg-11134201-22110-bjibowixshjv70&incoming_source=srp&rModelId=238743591926&vItemId=58202672691&vModelId=129654331131&vShopId=1665239494",
    destaque: false
  },
  {
    id: 15,
    nome: "Scrunchies",
    categoria: "acessorios",
    preco: 10,
    uso: "Prendem o cabelo sem marcar nem quebrar os fios.",
    imagem: "imagens/scrunchies.webp",
    link: "https://shopee.com.br/kit-12-unidades-Scrunchies-de-Veludo-el%C3%A1stico-de-cabelo-DIVERSAS-CORES-i.397747739.19226625667?extraParams=%7B%22display_model_id%22%3A58959223294%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-7r98o-ls74qiln22h909",
    destaque: false
  },
  {
    id: 16,
    nome: "Esponja de Maquiagem",
    categoria: "acessorios",
    preco: 19,
    uso: "Espalha a base de forma uniforme.",
    imagem: "imagens/esponja_maquiagem.webp",
    link: "https://shopee.com.br/kit14-unidades-Esponjas-para-Maquiagem-Com-Caixa-De-Armazenamento-025-024-i.752097638.23599373287?extraParams=%7B%22display_model_id%22%3A149552773725%2C%22model_selection_logic%22%3A3%7D&image_ids=sg-11134201-7rdw0-mcp9qckddq2od9&incoming_source=srp&rModelId=149552773725&vItemId=58203254743&vModelId=239435666135&vShopId=1665239494",
    destaque: false
  },
  {
    id: 17,
    nome: "Lápis de Olho",
    categoria: "olhos",
    preco: 8,
    uso: "Define o contorno dos olhos com traço macio.",
    imagem: "imagens/lapis_olho.webp",
    link: "https://shopee.com.br/L%C3%A1pis-Delineador-Olhos-Ruby-Rose-Carbon-Black-%C3%80-Prova-D'%C3%81gua-Preto-Intenso-Longa-Dura%C3%A7%C3%A3o-HB050-i.1511296121.58265224400?extraParams=%7B%22display_model_id%22%3A179418497010%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-820m6-mr8wlrsgjrwmb7",
    destaque: false
  },
  {
    id: 18,
    nome: "Lápis de Boca",
    categoria: "labios",
    preco: 17,
    uso: "Contorna os lábios e ajuda o batom a durar mais.",
    imagem: "imagens/lapis_boca.webp",
    link: "https://shopee.com.br/L%C3%A1pis-Labial-Retr%C3%A1til-Choco-Fun-Fenzza-Escolha-seu-tipo-i.1529891781.18398299204?extraParams=%7B%22display_model_id%22%3A229433911344%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-7r98o-m1txhqjdjdm220&incoming_source=srp&rModelId=229433911344&vItemId=58256127034&vModelId=219186511437&vShopId=1665239494",
    destaque: false
  },
  {
    id: 19,
    nome: "Shampoo Hidratante",
    categoria: "cabelo",
    preco: 49,
    uso: "Limpa sem ressecar e deixa os fios macios.",
    imagem: "imagens/shampoo_hidratante.webp",
    link: "https://shopee.com.br/Kit-Shampoo-450ML-Condicionador-400ML-Sal%C3%A3o-em-Casa-HIdrata%C3%A7%C3%A3o-EICO-Cosmeticos-i.893251869.19997263677?extraParams=%7B%22display_model_id%22%3A199583157227%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-7r98o-mail7zprbd73ce&incoming_source=srp&rModelId=199583157227&vItemId=58256132718&vModelId=229438785898&vShopId=1665239494",
    destaque: false
  },
  {
    id: 20,
    nome: "Pente de Dentes Largos",
    categoria: "acessorios",
    preco: 8,
    uso: "Desembaraça o cabelo molhado sem quebrar os fios.",
    imagem: "imagens/pente.webp",
    link: "https://shopee.com.br/Pente-de-Cabelo-Largo-Desembara%C3%A7ador-Antifrizz-Para-Cabelos-Lisos-ou-Cacheados-1-2-ou-5-Unidades-i.1033420538.20498296910?extraParams=%7B%22display_model_id%22%3A149548522968%2C%22model_selection_logic%22%3A3%7D&image_ids=br-11134207-81z1k-mea5l5k5yeps9c",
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