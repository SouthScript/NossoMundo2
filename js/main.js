const audio =
document.getElementById("audio");

const playBtn =
document.getElementById("playBtn");

const soundBtn =
document.querySelector(".sound-btn");

let playing = true;

/* PLAYER */

playBtn.onclick = () => {

  if(playing){

    audio.pause();

    playBtn.innerHTML = "▶";

    soundBtn.innerHTML =
    "🔇 Som: OFF";

  }else{

    audio.play();

    playBtn.innerHTML = "⏸";

    soundBtn.innerHTML =
    "🔊 Som: ON";

  }

  playing = !playing;

};

/* BOTÃO DA NAVBAR */

soundBtn.onclick = () => {

  if(playing){

    audio.pause();

    playBtn.innerHTML = "▶";

    soundBtn.innerHTML =
    "🔇 Som: OFF";

  }else{

    audio.play();

    playBtn.innerHTML = "⏸";

    soundBtn.innerHTML =
    "🔊 Som: ON";

  }

  playing = !playing;

};