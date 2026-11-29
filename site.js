(() => {
  const menuButton = document.querySelector('[data-menu-button]');
  const menuId = menuButton?.getAttribute('aria-controls');
  const menu = menuId ? document.getElementById(menuId) : null;

  if (menuButton && menu) {
    menuButton.setAttribute('aria-label', 'Open navigation');
    const setMenu = (open, moveFocus = false) => {
      menu.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      if (open && moveFocus) menu.querySelector('a')?.focus();
      if (!open && menu.contains(document.activeElement)) menuButton.focus();
    };

    menuButton.addEventListener('click', () => {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true', true);
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false);
    });
  }

  const form = document.getElementById('contact-form');
  if (!form) return;

  const endpoint = form.getAttribute('action');
  const submitButton = form.querySelector('[type="submit"]');
  const sendingStatus = document.getElementById('form-status');
  const errorMessage = document.getElementById('form-error');
  const successPanel = document.getElementById('form-success');
  const honeypot = form.querySelector('[name="company"]');
  const directEmail = 'moldguard.dev.team@gmail.com';

  const showError = (message) => {
    if (sendingStatus) sendingStatus.hidden = true;
    if (errorMessage) {
      errorMessage.textContent = message;
      errorMessage.hidden = false;
    }
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Send enquiry';
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (honeypot?.value) return;

    if (errorMessage) errorMessage.hidden = true;
    if (sendingStatus) {
      sendingStatus.textContent = 'Sending enquiry…';
      sendingStatus.hidden = false;
    }
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
    }

    const body = new URLSearchParams(new FormData(form));
    body.set('fvv', '1');
    body.set('pageHistory', '0');
    body.set('fbzx', '0');
    body.delete('company');

    try {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      form.hidden = true;
      if (sendingStatus) sendingStatus.hidden = true;
      if (successPanel) {
        successPanel.hidden = false;
        successPanel.focus();
      }
    } catch {
      showError(`That did not send. Email us directly at ${directEmail}.`);
    }
  });

  document.querySelector('[data-form-reset]')?.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    if (successPanel) successPanel.hidden = true;
    if (errorMessage) errorMessage.hidden = true;
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Send enquiry';
    }
    form.querySelector('input, select, textarea')?.focus();
  });
})();
