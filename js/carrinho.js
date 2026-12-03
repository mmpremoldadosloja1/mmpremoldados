// =========================
// CARRINHO GLOBAL
// CARRINHO GLOBAL MM
// =========================

let carrinho =
  JSON.parse(localStorage.getItem('carrinho')) || [];
let carrinho = [];

/* =========================
   SALVAR
========================= */
function salvarCarrinho(){

  localStorage.setItem(
    'carrinho',
    JSON.stringify(carrinho)
  );

  renderCarrinho();
try {
  const salvo = JSON.parse(localStorage.getItem("carrinho"));
  carrinho = Array.isArray(salvo) ? salvo : [];
} catch (e) {
  carrinho = [];
}

/* =========================
   ABRIR
========================= */
function abrirCarrinho(){

  const carrinhoEl =
    document.getElementById("carrinho");

  const overlayEl =
    document.getElementById("overlay");

  if(carrinhoEl){
    carrinhoEl.classList.add("active");
  }
carrinho = carrinho.map(item => ({
  nome: item.nome || "Produto",
  qtd: Math.max(1, parseInt(item.qtd) || 1),
  imagem: item.imagem || ""
}));

  if(
    overlayEl &&
    window.innerWidth < 900
  ){
    overlayEl.classList.add("active");
  }
// =========================
// SALVAR CARRINHO
// =========================

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderCarrinho();
}

/* =========================
   FECHAR
========================= */
function fecharCarrinho(){
// =========================
// ABRIR CARRINHO
// =========================

  const carrinhoEl =
    document.getElementById("carrinho");
function abrirCarrinho() {
  const painel = document.getElementById("carrinho");
  const overlay = document.getElementById("overlay");

  const overlayEl =
    document.getElementById("overlay");
  if (painel) painel.classList.add("active");

  if(carrinhoEl){
    carrinhoEl.classList.remove("active");
  if (overlay && window.innerWidth < 900) {
    overlay.classList.add("active");
  }

  if(overlayEl){
    overlayEl.classList.remove("active");
  }
  renderCarrinho();
}

/* =========================
   REMOVER
========================= */
function removerItem(i){

  carrinho.splice(i,1);
// =========================
// FECHAR CARRINHO
// =========================

  salvarCarrinho();
function fecharCarrinho() {
  document.getElementById("carrinho")?.classList.remove("active");
  document.getElementById("overlay")?.classList.remove("active");
}

/* =========================
   PEGAR IMAGEM
========================= */
function pegarImagem(card){

  if(!card) return "";

  const img =
    card.querySelector("img");

  if(img && img.src){

    return img.src;

  }
// =========================
// PEGAR IMAGEM DO PRODUTO
// =========================

  return "";
function pegarImagem(card) {
  const img = card?.querySelector("img");
  return img ? img.src : "";
}

/* =========================
   ADICIONAR PRODUTO
========================= */
function adicionarCarrinho(botao){

  const card =
    botao.closest('.card');

  if(!card) return;

  const titulo =
    card.querySelector('h3');

  const qtdInput =
    card.querySelector('.qtd');

  const select =
    card.querySelector('select');

  const imagem =
    pegarImagem(card);

  const nome =
    titulo
    ? titulo.innerText.trim()
    : "Produto";

  const qtd =
    qtdInput
    ? parseInt(qtdInput.value)
    : 1;
// =========================
// ADICIONAR PRODUTO
// =========================

  let nomeFinal = nome;
function adicionarCarrinho(botao) {
  const card = botao.closest(".card");
  if (!card) return;

  // VARIAÇÃO
  if(
    select &&
    select.value
  ){
  const titulo = card.querySelector("h3");
  const qtdInput = card.querySelector(".qtd");
  const select = card.querySelector("select");

    nomeFinal +=
      "\n" + select.value;
  const nome = titulo ? titulo.innerText.trim() : "Produto";
  const qtd = Math.max(1, parseInt(qtdInput?.value) || 1);
  const imagem = pegarImagem(card);

  }
  // Guarda a variação escolhida, quando existir.
  const nomeFinal = select && select.value
    ? nome + "\n" + select.value
    : nome;

  // EXISTENTE
  const existente =
    carrinho.find(
      item => item.nome === nomeFinal
    );

  if(existente){
  const existente = carrinho.find(item => item.nome === nomeFinal);

  if (existente) {
    existente.qtd += qtd;

  }else{

    if (!existente.imagem) existente.imagem = imagem;
  } else {
    carrinho.push({

      nome: nomeFinal,

      qtd: qtd,

      imagem: imagem

    });

  }

  salvarCarrinho();

  abrirCarrinho();
}

/* =========================
   RENDER
========================= */
function renderCarrinho(){

  const lista =
    document.getElementById("lista");
// =========================
// RENDERIZAR CARRINHO
// =========================

  if(!lista) return;
function renderCarrinho() {
  const lista = document.getElementById("lista");
  if (!lista) return;

  lista.innerHTML = "";

  if(carrinho.length === 0){

  if (carrinho.length === 0) {
    lista.innerHTML = `

      <div class="carrinho-vazio">

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke-width="1.8"
          width="50"
          height="50"
        >

          <circle cx="9" cy="20" r="1"></circle>

          <circle cx="18" cy="20" r="1"></circle>

          <path d="M1 1h4l2.5 12h11.5l2-8H6"></path>

        </svg>

        <p>
          Seu carrinho está vazio
        </p>

        <span>
          Adicione produtos para continuar
        </span>

        <p>Seu carrinho está vazio</p>
        <span>Adicione produtos para continuar</span>
      </div>

    `;

    return;
  }

  carrinho.forEach((item, i)=>{

    const linhas =
      String(item.nome).split("\n");

    const titulo =
      linhas[0] || "";

    const detalhes =
      linhas.slice(1);

    lista.innerHTML += `

      <div class="item">

        ${
          item.imagem
          ?
          `
          <img
            class="img-item"
            src="${item.imagem}"
            alt="${titulo}"
          >
          `
          :
          ""
        }

        <div class="info-item">

          <div class="titulo-item">
            ${titulo}
          </div>

          ${
            detalhes.map(det => `

              <div class="detalhe-produto">
                ${det}
              </div>

            `).join("")
          }
  carrinho.forEach((item, i) => {
    const linhas = String(item.nome).split("\n");
    const titulo = linhas[0] || "Produto";
    const detalhes = linhas.slice(1);

    const elemento = document.createElement("div");
    elemento.className = "item";

    if (item.imagem) {
      const imagem = document.createElement("img");
      imagem.className = "img-item";
      imagem.src = item.imagem;
      imagem.alt = titulo;
      elemento.appendChild(imagem);
    }

    const info = document.createElement("div");
    info.className = "info-item";

    const nomeElemento = document.createElement("div");
    nomeElemento.className = "titulo-item";
    nomeElemento.textContent = titulo;
    info.appendChild(nomeElemento);

    detalhes.forEach(detalhe => {
      const detalheElemento = document.createElement("div");
      detalheElemento.className = "detalhe-produto";
      detalheElemento.textContent = detalhe;
      info.appendChild(detalheElemento);
    });

          <div class="qtd-item">
    const quantidade = document.createElement("div");
    quantidade.className = "qtd-item";
    quantidade.textContent = "Quantidade: " + item.qtd;
    info.appendChild(quantidade);

    const removerBotao = document.createElement("button");
    removerBotao.className = "remover";
    removerBotao.type = "button";
    removerBotao.textContent = "🗑️";
    removerBotao.setAttribute("aria-label", "Remover " + titulo);
    removerBotao.addEventListener("click", () => removerItem(i));

    elemento.appendChild(info);
    elemento.appendChild(removerBotao);
    lista.appendChild(elemento);
  });
}

            Quantidade:
            <strong>${item.qtd}</strong>
// =========================
// REMOVER ITEM
// =========================

          </div>
function removerItem(i) {
  carrinho.splice(i, 1);
  salvarCarrinho();
}

        </div>
// Compatibilidade com páginas que usam remover(i).
function remover(i) {
  removerItem(i);
}

        <button
          class="remover"
          onclick="removerItem(${i})"
        >
// =========================
// CONTADOR DE QUANTIDADE
// =========================

          🗑️
function aumentar(botao) {
  const input = botao.parentElement.querySelector(".qtd");
  if (input) {
    input.value = (Math.max(1, parseInt(input.value) || 1)) + 1;
  }
}

        </button>
function diminuir(botao) {
  const input = botao.parentElement.querySelector(".qtd");
  if (input) {
    input.value = Math.max(1, (parseInt(input.value) || 1) - 1);
  }
}

      </div>
// =========================
// MODALIDADE DE ENTREGA
// =========================

    `;
function alternarCamposEntrega() {
  const modalidade = document.querySelector(
    'input[name="modalidadeEntrega"]:checked'
  );

  const campos = document.getElementById("camposEndereco");
  if (!campos) return;

  const entrega = modalidade?.value !== "retirada";
  campos.hidden = !entrega;

  campos.querySelectorAll("input").forEach(input => {
    input.required = entrega && [
      "cepEntrega",
      "ruaEntrega",
      "numeroEntrega",
      "bairroEntrega",
      "cidadeEntrega",
      "ufEntrega"
    ].includes(input.id);
  });

}

/* =========================
   WHATSAPP
========================= */
function enviarWhatsApp(){

  let msg =
`🛒 *NOVO PEDIDO*

`;

  carrinho.forEach((item, index)=>{

    const linhas =
      String(item.nome).split("\n");

    msg +=
`*${index + 1}. ${linhas[0]}*
`;

    linhas
      .slice(1)
      .forEach(linha=>{
// =========================
// MONTAR E ENVIAR PEDIDO
// =========================

        msg += `${linha}\n`;
function enviarWhatsApp() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio. Adicione produtos antes de finalizar.");
    return;
  }

      });
  const pegarValor = id =>
    document.getElementById(id)?.value.trim() || "";

    msg +=
`Quantidade: ${item.qtd}
  const nome = pegarValor("nomeRecebedor");
  const telefone = pegarValor("telefoneRecebedor");

----------------------
  const modalidade = document.querySelector(
    'input[name="modalidadeEntrega"]:checked'
  )?.value || "entrega";

`;
  if (!nome || !telefone) {
    alert("Preencha seu nome completo e WhatsApp para continuar.");
    document.getElementById(!nome ? "nomeRecebedor" : "telefoneRecebedor")
      ?.focus();
    return;
  }

  });
  const enderecoIds = [
    "cepEntrega",
    "ruaEntrega",
    "numeroEntrega",
    "bairroEntrega",
    "cidadeEntrega",
    "ufEntrega"
  ];

  if (modalidade === "entrega") {
    for (const id of enderecoIds) {
      if (!pegarValor(id)) {
        alert("Preencha todos os campos obrigatórios do endereço.");
        document.getElementById(id)?.focus();
        return;
      }
    }
  }

  window.open(
    `https://wa.me/5561999385680?text=${encodeURIComponent(msg)}`
  );
}
  let mensagem = "🛒 NOVO PEDIDO - MM PRÉ-MOLDADOS\n\n";

/* =========================
   CONTADOR
========================= */
function aumentar(btn){
  mensagem += "DADOS DO CLIENTE\n";
  mensagem += "Nome: " + nome + "\n";
  mensagem += "WhatsApp: " + telefone + "\n\n";

  const input =
    btn.parentElement.querySelector('.qtd');
  if (modalidade === "retirada") {
    mensagem += "Recebimento: RETIRADA NA FÁBRICA\n\n";
  } else {
    mensagem += "Recebimento: ENTREGA\n";
    mensagem += "CEP: " + pegarValor("cepEntrega") + "\n";
    mensagem += "Endereço: " + pegarValor("ruaEntrega") + ", ";
    mensagem += pegarValor("numeroEntrega") + "\n";

  input.value =
    parseInt(input.value) + 1;
}
    const complemento = pegarValor("complementoEntrega");
    if (complemento) {
      mensagem += "Complemento: " + complemento + "\n";
    }

function diminuir(btn){
    mensagem += "Bairro: " + pegarValor("bairroEntrega") + "\n";
    mensagem += "Cidade: " + pegarValor("cidadeEntrega");
    mensagem += " - " + pegarValor("ufEntrega").toUpperCase() + "\n";

  const input =
    btn.parentElement.querySelector('.qtd');
    const referencia = pegarValor("referenciaEntrega");
    if (referencia) {
      mensagem += "Ponto de referência: " + referencia + "\n";
    }

  input.value =
    Math.max(
      1,
      parseInt(input.value) - 1
    );
}
    mensagem += "\nFrete: calcular e confirmar separadamente.\n\n";
  }

/* =========================
   LOAD
========================= */
window.addEventListener("load", ()=>{
  mensagem += "PRODUTOS DO PEDIDO\n\n";

  // LIMPA CARRINHO ANTIGO
  // QUEBRADO DO CHROME
  carrinho.forEach((item, index) => {
    const linhas = String(item.nome).split("\n");

  carrinho = carrinho.map(item=>({
    mensagem += (index + 1) + ". " + linhas[0] + "\n";

    nome:
      item.nome || "Produto",
    linhas.slice(1).forEach(linha => {
      mensagem += "   Opção: " + linha + "\n";
    });

    qtd:
      parseInt(item.qtd) || 1,
    mensagem += "   Quantidade: " + item.qtd + "\n\n";
  });

    imagem:
      item.imagem || ""
  mensagem += "Por favor, confirme os valores e a disponibilidade.";

  }));
  const url = "https://wa.me/5561999385680?text=" +
    encodeURIComponent(mensagem);

  localStorage.setItem(
    'carrinho',
    JSON.stringify(carrinho)
  );
  window.open(url, "_blank");
}

  // DESKTOP FIXO
  if(window.innerWidth >= 900){
// =========================
// INICIALIZAÇÃO
// =========================

    document
      .getElementById("carrinho")
      ?.classList.add("active");
window.addEventListener("load", () => {
  const painel = document.getElementById("carrinho");

  if (window.innerWidth >= 900 && painel) {
    painel.classList.add("active");
  }

  alternarCamposEntrega();
  renderCarrinho();

});
