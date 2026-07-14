(function () {
  "use strict";

  /* ---------- 1. Tema ---------- */
  const raiz = document.documentElement;
  const btnTema = document.getElementById("btnTema");

  function aplicarTema(tema) {
    raiz.setAttribute("data-bs-theme", tema);
    btnTema.textContent = tema === "dark" ? "Modo claro" : "Modo escuro";
    btnTema.setAttribute(
      "aria-label",
      tema === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"
    );
  }

  // Respeita a preferência do sistema na primeira visita.
  const prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  aplicarTema(prefereEscuro ? "dark" : "light");

  btnTema.addEventListener("click", function () {
    const atual = raiz.getAttribute("data-bs-theme");
    aplicarTema(atual === "dark" ? "light" : "dark");
  });

  /* ---------- 2. Scroll reveal ---------- */
  const alvos = document.querySelectorAll(".reveal");
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (semMovimento || !("IntersectionObserver" in window)) {
    alvos.forEach((el) => el.classList.add("visivel"));
  } else {
    const observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada, i) {
          if (!entrada.isIntersecting) return;
          const atraso = Number(entrada.target.dataset.atraso || i * 80);
          setTimeout(function () {
            entrada.target.classList.add("visivel");
          }, atraso);
          observador.unobserve(entrada.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    alvos.forEach((el) => observador.observe(el));
  }

  /* ---------- 3. Formulário ---------- */
  const form = document.getElementById("formAssinatura");
  const campo = document.getElementById("email");
  const aviso = document.getElementById("avisoForm");
  const contagem = document.getElementById("contagem");

  const PADRAO_EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  let assinantes = 1284;

  function mostrar(mensagem, tipo) {
    aviso.textContent = mensagem;
    aviso.className = "aviso-form " + (tipo === "ok" ? "aviso-ok" : "aviso-erro");
  }

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const valor = campo.value.trim();

    if (valor === "") {
      mostrar("Falta o e-mail. Sem ele não tem como enviar a edição.", "erro");
      campo.focus();
      return;
    }

    if (!PADRAO_EMAIL.test(valor)) {
      mostrar("Esse endereço não parece válido. Tente algo como nome@dominio.com", "erro");
      campo.focus();
      return;
    }

    // Aqui entraria a chamada real ao backend (fetch para a sua API).
    mostrar("Pronto. A próxima edição chega na quinta-feira.", "ok");
    assinantes += 1;
    contagem.textContent = assinantes.toLocaleString("pt-BR") + " assinantes";
    form.reset();
  });

  // Limpa o aviso assim que a pessoa começa a corrigir.
  campo.addEventListener("input", function () {
    if (aviso.textContent !== "") {
      aviso.textContent = "";
      aviso.className = "aviso-form";
    }
  });
})();