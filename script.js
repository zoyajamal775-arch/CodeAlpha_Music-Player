document.getElementById("addSongsBtn").addEventListener("click", () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "audio/*";
  input.multiple = true;
  
  input.onchange = e => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const url = URL.createObjectURL(file);
      songs.push({ name: file.name, url });
    });
    renderSongs();
  };
  
  input.click();
});
const playlistDiv = document.getElementById("playlist");
const nowPlaying = document.getElementById("nowPlaying");
const audio = new Audio();
let currentIndex = 0;
let shuffle = false;
let repeat = false;

// Example songs
// Start with empty playlist
const songs = [];

// ==== Render Playlist ====
function renderSongs() {
  playlistDiv.innerHTML = "";
  songs.forEach((song, index) => {
    const div = document.createElement("div");
    div.className = "song";
    if (index === currentIndex) div.classList.add("active");

    div.innerHTML = `
      <div>
        <strong>${song.name}</strong><br>
        <small>Local Audio</small>
      </div>
      <div class="cover">
        <span></span><span></span><span></span><span></span><span></span>
      </div>
    `;

    div.onclick = () => playSong(index);
    playlistDiv.appendChild(div);
  });
}

// ==== Play a Song ====
function playSong(index) {
  currentIndex = index;
  audio.src = songs[index].url;
  audio.play();
  nowPlaying.innerText = `Now Playing: ${songs[index].name}`;

  // Update active class
  document.querySelectorAll(".song").forEach(s => s.classList.remove("active"));
  const songDivs = playlistDiv.querySelectorAll(".song");
  if (songDivs[index]) songDivs[index].classList.add("active");
}

// ==== Controls ====
document.getElementById("playBtn").addEventListener("click", () => audio.play());
document.getElementById("pauseBtn").addEventListener("click", () => audio.pause());
document.getElementById("stopBtn").addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;
});

document.getElementById("nextBtn").addEventListener("click", () => {
  nextSong();
});
document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  playSong(currentIndex);
});

// ==== Shuffle & Repeat ====
document.getElementById("shuffleBtn").addEventListener("click", () => {
  shuffle = !shuffle;
  alert(`Shuffle ${shuffle ? "ON" : "OFF"}`);
});

document.getElementById("repeatBtn").addEventListener("click", () => {
  repeat = !repeat;
  alert(`Repeat ${repeat ? "ON" : "OFF"}`);
});

// ==== Volume ====
const volumeSlider = document.getElementById("volumeSlider");
volumeSlider.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});
audio.volume = volumeSlider.value;

// ==== Auto Next Song ====
audio.addEventListener("ended", () => {
  if (repeat) {
    playSong(currentIndex);
  } else if (shuffle) {
    let rand = Math.floor(Math.random() * songs.length);
    playSong(rand);
  } else {
    nextSong();
  }
});

function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  playSong(currentIndex);
}

// ==== Initialize ====
renderSongs();
playSong(currentIndex);
// ==== Initialize ====
renderSongs();
if(songs.length > 0) {
  playSong(currentIndex);
} else {
  nowPlaying.innerText = "Now Playing: None";
}
function updateControls() {
  const disabled = songs.length === 0;
  document.getElementById("playBtn").disabled = disabled;
  document.getElementById("pauseBtn").disabled = disabled;
  document.getElementById("stopBtn").disabled = disabled;
  document.getElementById("nextBtn").disabled = disabled;
  document.getElementById("prevBtn").disabled = disabled;
  document.getElementById("shuffleBtn").disabled = disabled;
  document.getElementById("repeatBtn").disabled = disabled;
}

// Call after rendering songs
updateControls();
files.forEach(file => {
  const url = URL.createObjectURL(file);
  songs.push({ name: file.name, url });
});
renderSongs();
updateControls();

