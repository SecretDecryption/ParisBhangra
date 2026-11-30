const videoDialog = document.querySelector('.video-dialog');
const videoTitle = document.querySelector('#video-title');
const videoPlayer = document.querySelector('.video-player');
const externalVideo = document.querySelector('.external-video');

if (typeof videoDialog.showModal === 'function') {
  document.querySelectorAll('[data-video-id]').forEach((videoLink) => {
    videoLink.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const video = document.createElement('iframe');
      video.src = 'https://www.tiktok.com/player/v1/' + videoLink.dataset.videoId +
        '?autoplay=0&loop=0&rel=0';
      video.title = videoLink.dataset.videoTitle + ' on TikTok';
      video.allow = 'fullscreen; encrypted-media; picture-in-picture';
      video.allowFullscreen = true;

      videoTitle.textContent = videoLink.dataset.videoTitle;
      externalVideo.href = videoLink.href;
      videoPlayer.replaceChildren(video);
      videoDialog.showModal();
    });
  });

  videoDialog.addEventListener('click', (event) => {
    if (event.target === videoDialog) videoDialog.close();
  });

  videoDialog.addEventListener('close', () => {
    videoPlayer.replaceChildren();
  });
}
