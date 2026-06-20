const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const coverEl = document.getElementById('cover');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeEl = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');
const autoplayEl = document.getElementById('autoplay');

// Playlist: either local files (put in ./songs/) or remote examples
const songs = [
  {title:'SoundHelix Song 1', artist:'SoundHelix', src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', cover:''},
  {title:'SoundHelix Song 2', artist:'SoundHelix', src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', cover:''},
  {title:'Local Sample', artist:'You', src:'songs/sample.mp3', cover:''}
];

let currentIndex = 0;
let isPlaying = false;

function loadSong(index){
  const s = songs[index];
  audio.src = s.src;
  titleEl.textContent = s.title;
  artistEl.textContent = s.artist;
  coverEl.src = s.cover || 'https://via.placeholder.com/240x240?text=Cover';
  document.querySelectorAll('#playlist li').forEach((li,i)=> li.classList.toggle('active', i===index));
}

function play(){
  audio.play();
  isPlaying = true; playBtn.textContent = '⏸️';
}
function pause(){
  audio.pause();
  isPlaying = false; playBtn.textContent = '▶️';
}
function togglePlay(){ isPlaying ? pause() : play(); }

function prev(){ currentIndex = (currentIndex - 1 + songs.length) % songs.length; loadSong(currentIndex); play(); }
function next(){ currentIndex = (currentIndex + 1) % songs.length; loadSong(currentIndex); play(); }

// Time formatting
function fmt(t){
  if (isNaN(t)) return '0:00';
  const m = Math.floor(t/60); const s = Math.floor(t%60); return `${m}:${s.toString().padStart(2,'0')}`;
}

// Events
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);

audio.addEventListener('timeupdate', ()=>{
  if (!audio.duration) return;
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent;
  currentTimeEl.textContent = fmt(audio.currentTime);
});

audio.addEventListener('loadedmetadata', ()=>{
  durationEl.textContent = fmt(audio.duration);
});

progress.addEventListener('input', ()=>{
  if (!audio.duration) return;
  const t = (progress.value / 100) * audio.duration;
  audio.currentTime = t;
});

volumeEl.addEventListener('input', ()=>{ audio.volume = volumeEl.value; });

audio.addEventListener('ended', ()=>{
  if (autoplayEl.checked) next(); else pause();
});

// Build playlist UI
function buildPlaylist(){
  playlistEl.innerHTML = '';
  songs.forEach((s, i)=>{
    const li = document.createElement('li');
    li.innerHTML = `<div>${s.title}<div class="artist">${s.artist}</div></div><div>${fmt(0)}</div>`;
    li.addEventListener('click', ()=>{ currentIndex = i; loadSong(i); play(); });
    playlistEl.appendChild(li);
  });
}

// Initialize
buildPlaylist();
loadSong(currentIndex);

// Allow clicking on progress bar to seek (works with input)

// Optional: keyboard shortcuts
document.addEventListener('keydown', (e)=>{
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  if (e.code === 'ArrowRight') next();
  if (e.code === 'ArrowLeft') prev();
});
