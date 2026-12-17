export function initGalleryLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const galleryTriggers = Array.from(document.querySelectorAll('.gallery-trigger'));

  if (
    !lightbox ||
    !lightboxImg ||
    !lightboxCaption ||
    !lightboxCounter ||
    !lightboxClose ||
    !lightboxPrev ||
    !lightboxNext ||
    !galleryTriggers.length
  ) {
    return;
  }

  const galleryItems = galleryTriggers.map((trigger) => {
    const img = trigger.querySelector('img');
    const figcaption = trigger.closest('figure')?.querySelector('figcaption');
    return {
      src: img ? img.getAttribute('src') || '' : '',
      alt: img ? img.getAttribute('alt') || '' : '',
      caption: figcaption ? figcaption.textContent.trim() : '',
    };
  });

  let currentIndex = 0;

  function renderLightbox(index) {
    if (!galleryItems.length) return;
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
      galleryItems.length
    ).padStart(2, '0')}`;
  }

  function toggleLightbox(show, index = currentIndex) {
    if (show) renderLightbox(index);
    lightbox.classList.toggle('hidden', !show);
    lightbox.classList.toggle('flex', show);
    document.body.style.overflow = show ? 'hidden' : '';
  }

  galleryTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-gallery-index')) || 0;
      toggleLightbox(true, idx);
    });
  });

  lightboxClose.addEventListener('click', () => toggleLightbox(false));
  lightboxPrev.addEventListener('click', () => renderLightbox(currentIndex - 1));
  lightboxNext.addEventListener('click', () => renderLightbox(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) toggleLightbox(false);
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') toggleLightbox(false);
    if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
  });
}
