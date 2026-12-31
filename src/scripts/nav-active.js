const navLinks = [...document.querySelectorAll('#navLinks a:not(.nav-cta)')];
const sections = navLinks
  .map(link => ({ link, section: document.querySelector(`#${link.getAttribute('href').split('#')[1]}`) }))
  .filter(item => item.section);

const setActive = activeLink => {
  navLinks.forEach(link => {
    const isActive = link === activeLink;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const match = sections.find(item => item.section === entry.target);
    if (match) setActive(match.link);
  });
}, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

sections.forEach(item => observer.observe(item.section));
