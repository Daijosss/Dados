const token = document.getElementById("token");
const tokenValue = document.getElementById("tokenValue");
const resultDiv = document.getElementById("result");

const soundNormal = document.getElementById("soundNormal");
const soundCrit = document.getElementById("soundCrit");
const soundFail = document.getElementById("soundFail");

function rollSingle(sides) {
  const value = Math.floor(Math.random() * sides) + 1;

  // animação SEMPRE
  token.classList.remove("spin");
  void token.offsetHeight;
  token.classList.add("spin");

  tokenValue.textContent = value;

  const time = new Date().toLocaleTimeString("pt-BR");

  if (sides === 20 && value === 20) {
    soundCrit.currentTime = 0;
    soundCrit.play();
    resultDiv.textContent = `🔥 CRÍTICO! D20 = ${value} • ${time}`;
  } else if (sides === 20 && value === 1) {
    soundFail.currentTime = 0;
    soundFail.play();
    resultDiv.textContent = `💀 FALHA CRÍTICA! D20 = ${value} • ${time}`;
  } else {
    soundNormal.currentTime = 0;
    soundNormal.play();
    resultDiv.textContent = `🎲 D${sides} = ${value} • ${time}`;
  }
}

/* SERVICE WORKER */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
