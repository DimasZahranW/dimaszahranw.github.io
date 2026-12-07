// Keep the current section when switching between the two static pages.
for (const link of document.querySelectorAll('[data-language]')) {
  const page = link.getAttribute('href');
  const keepSection = () => { link.href = page + window.location.hash; };
  keepSection();
  window.addEventListener('hashchange', keepSection);
}
