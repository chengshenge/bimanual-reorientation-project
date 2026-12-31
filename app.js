'use strict';
const videos = [...document.querySelectorAll('video')];
for (const video of videos) {
  const frame = video.parentElement;
  frame.classList.add('is-idle');
  frame.style.backgroundImage = `url("${video.poster}")`;
  video.controls = false;
  const playButton = document.createElement('button');
  playButton.type = 'button';
  playButton.className = 'play-overlay';
  playButton.setAttribute('aria-label', `Play ${video.getAttribute('aria-label')}`);
  playButton.innerHTML = '<span class="play-circle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg></span>';
  frame.append(playButton);
  const reveal = () => {
    frame.classList.remove('is-idle');
    playButton.hidden = true;
    video.controls = true;
  };
  playButton.addEventListener('click', async () => {
    reveal();
    try { await video.play(); } catch { /* Native controls remain available. */ }
  });
  video.addEventListener('play', () => {
    reveal();
    for (const other of videos) if (other !== video) other.pause();
  });
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) for (const video of videos) video.pause();
});
