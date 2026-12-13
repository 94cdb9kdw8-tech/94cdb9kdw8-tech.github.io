// Native buttons share an interaction model. Without this script, every full record remains visible.
for (const exhibit of document.querySelectorAll('[data-exhibit]')) {
  const controls = exhibit.querySelector('.exhibit-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const figures = exhibit.querySelectorAll('[data-views]');
  function select(view) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.view === view));
    for (const figure of figures) figure.hidden = !figure.dataset.views.split(' ').includes(view);
  }
  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.view));
  select(exhibit.dataset.exhibit);
  controls.hidden = false;
}

for (const image of document.querySelectorAll('img[data-evidence-image]')) {
  const frame = image.parentElement;
  function useFallback() {
    image.hidden = true;
    frame.querySelector('.image-fallback').hidden = false;
  }
  image.addEventListener('error', useFallback, { once: true });
  if (image.complete && !image.naturalWidth) useFallback();
}
