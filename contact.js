const button = document.querySelector('#copy-email');
const status = document.querySelector('#copy-status');
const address = document.querySelector('#email-address');
button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    status.textContent = 'Adresse copiée.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(address);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Adresse sélectionnée : utilisez Copier dans votre appareil.';
  }
});
