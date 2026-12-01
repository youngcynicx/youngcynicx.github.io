const nav = document.querySelector('#navigation');
if (nav) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let queued = false;
  const highlight = () => {
    queued = false;
    const header = nav.closest('.header');
    const line = (header?.getBoundingClientRect().bottom ?? 0) + 35;
    const atBottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = atBottom ? sections.length - 1 : -1;
    if (!atBottom) sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= line) current = i;
    });
    links.forEach((link, i) => {
      link.classList.toggle('active', i === current);
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(highlight); } };
  for (const event of ['scroll','resize','load','hashchange']) addEventListener(event, schedule, {passive:true});
  highlight();
}
