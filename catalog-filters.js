(() => {
  const filters = document.querySelector('.catalog-filters');
  const cards = [...document.querySelectorAll('.shop-card')];
  const status = document.querySelector('.catalog-count');
  if (!filters || !cards.length || !status) return;
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  let active = 'all';
  function render() {
    let count = 0;
    cards.forEach(card => { card.hidden = active !== 'all' && card.dataset.category !== active; if (!card.hidden) count++; });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === active)));
    status.textContent = document.documentElement.lang === 'en' ? count + (count === 1 ? ' product' : ' products') : count + (count === 1 ? ' tuote' : ' tuotetta');
  }
  buttons.forEach(button => button.addEventListener('click', () => { active = button.dataset.filter; render(); }));
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  filters.hidden = false;
  render();
})();
