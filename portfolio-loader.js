(() => {
  const root = document.documentElement;
  const loader = document.getElementById('portfolio-loader');
  if (!loader || !root.classList.contains('loading-portfolio')) return;
  const pageAreas = [...document.querySelectorAll('header, main, footer')];
  pageAreas.forEach(area => { area.inert = true; });
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(window.portfolioLoadTimer);
    window.clearTimeout(window.portfolioLoaderFallback);
    pageAreas.forEach(area => { area.inert = false; });
    loader.classList.add('is-leaving');
    loader.setAttribute('aria-hidden', 'true');
    loader.inert = true;
    window.setTimeout(() => {
      root.classList.remove('loading-portfolio');
      loader.remove();
    }, 350);
  };
  loader.querySelector('.loader-skip').addEventListener('click', finish);
  window.portfolioLoadTimer = window.setTimeout(finish, 3650);
})();
