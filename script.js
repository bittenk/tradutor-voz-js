const inputTexto = document.querySelector(".input-texto");
const resultado = document.querySelector(".traducao");

const idiomaOrigem = document.querySelector(".idioma-origem");
const idiomaDestino = document.querySelector(".idioma-destino");

const botaoTraduzir = document.querySelector(".traduzir");
const botaoInverter = document.querySelector(".inverter");
const botaoMicrofone = document.querySelector(".microfone")

/* ---------------- DEBOUNCE ---------------- */
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

/* ---------------- LOADING ---------------- */
function mostrarLoading() {
  resultado.innerHTML = `<span class="loading"></span> Traduzindo...`;
}

/* ---------------- TRADUÇÃO ---------------- */
async function traduzir() {
  const texto = inputTexto.value.trim();
  if (!texto) {
    resultado.innerText = "";
    return;
  }

  mostrarLoading();

  let origem = idiomaOrigem.value;
  let destino = idiomaDestino.value;

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    texto
  )}&langpair=${origem}|${destino}`;

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    resultado.innerText = dados.responseData.translatedText;
  } catch (erro) {
    console.error(erro);
    resultado.innerText = "Erro ao traduzir.";
  }
}

/* ---------- EVENTOS ---------- */
botaoTraduzir.addEventListener("click", traduzir);
inputTexto.addEventListener("input", debounce(traduzir, 700));

botaoInverter.addEventListener("click", () => {
  const temp = idiomaOrigem.value;
  idiomaOrigem.value = idiomaDestino.value;
  idiomaDestino.value = temp;

  if (inputTexto.value.trim()) traduzir();
});

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert("Seu navegador não suporta reconhecimento de voz.");
} else {
  const recognition = new SpeechRecognition();

  recognition.lang = "pt-BR"; // idioma da fala
  recognition.continuous = false;
  recognition.interimResults = false;

  botaoMicrofone.addEventListener("click", () => {
    recognition.start();
  });

  recognition.onstart = () => {
    resultado.innerText = "Ouvindo...";
  };

  recognition.onresult = (event) => {
    const textoFalado = event.results[0][0].transcript;

    inputTexto.value = textoFalado;

    // opcional: traduz automaticamente após falar
    traduzir();
  };

  recognition.onerror = (event) => {
    console.error(event.error);
    resultado.innerText = "Erro ao capturar áudio.";
  };
}