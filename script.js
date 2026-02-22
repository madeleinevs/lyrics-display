let lines = [];
let index = 0;
let timer = null;

const lyricEl     = document.getElementById('lyric');
const progressEl  = document.getElementById('progress');
const progressBar = document.getElementById('progressBar');
const btnPrev     = document.getElementById('btnPrev');
const btnPlay     = document.getElementById('btnPlay');
const btnNext     = document.getElementById('btnNext');

async function loadLyrics() {
  const res = await fetch('wichita_lineman_lyrics.txt');
  const text = await res.text();
  lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  show(0);
}

function show(i) {
  lyricEl.classList.add('fade');
  index = ((i % lines.length) + lines.length) % lines.length;
  setTimeout(() => {
    lyricEl.textContent = lines[index];
    progressEl.textContent = `${index + 1} / ${lines.length}`;
    progressBar.style.width = `${((index + 1) / lines.length) * 100}%`;
    lyricEl.classList.remove('fade');
  }, 150);
}

function startPlay() {
  if (timer) return;
  btnPlay.textContent = 'Pause';
  btnPlay.classList.add('playing');
  timer = setInterval(() => show(index + 1), 2000);
}

function stopPlay() {
  clearInterval(timer);
  timer = null;
  btnPlay.textContent = 'Play';
  btnPlay.classList.remove('playing');
}

btnPrev.addEventListener('click', () => { stopPlay(); show(index - 1); });
btnNext.addEventListener('click', () => { stopPlay(); show(index + 1); });
btnPlay.addEventListener('click', () => timer ? stopPlay() : startPlay());

loadLyrics();
