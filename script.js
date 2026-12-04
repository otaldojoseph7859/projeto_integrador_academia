/* ==========================================================
   Fit Hard Club x Gymshark — interações
   ========================================================== */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Menu mobile ---------- */
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

/* ---------- "Escolha o melhor para treinar" ---------- */
const plans = document.querySelectorAll(".plan");
const planChoice = document.getElementById("planChoice");
const planCta = document.getElementById("planCta");

function selectPlan(card) {
  plans.forEach((p) => {
    const active = p === card;
    p.classList.toggle("is-active", active);
    p.setAttribute("aria-pressed", String(active));
  });
  const name = card.dataset.name;
  planChoice.textContent = name;
  planCta.textContent = `Começar com ${name}`;
}

plans.forEach((card) => card.addEventListener("click", () => selectPlan(card)));

/* ---------- "Cada um no seu ponto de partida" (abas) ---------- */
const levels = {
  iniciante: [
    { titulo: "Primeiro treino", texto: "Planilha pronta para quem está começando.", img: "img/começesuajornada.png" },
    { titulo: "Passo a passo", texto: "Cada exercício explicado, com séries e descanso.", img: "img/cbum+david-laid.png" },
    { titulo: "Cronômetro", texto: "Descanso marcado entre as séries.", img: "img/relogio.png" },
    { titulo: "Sem internet", texto: "Treine mesmo se o sinal da academia falhar.", img: "img/celular.png" },
  ],
  avancado: [
    { titulo: "Treino por divisão", texto: "Monte A, B, C e ajuste a carga a cada semana.", img: "img/treino.png" },
    { titulo: "Progressão de carga", texto: "Veja sua evolução exercício por exercício.", img: "img/carga.png" },
    { titulo: "Histórico completo", texto: "Compare treinos e bata seus recordes.", img: "img/evolução.png" },
    { titulo: "Treino personalizado", texto: "Crie e salve suas próprias rotinas.", img: "img/custom.png" },
  ],
};

const tabs = document.querySelectorAll(".tab");
const panel = document.getElementById("levelPanel");

function renderLevel(level) {
  panel.innerHTML = levels[level]
    .map(
      (item) => `
      <article class="screen">
        <img class="screen-img" src="${item.img}" alt="">
        <h3>${item.titulo}</h3>
        <p>${item.texto}</p>
      </article>`
    )
    .join("");
}

function selectTab(tab) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", String(active));
    t.classList.toggle("is-active", active);
    t.tabIndex = active ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", tab.id);
  renderLevel(tab.dataset.level);
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});

renderLevel("iniciante");

/* ---------- Contador "+12 modalidades" ---------- */
const counter = document.getElementById("countNumber");

function animateCount(el) {
  const target = Number(el.dataset.target);
  if (reduceMotion) { el.textContent = target; return; }

  const duration = 900;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(counter);
        obs.disconnect();
      }
    });
  }, { threshold: 0.6 });
  observer.observe(counter);
}

/* ---------- Rodapé ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
