// =================== Player ===================
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const albumArt = document.getElementById('album-art');
const trackName = document.getElementById('track');
const artistName = document.getElementById('artist');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.querySelector('.progress-container');

// Lista de músicas
const tracks = [
  { track: "Música 1", artist: "Autor 1", src: "assets/sounds/musica1.mp3", logo: "assets/images/logo1.png" },
  { track: "Música 2", artist: "Autor 2", src: "assets/sounds/musica2.mp3", logo: "assets/images/logo2.png" },
  { track: "Música 3", artist: "Autor 3", src: "assets/sounds/musica3.mp3", logo: "assets/images/logo3.png" },
  { track: "Música 4", artist: "Autor 4", src: "assets/sounds/musica4.mp3", logo: "assets/images/logo4.png" },
  { track: "Música 5", artist: "Autor 5", src: "assets/sounds/musica5.mp3", logo: "assets/images/logo5.png" },
  { track: "Música 6", artist: "Autor 6", src: "assets/sounds/musica6.mp3", logo: "assets/images/logo6.png" },
  { track: "Música 7", artist: "Autor 7", src: "assets/sounds/musica7.mp3", logo: "assets/images/logo7.png" },
  { track: "Música 8", artist: "Autor 8", src: "assets/sounds/musica8.mp3", logo: "assets/images/logo8.png" },
  { track: "Música 9", artist: "Autor 9", src: "assets/sounds/musica9.mp3", logo: "assets/images/logo9.png" },
  { track: "Música 10", artist: "Autor 10", src: "assets/sounds/musica10.mp3", logo: "assets/images/logo10.png" }
];

let currentTrack = 0;

// =================== Funções Player ===================

// Carrega música
function loadTrack(index){
  const t = tracks[index];
  audio.src = t.src;
  trackName.textContent = t.track;
  artistName.textContent = t.artist;
  albumArt.style.backgroundImage = `url('${t.logo}')`;
}

// Toca ou pausa a música
function togglePlay() {
  if(audio.paused){
    audio.play();
    playBtn.textContent = '❚❚';
  } else {
    audio.pause();
    playBtn.textContent = '▶';
  }
}

// Próxima música
function nextTrack() {
  currentTrack = (currentTrack + 1) % tracks.length;
  loadTrack(currentTrack);
  audio.play();
  playBtn.textContent = '❚❚';
}

// Música anterior
function prevTrack() {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
  audio.play();
  playBtn.textContent = '❚❚';
}

// Atualiza barra de progresso
function updateProgress() {
  if(audio.duration){
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = progress + '%';
  }
}

// Pula para posição da barra clicada
function setProgress(e){
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

// =================== Event Listeners Player ===================
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextTrack); // auto próxima música
progressContainer.addEventListener('click', setProgress);

// Inicializa player
loadTrack(currentTrack);

// =================== Abas Dicas de Estudo ===================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Nenhuma aba aberta por padrão
tabContents.forEach(c => c.classList.remove('active'));
tabButtons.forEach(b => b.classList.remove('active'));

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.tab);

    // Toggle: fecha se já estava aberta
    const isActive = target.classList.contains('active');
    tabContents.forEach(tc => tc.classList.remove('active'));
    tabButtons.forEach(b => b.classList.remove('active'));

    // Abre só se não estava ativa
    if(!isActive){
      target.classList.add('active');
      btn.classList.add('active');
    }
  });
});
