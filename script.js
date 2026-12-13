(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Shared products and services navigation
  const productNav = $('.nav nav');
  if (productNav) {
    productNav.querySelector('a[href="hunajamme.html"]')?.remove();
    const links = ['pesaosakkuus.html'].map(href => productNav.querySelector('a[href="' + href + '"]'));
    if (links.length && links.every(Boolean)) {
      const group = document.createElement('details');
      group.className = 'products-nav';
      group.innerHTML = '<summary><span data-fi="Tuotteet ja palvelut" data-en="Products &amp; Services">Tuotteet ja palvelut</span></summary><div class="products-nav-links"></div>';
      links[0].before(group);
      links.forEach(link => group.lastElementChild.append(link));
      const current = location.pathname.split('/').pop();
      links.forEach(link => {
        if (link.getAttribute('href') === current) {
          link.setAttribute('aria-current', 'page');
          group.classList.add('active');
        }
      });
      const desktopHover = window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
      group.addEventListener('pointerenter', e => {
        if (desktopHover.matches && e.pointerType === 'mouse') group.open = true;
      });
      group.addEventListener('pointerleave', e => {
        if (desktopHover.matches && e.pointerType === 'mouse' && !group.querySelector('.products-nav-links').contains(document.activeElement)) group.open = false;
      });
      group.querySelector('summary').addEventListener('click', e => {
        if (desktopHover.matches && e.detail > 0) { e.preventDefault(); group.open = true; }
      });
      document.addEventListener('click', e => { if (!group.contains(e.target)) group.open = false; });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && group.open) { group.open = false; group.querySelector('summary').focus(); }
      });
      const style = document.createElement('style');
      style.textContent = `
        .products-nav{position:relative;font-size:12px;font-weight:600}
        .products-nav summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:7px;min-height:44px}
        .products-nav summary::-webkit-details-marker{display:none}
        .products-nav summary::after{content:"";width:6px;height:6px;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:rotate(45deg);margin-top:-3px}
        .products-nav[open] summary::after{transform:rotate(225deg);margin-top:3px}
        .products-nav.active summary,.products-nav a[aria-current="page"]{color:#f5cf65}
        .products-nav-links{position:absolute;top:100%;left:0;min-width:210px;background:#082c20;color:#fffdf5;border:1px solid #456353;border-radius:8px;box-shadow:0 12px 24px rgba(0,0,0,.1);padding:8px;z-index:25}
        .products-nav-links a{display:block;color:inherit;text-decoration:none;padding:12px 14px;border-radius:4px}
        .products-nav-links a:hover{background:#244b39;color:#fffdf5}
        .products-nav summary:focus-visible,.products-nav-links a:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
        @media(min-width:901px) and (max-width:1180px){.products-nav{font-size:11px}}
        @media(max-width:900px){.products-nav{width:100%}.products-nav-links{position:static;box-shadow:none;border:0;padding:0 0 0 12px;background:transparent}.products-nav-links a{padding:12px 8px}}
      `;
      document.head.append(style);
    }
  }

  // Extended bilingual navigation
  if (productNav) {
    const makeLink = ([href,fi,en]) => { const a=document.createElement('a');a.href=href;a.dataset.fi=fi;a.dataset.en=en;a.textContent=fi; if(location.pathname.split('/').pop().replace(/\.html$/,'')===href.replace(/\.html$/,''))a.setAttribute('aria-current','page');return a; };
    const products=productNav.querySelector('.products-nav-links');
    if(products) [['polytyspalvelut.html','Pölytyspalvelut','Pollination services'],['yrityksille.html','Yrityksille','For businesses']].forEach(x=>products.append(makeLink(x)));
    const groups=[
      ['Hunajatietoa','Honey knowledge',[['hunajatietoa.html','Hunajatietoa','Honey knowledge'],['jaljitettavyys.html','Hunajan jäljitettävyys','Traceability'],['ukk.html','UKK','FAQ']]]
    ];
    const anchor=productNav.querySelector('a[href="verkkokauppa.html"]');
    if(anchor) groups.forEach(([fi,en,items])=>{const d=document.createElement('details');d.className='products-nav';const s=document.createElement('summary');const span=document.createElement('span');span.dataset.fi=fi;span.dataset.en=en;span.textContent=fi;s.append(span);const list=document.createElement('div');list.className='products-nav-links';items.forEach(x=>list.append(makeLink(x)));d.append(s,list);anchor.before(d);if(list.querySelector('[aria-current]'))d.classList.add('active');const hover=matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');d.addEventListener('pointerenter',e=>{if(hover.matches&&e.pointerType==='mouse')d.open=true});d.addEventListener('pointerleave',e=>{if(hover.matches&&e.pointerType==='mouse'&&!list.contains(document.activeElement))d.open=false});document.addEventListener('click',e=>{if(!d.contains(e.target))d.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.open){d.open=false;s.focus()}});});
  }

  // Customer help links in footer
  const helpFooter = document.querySelector('.footer-links');
  if(helpFooter) {
    [['ukk.html','UKK','FAQ'],['toimitus.html','Toimitus ja nouto','Delivery and collection']].forEach(([href,fi,en])=>{
      if(!helpFooter.querySelector('a[href="'+href+'"]')){const a=document.createElement('a');a.href=href;a.dataset.fi=fi;a.dataset.en=en;a.textContent=fi;helpFooter.prepend(a);}
    });
  }
  // Mobile menu
  const menuBtn = $('.menu'), nav = $('.nav nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    $$('.nav nav a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  // Language toggle (FI/EN)
  const langButtons = $$('[data-lang]');
  const searchInput = $('#site-search');
  function setLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('.cart-link').forEach(a => { a.setAttribute('aria-label', lang === 'fi' ? 'Ostoskori' : 'Basket'); a.title = lang === 'fi' ? 'Ostoskori' : 'Basket'; });
    $$('[data-fi][data-en]').forEach(el => {
      const v = el.dataset[lang];
      if (v == null) return;
      if (v.includes('|')) {
        const [a, b] = v.split('|');
        el.textContent = '';
        el.append(a, document.createElement('br'));
        if (el.tagName === 'H1') {
          const em = document.createElement('em');
          em.textContent = b;
          el.append(em);
        } else el.append(b);
      } else el.textContent = v;
    });
    $$('[data-aria-fi][data-aria-en]').forEach(el => el.setAttribute('aria-label', lang === 'fi' ? el.dataset.ariaFi : el.dataset.ariaEn));
    langButtons.forEach(b => { b.classList.toggle('active', b.dataset.lang === lang); b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    [['.menu','Avaa valikko','Open menu'],['.search-toggle','Haku','Search'],['.search-close','Sulje','Close']].forEach(([selector,fi,en]) => {
      const el = $(selector); if (el) { el.setAttribute('aria-label', lang === 'fi' ? fi : en); if(el.hasAttribute('title')) el.title = lang === 'fi' ? fi : en; }
    });
    if (searchInput) {
      const key = 'placeholder' + lang.charAt(0).toUpperCase() + lang.slice(1);
      searchInput.placeholder = searchInput.dataset[key] || searchInput.placeholder;
    }
    try { localStorage.setItem('apinordic-lang', lang); } catch (e) {}
  }
  langButtons.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = 'fi';
  try { saved = localStorage.getItem('apinordic-lang') || 'fi'; } catch (e) {}
  setLang(saved === 'en' ? 'en' : 'fi');

  // Search
  const toggle = $('.search-toggle'), panel = $('.search-panel'),
        closeBtn = $('.search-close'), status = $('#search-status');
  if (toggle && panel && searchInput) {
    toggle.addEventListener('click', () => {
      panel.classList.toggle('open');
      if (panel.classList.contains('open')) setTimeout(() => searchInput.focus(), 50);
    });
    if (closeBtn) closeBtn.addEventListener('click', () => panel.classList.remove('open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') panel.classList.remove('open'); });
    searchInput.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const lang = document.documentElement.lang;
      const q = searchInput.value.trim().toLocaleLowerCase(lang);
      if (!q) return;
      const hit = $$('main h1, main h2, main h3, main p, main blockquote')
        .find(el => el.textContent.toLocaleLowerCase(lang).includes(q));
      if (hit) {
        hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
        status.textContent = lang === 'fi' ? 'Tulos löytyi.' : 'Result found.';
        panel.classList.remove('open');
      } else {
        status.textContent = lang === 'fi' ? 'Hakusanalla ei löytynyt sisältöä.' : 'No matching content found.';
      }
    });
  }

  // Active menu link
  const current = location.pathname.split('/').pop() || 'index.html';
  $$('.nav nav > a').forEach(a => {
    if (a.getAttribute('href') === current) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
  });

})();

(() => {
  const products = {
    '250': { price: 4.90, inStock: false, image: 'assets/honey-250g.png', fi: 'Hunaja 250 g, puristuspullo', en: 'Honey 250 g, squeeze bottle' },
    '500': { price: 8.90, inStock: false, image: 'assets/honey-500g.png', fi: 'Hunaja 500 g, lasipurkki', en: 'Honey 500 g, glass jar' },
    'comb': { price: 20, inStock: false, image: 'assets/hunajakenno.png', fi: 'Kennohunaja / kg', en: 'Honeycomb / kg' },
    'pollen': { price: 65, inStock: false, image: 'assets/siitepoly.png', fi: 'Siitepöly 1 kg', en: 'Bee pollen 1 kg' },
    'duo': { price: 15.90, inStock: false, image: 'assets/honey-duo.webp', fi: 'Hunajalahja 2 × 500 g', en: 'Honey gift set 2 × 500 g' }
  };

  // Change only products[id].inStock above: true = available, false = sold out.
  const stockState = () => {
    const available = Object.values(products).filter(product => product.inStock !== false).length;
    return available === 0 ? 'none' : available === Object.keys(products).length ? 'all' : 'some';
  };
  function updateStockCopy() { return;
    const state = stockState();
    const messages = {
      none: [
        'Hunaja on tällä hetkellä loppu. Kysy seuraavasta erästä yhteydenottolomakkeella. Ajankohta vahvistetaan erikseen.',
        'All honey is currently sold out. Use the contact form to enquire about the next batch. Timing will be confirmed separately.'
      ],
      some: [
        'Osa hunajatuotteista on saatavilla. Lisää saatavilla olevat tuotteet tilauspyyntöön. Loppuneista tuotteista voit kysyä seuraavaa erää.',
        'Some honey products are available. Add available products to your request. For sold-out products, enquire about the next batch.'
      ],
      all: [
        'Kaikki hunajatuotteemme ovat saatavilla. Valitse tuotteet ja lähetä sitoumukseton tilauspyyntö.',
        'All honey products are available. Choose your products and send a non-binding order request.'
      ]
    };
    const tails = {
      notice: [' Tilauspyyntö ei ole varaus. Maksamisesta sovitaan erikseen.', ' A request is not a reservation. Payment is agreed separately.'],
      intro: ['', ''],
      terms: [' Vahvistamme saatavuuden ja toimitusajan ennen kauppaa. Tilauspyyntö ei ole varaus.', ' We confirm availability and delivery before purchase. A request is not a reservation.'],
      contact: [' Nouto Turussa on maksuton ja sovitaan erikseen.', ' Collection in Turku is free and by appointment.']
    };
    document.querySelectorAll('[data-stock-copy]').forEach(node => {
      const tail = tails[node.dataset.stockCopy] || ['', ''];
      node.dataset.fi = messages[state][0] + tail[0];
      node.dataset.en = messages[state][1] + tail[1];
      node.textContent = text(node.dataset.fi, node.dataset.en);
    });
  }

  const key = 'apinordic-cart';
  const language = () => document.documentElement.lang === 'en' ? 'en' : 'fi';
  const text = (fi, en) => language() === 'fi' ? fi : en;
  const money = amount => new Intl.NumberFormat(language() === 'fi' ? 'fi-FI' : 'en-GB', { style: 'currency', currency: 'EUR' }).format(amount);
  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '{}');
      const result = {};
      for (const id of Object.keys(products)) {
        const count = Number(saved?.[id]);
        if (products[id].inStock !== false && Number.isFinite(count) && count >= 1) result[id] = Math.min(50, Math.floor(count));
      }
      return result;
    } catch { return {}; }
  }
  let cart = {};
  function set(id, quantity) {
    if (!Object.hasOwn(products, id)) return;
    const count = Number(quantity);
    if (!Number.isFinite(count)) return;
    if (count < 1 || products[id].inStock === false) delete cart[id];
    else cart[id] = Math.min(50, Math.floor(count));
    try { localStorage.setItem(key, JSON.stringify(cart)); } catch {}
    window.dispatchEvent(new Event('apinordic-cart'));
  }
  const total = () => Object.entries(cart).reduce((sum, [id, qty]) => sum + products[id].price * qty, 0);
  function open() {
    window.location.href = 'ostoskori.html';
  }
  function updateCartCount() {
    const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => { el.textContent = count; el.hidden = count === 0; });
  }
  window.ApinordicCart = { stockState, products, language, text, money, total, set, open, items: () => ({ ...cart }) };
  window.addEventListener('apinordic-cart', updateCartCount);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      cart = {};
      window.dispatchEvent(new Event('apinordic-cart'));
    }
  });
  new MutationObserver(updateCartCount).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  updateCartCount();
  updateStockCopy();
  window.addEventListener('apinordic-cart', updateStockCopy);
  new MutationObserver(updateStockCopy).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

 document.querySelectorAll('.cart-link').forEach(el => el.remove());
