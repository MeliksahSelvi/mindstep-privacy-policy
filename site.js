// The pages read fully without this file; it only adds small conveniences.

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// The contents list is folded on phones and open beside the text on wide screens.
const toc = document.querySelector('.toc');
if (toc) {
  const wide = matchMedia('(min-width: 940px)');
  const sync = () => { toc.open = wide.matches; };
  sync();
  wide.addEventListener('change', sync);
  toc.addEventListener('click', (e) => {
    if (e.target.closest('a') && !wide.matches) toc.open = false;
  });
}

// Switching language keeps the reader in the same section.
document.querySelectorAll('.lang a').forEach((a) => {
  a.addEventListener('click', () => { a.hash = location.hash; });
});

// On the start page, readers whose device is not in Turkish see English first.
const choices = document.querySelector('.choices');
if (choices && !navigator.language.toLowerCase().startsWith('tr')) {
  choices.prepend(choices.querySelector('[lang="en"]'));
}
