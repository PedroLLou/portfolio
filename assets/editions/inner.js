(() => {
  const dialog = document.querySelector('.ix-dialog');
  if (!dialog?.showModal) return;
  const full = dialog.querySelector('[data-full]');
  document.querySelectorAll('[data-enlarge]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const img = new Image();
      img.alt = link.querySelector('img').alt;
      img.src = link.href;
      full.replaceChildren(img);
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target === full) dialog.close();
  });
  dialog.addEventListener('close', () => full.replaceChildren());
})();
