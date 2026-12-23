const photoDialog = document.querySelector('.photo-dialog');
const photoOpen = document.querySelector('[data-photo-open]');
const photoClose = document.querySelector('[data-photo-close]');

if (photoDialog && photoOpen && photoClose) {
  photoOpen.addEventListener('click', () => photoDialog.showModal());
  photoClose.addEventListener('click', () => photoDialog.close());
  photoDialog.addEventListener('click', (event) => {
    if (event.target === photoDialog) {
      photoDialog.close();
    }
  });
}

const contactSuccessDialog = document.querySelector('[data-contact-success-dialog]');
const contactSuccessClose = document.querySelector('[data-contact-success-close]');
const closeContactSuccessDialog = () => {
  if (!contactSuccessDialog) {
    return;
  }
  if (typeof contactSuccessDialog.close === 'function') {
    contactSuccessDialog.close();
  } else {
    contactSuccessDialog.removeAttribute('open');
    contactSuccessDialog.removeAttribute('aria-modal');
  }
};
const showContactSuccessDialog = () => {
  if (!contactSuccessDialog) {
    return;
  }
  try {
    if (typeof contactSuccessDialog.showModal === 'function') {
      if (!contactSuccessDialog.open) {
        contactSuccessDialog.showModal();
      }
    } else {
      contactSuccessDialog.setAttribute('open', '');
      contactSuccessDialog.setAttribute('aria-modal', 'true');
      if (contactSuccessClose) {
        contactSuccessClose.focus();
      }
    }
  } catch {
    contactSuccessDialog.setAttribute('open', '');
  }
};

if (contactSuccessDialog && contactSuccessClose) {
  contactSuccessClose.addEventListener('click', closeContactSuccessDialog);
  contactSuccessDialog.addEventListener('click', (event) => {
    if (event.target === contactSuccessDialog) {
      closeContactSuccessDialog();
    }
  });
}

document.querySelectorAll('[data-contact-form]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.dataset.pending === 'true' || form.dataset.submitted === 'true') {
      return;
    }
    const status = form.querySelector('[data-contact-status]');
    const submit = form.querySelector('button[type="submit"]');
    const controls = Array.from(form.querySelectorAll('input, select, textarea, button'));
    const overlay = document.querySelector('[data-contact-submit-overlay]');
    const showOverlay = () => {
      if (!overlay) {
        return;
      }
      const overlayText = overlay.querySelector('[data-contact-overlay-text]');
      if (overlayText) {
        overlayText.textContent = form.dataset.pendingMessage || '正在提交……';
      }
      overlay.classList.add('is-visible');
      overlay.setAttribute('aria-hidden', 'false');
    };
    const hideOverlay = () => {
      if (!overlay) {
        return;
      }
      overlay.classList.remove('is-visible');
      overlay.setAttribute('aria-hidden', 'true');
    };
    const resetTurnstile = () => {
      if (window.turnstile && typeof window.turnstile.reset === 'function') {
        try {
          window.turnstile.reset();
        } catch {
          // Turnstile retry reset is best-effort.
        }
      }
    };
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') || '').trim(),
      company: String(formData.get('company') || '').trim(),
      workEmail: String(formData.get('workEmail') || '').trim(),
      serviceArea: String(formData.get('serviceArea') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      consent: formData.get('consent') === 'on',
      website: String(formData.get('website') || '').trim(),
      turnstileToken: String(formData.get('cf-turnstile-response') || '').trim(),
      sourcePage: `${window.location.origin}${window.location.pathname}`
    };

    if (status) {
      status.textContent = '';
      status.removeAttribute('data-visible');
      delete status.dataset.state;
    }

    form.dataset.pending = 'true';
    form.setAttribute('aria-busy', 'true');
    showOverlay();

    if (submit) {
      submit.disabled = true;
    }

    let submitted = false;
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!status) {
        return;
      }
      delete status.dataset.state;
      if (result.code === 'CONTACT_INQUIRY_RECORDED') {
        status.textContent = form.dataset.recordedMessage || result.message;
        submitted = true;
        form.classList.add('is-submitted');
        form.dataset.submitted = 'true';
        controls.forEach((control) => {
          control.disabled = true;
        });
        if (submit) {
          submit.textContent = form.dataset.submittedLabel || '已提交';
        }
        showContactSuccessDialog();
      } else if (result.code === 'VALIDATION_ERROR') {
        status.textContent = form.dataset.validationMessage || result.message;
      } else if (result.code === 'TURNSTILE_VALIDATION_FAILED') {
        status.textContent = form.dataset.turnstileMessage || result.message;
      } else if (result.code === 'TURNSTILE_NOT_CONFIGURED') {
        status.textContent = form.dataset.configMessage || result.message;
      } else if (result.code === 'CONTACT_DB_NOT_CONFIGURED') {
        status.textContent = form.dataset.storageConfigMessage || result.message;
      } else if (result.code === 'CONTACT_STORAGE_FAILED') {
        status.textContent = form.dataset.storageMessage || result.message;
      } else {
        status.textContent = form.dataset.errorMessage || '联系表单接口暂时无法访问，请稍后再试。';
      }
      if (result.code !== 'CONTACT_INQUIRY_RECORDED') {
        resetTurnstile();
      }
      status.dataset.visible = 'true';
    } catch {
      if (status) {
        delete status.dataset.state;
        status.textContent = form.dataset.errorMessage || '联系表单接口暂时无法访问，请稍后再试。';
        status.dataset.visible = 'true';
      }
      resetTurnstile();
    } finally {
      hideOverlay();
      delete form.dataset.pending;
      form.removeAttribute('aria-busy');
      if (submit && !submitted) {
        submit.disabled = false;
      }
    }
  });
});
