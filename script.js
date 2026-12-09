// Daily Bread: full-size graphic viewer.

(() => {
  const viewer = document.getElementById('viewer');
  const viewerImg = document.getElementById('viewer-img');
  const closeBtn = document.getElementById('viewer-close');

  document.querySelectorAll('.plate__open').forEach((btn) => {
    btn.addEventListener('click', () => {
      const thumb = btn.querySelector('img');
      viewerImg.src = btn.dataset.full;
      viewerImg.alt = thumb.alt;
      if (typeof viewer.showModal === 'function') {
        viewer.showModal();
        viewer.scrollTo(0, 0);
      } else {
        // very old browsers: just open the image
        window.open(btn.dataset.full, '_blank');
      }
    });
  });

  closeBtn.addEventListener('click', () => viewer.close());
  // clicking the picture or the dark area around it closes the viewer
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer || e.target === viewerImg) viewer.close();
  });
})();
