const header = document.getElementById('header');
const progressBar = document.getElementById('progressBar');

const updateScroll = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  header.classList.toggle('scrolled', window.scrollY > 24);
  document.documentElement.style.setProperty('--scroll-shift', `${window.scrollY}px`);
};

window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();
