(() => {
  const C = window.ApinordicCart;
  const $ = selector => document.querySelector(selector);
  function element(tag, content, className) {
    const node = document.createElement(tag);
    node.textContent = content;
    if (className) node.className = className;
    return node;
  }
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  let activeFilter = 'all';
  function filterProducts() {
    let count = 0;
    document.querySelectorAll('.shop-card').forEach(card => {
      card.hidden = activeFilter !== 'all' && card.dataset.category !== activeFilter;
      if (!card.hidden) count++;
    });
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter)));
    const status = document.querySelector('.catalog-count');
    if (status) status.textContent = C.text(`${count} tuotetta`, `${count} ${count === 1 ? 'product' : 'products'}`);
  }
  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterProducts();
  }));
  const filters = document.querySelector('.catalog-filters');
  if (filters) filters.hidden = false;
  function render() {
    filterProducts();
    document.querySelectorAll('.shop-card').forEach(card => {
      const product = C.products[card.dataset.id];
      if (!product) return;
      const soldOut = product.inStock === false;
      const upcoming = ['comb','pollen'].includes(card.dataset.id);
      card.querySelector('[data-price]').textContent = C.money(product.price);
      const button = card.querySelector('[data-add]');
      button.disabled = soldOut;
      button.dataset.fi = soldOut ? (upcoming ? 'Loppuunmyyty' : 'Loppuunmyyty') : 'Lisää tilauspyyntöön';
      button.dataset.en = soldOut ? (upcoming ? 'Sold out' : 'Sold out') : 'Add to request';
      button.textContent = C.text(button.dataset.fi, button.dataset.en);
      card.querySelector('.qty').hidden = soldOut;
      card.querySelectorAll('.qty input, .qty button').forEach(control => { control.disabled = soldOut; });
      card.querySelector('.stock-badge').hidden = !soldOut;
      card.querySelector('.next-batch-note').hidden = !soldOut;
    });
  }
  if (location.hash === '#kori') location.replace('ostoskori.html');
  if (location.hash === '#tilauspyynto') location.replace('tilauspyynto.html');
  let feedbackTimer;
  const feedback = element('div', '', 'toast');
  feedback.setAttribute('role', 'status');
  document.body.append(feedback);
  document.querySelectorAll('.shop-card').forEach(card => {
    const input = card.querySelector('[data-qty-input]');
    const quantity = () => Math.min(20, Math.max(1, parseInt(input.value, 10) || 1));
    card.querySelectorAll('[data-qty]').forEach(button => button.addEventListener('click', () => {
      input.value = Math.min(20, Math.max(1, quantity() + Number(button.dataset.qty)));
    }));
    card.querySelector('[data-add]').addEventListener('click', () => {
      const id = card.dataset.id;
      if (C.products[id].inStock === false) return;
      C.set(id, (C.items()[id] || 0) + quantity());
      const view = element('button', C.text('Näytä kori', 'View basket'));
      view.type = 'button';
      view.addEventListener('click', C.open);
      feedback.replaceChildren(element('span', C.text('Tuote lisätty tilauspyyntöön', 'Product added to request')), view);
      feedback.classList.add('show');
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => feedback.classList.remove('show'), 4000);
    });
  });
  window.addEventListener('apinordic-cart', render);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
})();
