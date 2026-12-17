import { initThemeToggle } from './modules/theme.js';
import { initMobileNavigation } from './modules/navigation.js';
import { initSpoilerDemo } from './modules/spoiler-demo.js';
import { initTechStack } from './modules/stack.js';
import { initCaseModal } from './modules/modal.js';
import { initGalleryLightbox } from './modules/gallery.js';
import { initEmailClipboard } from './modules/clipboard.js';
import { initScrollReveal } from './modules/reveal.js';

function bootstrap() {
  initThemeToggle();
  initMobileNavigation();
  initSpoilerDemo();
  initTechStack();
  initCaseModal();
  initGalleryLightbox();
  initEmailClipboard();
  initScrollReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
