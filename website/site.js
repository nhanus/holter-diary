// Language-specific paths are readable without script. Resolve older shared
// query links on static hosts and keep the fragment on a language switch.
const lang = document.documentElement.lang;
const choice = new URLSearchParams(location.search).get('lang');
const requested = choice === 'de' || choice === 'en' ? choice : null;
const languageLinks = document.querySelectorAll('.language a');

if (document.body.dataset.page === 'home' &&
    (matchMedia('(display-mode: standalone), (display-mode: minimal-ui)').matches || navigator.standalone === true)) {
  const app = new URL(document.querySelector('.hero .button.primary').href);
  if (requested) app.searchParams.set('lang', requested);
  else if (lang === 'de') app.search = ''; // Preserve the installed diary's language on legacy root launches.
  location.replace(app);
} else if (requested) {
  const link = document.querySelector(`.language a[hreflang="${requested}"]`);
  const target = new URL(link.href);
  target.hash = location.hash;
  location.replace(target);
}

function revealHash() {
  for (const link of languageLinks) {
    link.hash = location.hash;
  }

  const target = document.getElementById(location.hash.slice(1));
  if (target?.tagName === 'DETAILS') target.open = true;
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}

// Reopen a collapsed answer even when its fragment is already in the URL.
for (const link of document.querySelectorAll('a[href^="#question-"]')) {
  link.addEventListener('click', () => {
    const target = document.getElementById(link.hash.slice(1));
    if (target?.tagName === 'DETAILS') target.open = true;
  });
}
window.addEventListener('hashchange', revealHash);
revealHash();
