/* ===============================
   TEXTO DIGITADO (ABERTURA)
================================ */
const frase = "Eu te amo mais do que eu amo viver.";
let i = 0;
const alvo = document.getElementById("frase");

function escrever() {
  if (i < frase.length) {
    alvo.innerHTML += frase.charAt(i);
    i++;
    setTimeout(escrever, 90);
  }
}
escrever();

/* ===============================
   TRANSIÇÃO + MÚSICA SUAVE
================================ */
const botao = document.getElementById("entrar");
const abertura = document.getElementById("abertura");
const jardim = document.getElementById("jardim");
const musica = document.getElementById("musica");

botao.addEventListener("click", () => {
  abertura.style.opacity = "0";

  setTimeout(() => {
    abertura.style.display = "none";
    jardim.style.display = "block";
    fadeInMusica();
  }, 1200);
});

/* ===============================
   FADE-IN REAL DA MÚSICA
================================ */
function fadeInMusica() {
  musica.volume = 0;
  musica.play();

  let v = 0;
  const fade = setInterval(() => {
    if (v < 0.35) {
      v += 0.01;
      musica.volume = v;
    } else {
      clearInterval(fade);
    }
  }, 200);
}

/* ===============================
   PARALLAX IMPERCEPTÍVEL
================================ */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".atmosfera span").forEach((el, i) => {
    const deslocamento = window.scrollY * 0.03 * (i % 2 === 0 ? 1 : -1);
    el.style.transform = `translateY(${deslocamento}px)`;
  });
});

/* ===============================
   CAPÍTULOS
================================ */
document.querySelectorAll(".capitulo").forEach(c => {
  c.addEventListener("click", () => {
    window.location.href = c.dataset.link;
  });
});
