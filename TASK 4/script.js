// Demo playlist
const songs = [
  {
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    src: "Tum Hi Ho_128.mp3"
  },
  {
    title: "Tera Ban Jaunga",
    artist: "Akhil Sachdeva, Tulsi Kumar",
    src: "Tera Ban Jaunga From Kabir Singh-128kbps.mp3"
  },
  {
    title: "Shayad",
    artist: "Arijit Singh",
    src: "Shayad From Love Aaj Kal-128kbps.mp3"
  }
];

let currentSong = 0;
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const titleEl = document.getElementById('song-title');
const artistEl = document.getElementById('song-artist');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volume = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');

function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  titleEl.textContent = song.title;
  artistEl.textContent = song.artist;
  updatePlaylist();
}

function playSong() {
  audio.play();
  playBtn.style.display = 'none';
  pauseBtn.style.display = '';
}

function pauseSong() {
  audio.pause();
  playBtn.style.display = '';
  pauseBtn.style.display = 'none';
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  playSong();
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  playSong();
}

audio.addEventListener('timeupdate', () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});

progress.addEventListener('input', () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener('input', () => {
  audio.volume = volume.value;
});

playBtn.addEventListener('click', playSong);
pauseBtn.addEventListener('click', pauseSong);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
audio.addEventListener('ended', nextSong);

document.addEventListener('DOMContentLoaded', () => {
  loadSong(currentSong);
  audio.volume = volume.value;
  renderPlaylist();
});

function formatTime(sec) {
  if (isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function renderPlaylist() {
  playlistEl.innerHTML = '';
  songs.forEach((song, idx) => {
    const div = document.createElement('div');
    div.className = 'song' + (idx === currentSong ? ' active' : '');
    div.textContent = `${song.title} - ${song.artist}`;
    div.addEventListener('click', () => {
      currentSong = idx;
      loadSong(currentSong);
      playSong();
    });
    playlistEl.appendChild(div);
  });
}

function updatePlaylist() {
  document.querySelectorAll('.playlist .song').forEach((el, idx) => {
    el.classList.toggle('active', idx === currentSong);
  });
}
