const serviceField = document.getElementById('contact-service');
const languageLink = document.querySelector('.home-language');
const alternateHome = languageLink.getAttribute('href');
const contactSection = document.getElementById('contact');

function selectService(service) {
  if (Array.from(serviceField.options).some((option) => option.value === service)) {
    serviceField.value = service;
  }
}

function syncLanguageLink() {
  const query = serviceField.value === 'not-sure-yet' ? '' : '?service=' + serviceField.value;
  languageLink.href = alternateHome + query + (location.hash === '#contact' ? '#contact' : '');
}

function syncContact() {
  const url = new URL(location.href);
  if (serviceField.value === 'not-sure-yet') {
    url.searchParams.delete('service');
  } else {
    url.searchParams.set('service', serviceField.value);
  }
  url.hash = 'contact';
  history.replaceState(history.state, '', url);
  syncLanguageLink();
}

selectService(new URLSearchParams(location.search).get('service'));
syncLanguageLink();
serviceField.addEventListener('change', syncContact);
window.addEventListener('hashchange', syncLanguageLink);

document.querySelectorAll('a[data-service]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || serviceField.disabled) {
      return;
    }
    // Keep the inquiry in place, even when choosing another service at the same anchor.
    event.preventDefault();
    selectService(link.dataset.service);
    syncContact();
    contactSection.focus({ preventScroll: true });
    contactSection.scrollIntoView();
  });
});
