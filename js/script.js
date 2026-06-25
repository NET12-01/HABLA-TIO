document.addEventListener("DOMContentLoaded", ()=>{

  document.getElementById("btnPrev").onclick = () => cardApp.prev();
  document.getElementById("btnNext").onclick = () => cardApp.next();
  document.getElementById("btnSpeak").onclick = () => cardApp.speak();
  document.getElementById("btnMode").onclick = () => cardApp.toggleMode();

  document.getElementById("btnFav").onclick = () => {
    const text = document.getElementById("textDisplay").innerText;
    cardApp.toggleFavorite(text);
  };

  document.getElementById("btnShowFavs").onclick = ()=>{
    cardApp.state.mode = "favorites";
    cardApp.state.index = 0;
    cardApp.render();
  };

  document.getElementById("volume").oninput = e =>
    cardApp.state.volume = e.target.value / 100;

  document.getElementById("autoSpeak").onchange = e =>
    cardApp.state.autoSpeak = e.target.checked;

  document.getElementById("savePhraseBtn").onclick = ()=>{
    const input = document.getElementById("newPhraseInput");
    const txt = input.value.trim();
    if(!txt) return;
    cardApp.saveCustomPhrase(txt);
    input.value = "";
    cardApp.render();
  };

});
