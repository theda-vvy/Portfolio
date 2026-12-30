/**
 * Runs in <head>, before the first paint. When a link to a case study is followed, the picture inside it
 * ([data-carry]) and the opening picture of the case study share one view-transition name, so the browser
 * grows one into the other. Going back shrinks it again. The names exist only for that navigation.
 * Browsers without cross-document view transitions never fire these events and load the page as usual.
 */
export const carryScript = `(() => {
  if (!('onpagereveal' in window)) return;
  const heroes = '.roll-hero-film video,.ap-hero-film,.um-hero-media,.ev-hero-media,.sc-hero-frame,.pc-hero-art,.tv-hero-art,.rv-hero,.case-hero>.project-cover';
  const slugOf = (url) => { const match = url && /^\\/work\\/([^/]+)\\/?$/.exec(new URL(url).pathname); return match && match[1]; };
  const seen = (node) => { if (!node) return false; const box = node.getBoundingClientRect(); return box.width > 0 && box.bottom > 90 && box.top < innerHeight; };
  const linked = (slug) => [...document.querySelectorAll('a[href="/work/' + slug + '"] [data-carry]')].find(seen);
  const hero = () => { const node = document.querySelector(heroes); return seen(node) ? node : undefined; };
  let named;
  const clear = () => { if (named) named.style.viewTransitionName = ''; named = undefined; delete document.documentElement.dataset.arrive; };
  const name = (node) => { clear(); if (!node) return; named = node; node.style.viewTransitionName = 'project-image'; };

  const here = slugOf(location.href);
  if (here) {
    // Hold the first paint until the opening picture has been parsed.
    const expect = document.createElement('link');
    expect.rel = 'expect'; expect.href = '#main'; expect.blocking = 'render';
    document.head.append(expect);
  }
  addEventListener('pageswap', (event) => {
    if (!event.viewTransition || !event.activation) return;
    const to = slugOf(event.activation.entry.url);
    name(to ? linked(to) : hero());
  });
  addEventListener('pagereveal', (event) => {
    clear();
    if (!event.viewTransition) return;
    const activation = window.navigation && navigation.activation;
    const from = activation && activation.from && slugOf(activation.from.url);
    name(here ? hero() : from && linked(from));
    if (here) document.documentElement.dataset.arrive = '';
    event.viewTransition.finished.finally(clear);
  });
})();`;
