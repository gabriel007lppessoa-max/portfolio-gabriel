/* ==========================================================
   script.js – Interações do portfólio (JavaScript puro)
   ========================================================== */

// ---------- Ano atual no rodapé ----------
document.getElementById("ano").textContent = new Date().getFullYear();

// ---------- 1) MENU RESPONSIVO (mostra/esconde no celular) ----------
const btnMenu = document.getElementById("btn-menu");
const listaMenu = document.getElementById("lista-menu");

btnMenu.addEventListener("click", () => {
  const aberto = listaMenu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto); // acessibilidade
});

// Fecha o menu ao clicar em qualquer link (no celular)
document.querySelectorAll(".link-menu").forEach(link => {
  link.addEventListener("click", () => listaMenu.classList.remove("aberto"));
});

// ---------- 2) TEMA CLARO/ESCURO (lembra a escolha do usuário) ----------
const btnTema = document.getElementById("btn-tema");

function aplicarTema(escuro) {
  document.body.classList.toggle("escuro", escuro); // adiciona/remove a classe usada no CSS
  btnTema.textContent = escuro ? "☀️" : "🌙";
}

// Lê a preferência salva (try/catch evita erro caso o navegador bloqueie o armazenamento)
let temaSalvo = null;
try { temaSalvo = localStorage.getItem("tema"); } catch (e) {}
aplicarTema(temaSalvo === "escuro");

btnTema.addEventListener("click", () => {
  const escuro = !document.body.classList.contains("escuro");
  aplicarTema(escuro);
  try { localStorage.setItem("tema", escuro ? "escuro" : "claro"); } catch (e) {}
});

// ---------- 3) DESTACAR NO MENU A SEÇÃO QUE ESTÁ NA TELA ----------
const secoes = document.querySelectorAll("main section");
const links = document.querySelectorAll(".link-menu");

function marcarSecaoAtiva() {
  let atual = secoes[0].id;
  secoes.forEach(secao => {
    // 100px de margem por causa do menu fixo
    if (window.scrollY >= secao.offsetTop - 100) atual = secao.id;
  });
  links.forEach(l => l.classList.toggle("ativo", l.getAttribute("href") === "#" + atual));
}
window.addEventListener("scroll", marcarSecaoAtiva);
marcarSecaoAtiva();

// ---------- 4) BARRAS DE IDIOMAS (animação ao carregar) ----------
document.querySelectorAll(".preenche").forEach(barra => {
  // data-nivel vem do HTML (0 a 100)
  setTimeout(() => { barra.style.width = barra.dataset.nivel + "%"; }, 300);
});

// ---------- 5) FORMULÁRIO DE CONTATO: VALIDAÇÃO E SIMULAÇÃO DE ENVIO ----------
const form = document.getElementById("form-contato");
const modal = document.getElementById("modal");

// Expressão regular simples para validar o formato do e-mail (usuario@dominio.com)
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Mostra ou limpa a mensagem de erro de um campo
function mostrarErro(idCampo, mensagem) {
  const campo = document.getElementById(idCampo);
  document.getElementById("erro-" + idCampo).textContent = mensagem;
  campo.parentElement.classList.toggle("invalido", mensagem !== "");
}

// Valida todos os campos; retorna true se estiver tudo certo
function validarFormulario() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  let valido = true;

  if (nome === "") { mostrarErro("nome", "Informe seu nome."); valido = false; }
  else if (nome.length < 3) { mostrarErro("nome", "O nome deve ter ao menos 3 caracteres."); valido = false; }
  else mostrarErro("nome", "");

  if (email === "") { mostrarErro("email", "Informe seu e-mail."); valido = false; }
  else if (!regexEmail.test(email)) { mostrarErro("email", "E-mail inválido. Ex.: usuario@dominio.com"); valido = false; }
  else mostrarErro("email", "");

  if (mensagem === "") { mostrarErro("mensagem", "Escreva uma mensagem."); valido = false; }
  else if (mensagem.length < 10) { mostrarErro("mensagem", "A mensagem deve ter ao menos 10 caracteres."); valido = false; }
  else mostrarErro("mensagem", "");

  return valido;
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();          // impede o recarregamento da página
  if (validarFormulario()) {
    form.reset();                   // simulação de envio: limpa os campos
    modal.hidden = false;           // exibe a confirmação "Mensagem enviada com sucesso!"
    document.getElementById("fechar-modal").focus();
  }
});

// Fechar o modal: botão, clique fora da caixa ou tecla Esc
document.getElementById("fechar-modal").addEventListener("click", () => modal.hidden = true);
modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.hidden = true; });
