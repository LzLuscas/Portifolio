/**
 * Initializes the Konbimo technical summary modal.
 */
export function initCaseModal() {
  const modal = document.getElementById('case-modal');
  const openModalBtn = document.getElementById('open-case-modal');
  const closeModalBtn = document.getElementById('close-case-modal');
  const closeModalFooter = document.getElementById('close-case-modal-footer');

  if (!modal || !openModalBtn || !closeModalBtn || !closeModalFooter) return;

  function toggleModal(show) {
    modal.classList.toggle('hidden', !show);
    modal.classList.toggle('flex', show);
    document.body.style.overflow = show ? 'hidden' : '';
  }

  openModalBtn.addEventListener('click', () => toggleModal(true));
  closeModalBtn.addEventListener('click', () => toggleModal(false));
  closeModalFooter.addEventListener('click', () => toggleModal(false));

  modal.addEventListener('click', (event) => {
    if (event.target === modal) toggleModal(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      toggleModal(false);
    }
  });
}
