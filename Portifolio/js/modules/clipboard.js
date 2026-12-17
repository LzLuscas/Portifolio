// Usa Clipboard API quando disponível e cai para execCommand em contextos restritos (ex: iframe)
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // segue para o fallback abaixo
    }
  }

  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  tempInput.setAttribute('readonly', '');
  tempInput.style.position = 'absolute';
  tempInput.style.left = '-9999px';
  document.body.appendChild(tempInput);
  tempInput.select();

  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(tempInput);
  }
}

export function initEmailClipboard() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const emailTextEl = document.getElementById('email-text');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  if (!copyBtn || !copyLabel || !toast || !toastMessage) return;

  const emailAddress = emailTextEl?.textContent?.trim() || 'lucas.oliveirasilvap@gmail.com';
  let toastTimeout;

  function showToast(msg) {
    toastMessage.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-4');
    }, 2500);
  }

  copyBtn.addEventListener('click', async () => {
    const ok = await copyText(emailAddress);
    if (ok) {
      copyLabel.textContent = 'Copiado!';
      showToast('E-mail copiado para a área de transferência!');
      setTimeout(() => {
        copyLabel.textContent = 'Copiar e-mail';
      }, 2200);
    } else {
      showToast('Não foi possível copiar automaticamente.');
    }
  });
}
