(() => {
  const menu = document.getElementById('menu');
  menu.addEventListener('click', event => {
    if (event.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
  });

  const copy = document.querySelector('[data-copy]');
  if (copy && navigator.clipboard) {
    const status = copy.parentElement.querySelector('[role="status"]');
    let timer;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(copy.dataset.copy); } catch { ok = false; }
      status.textContent = ok ? copy.dataset.done : copy.dataset.failed;
      copy.toggleAttribute('data-copied', ok);
      clearTimeout(timer);
      timer = setTimeout(() => { copy.removeAttribute('data-copied'); status.textContent = ''; }, 2200);
    });
  }
})();
