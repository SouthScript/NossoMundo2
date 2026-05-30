const music = document.getElementById("audio");
const btn = document.getElementById("musicBtn");

const playlist = [
  "assets/music/C418 - Beginning - Minecraft Volume Alpha.mp3",
  "assets/music/C418 - Subwoofer Lullaby - Minecraft Volume Alpha(MP3_160K).mp3",
  "assets/music/C418 - Equinoxe - Minecraft Volume Alpha(MP3_160K).mp3",
  "assets/music/C418 - Wet Hands - Minecraft Volume Alpha(MP3_160K).mp3"
];

let currentTrack = 0;
let playing = false;

// Carrega a primeira música
music.src = playlist[currentTrack];

// Próxima música automaticamente
music.addEventListener("ended", () => {

  currentTrack++;

  if (currentTrack >= playlist.length) {
    currentTrack = 0;
  }

  music.src = playlist[currentTrack];
  music.play();

});

// Botão ligar/desligar
btn.addEventListener("click", () => {

  if (playing) {

    music.pause();
    btn.innerHTML = "🔇 Som: OFF";

  } else {

    music.play();
    btn.innerHTML = "🔊 Som: ON";

  }

  playing = !playing;

});

// Primeira interação do usuário
document.addEventListener("click", () => {

  if (!playing) {

    music.play();
    playing = true;

  }

}, { once: true });