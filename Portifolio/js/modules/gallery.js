/**
 * Initializes the screenshot gallery lightbox modal with keyboard navigation.
 */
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

  let currentGalleryIndex = 0;

  function renderLightbox(index) {
    if (!galleryItems.length) return;
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${String(currentGalleryIndex + 1).padStart(2, '0')} / ${String(
      galleryItems.length
    ).padStart(2, '0')}`;
  }

  function toggleLightbox(show, index = currentGalleryIndex) {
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
  lightboxPrev.addEventListener('click', () => renderLightbox(currentGalleryIndex - 1));
  lightboxNext.addEventListener('click', () => renderLightbox(currentGalleryIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) toggleLightbox(false);
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.classList.contains('hidden')) return;
    if (event.key === 'Escape') toggleLightbox(false);
    if (event.key === 'ArrowLeft') renderLightbox(currentGalleryIndex - 1);
    if (event.key === 'ArrowRight') renderLightbox(currentGalleryIndex + 1);
  });
}
