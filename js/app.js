let state = {
  mode: "phrases",
  index: 0,
  volume: 1,
  autoSpeak: false
};

function getCustomPhrases(){
  return JSON.parse(localStorage.getItem("custom_phrases") || "[]");
}

function saveCustomPhrase(text){
  const list = getCustomPhrases();
  list.push(text);
  localStorage.setItem("custom_phrases", JSON.stringify(list));
}

function getFavorites(){
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

function toggleFavorite(text){
  let favs = getFavorites();
  if(favs.includes(text)){
    favs = favs.filter(f => f !== text);
  } else {
    favs.push(text);
  }
  localStorage.setItem("favorites", JSON.stringify(favs));
}

function getList(){
  if(state.mode === "phrases") return [...PHRASES_BASE, ...getCustomPhrases()];
  if(state.mode === "numbers") return NUMBERS;
  if(state.mode === "reflections") return REFLECTIONS;
  if(state.mode === "favorites") return getFavorites();
}

function render(){
  const text = document.getElementById("textDisplay");
  const label = document.getElementById("modeLabel");
  const list = getList();

  const names = {
    phrases:"Frases",
    numbers:"Números",
    reflections:"Reflexiones",
    favorites:"Favoritos"
  };

  label.innerText = "Modo: " + names[state.mode];

  if(!list.length){
    text.innerText = "Sin favoritos";
    return;
  }

  if(state.index >= list.length) state.index = 0;
  if(state.index < 0) state.index = 0;

  text.innerText = list[state.index];

  if(state.autoSpeak) speak();
}

function speak(){
  const list = getList();
  const u = new SpeechSynthesisUtterance(list[state.index]);
  u.lang = "es-ES";
  u.volume = state.volume;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function next(){ state.index++; render(); }
function prev(){ state.index--; render(); }

function toggleMode(){
  const modes = ["phrases","numbers","reflections","favorites"];
  const i = modes.indexOf(state.mode);
  state.mode = modes[(i + 1) % modes.length];
  state.index = 0;
  render();
}

window.cardApp = { next, prev, speak, toggleMode, toggleFavorite, saveCustomPhrase, render, state };

document.addEventListener("DOMContentLoaded", render);
