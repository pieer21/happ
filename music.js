const audio = document.getElementById("miAudio");
const btn = document.getElementById("btnPlay");
const seek = document.getElementById("seek");
const tiempo = document.getElementById("tiempo");

const fmt = (s) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const seg = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${seg}`;
};

btn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    btn.textContent = "❚❚";
  } else {
    audio.pause();
    btn.textContent = "▶";
  }
});

audio.addEventListener("loadedmetadata", () => {
  seek.max = audio.duration;
});

audio.addEventListener("timeupdate", () => {
  if (!audio.seeking) seek.value = audio.currentTime;
  tiempo.textContent = fmt(audio.currentTime);
});

seek.addEventListener("input", () => {
  audio.currentTime = seek.value;
});

audio.addEventListener("ended", () => {
  btn.textContent = "▶";
});
