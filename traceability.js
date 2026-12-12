(() => {
  const form = document.getElementById('batch');
  const input = document.getElementById('batch-id');
  const result = document.getElementById('batch-result');
  if (!form || !input || !result) return;
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'fi';
  const t = (fi, en) => lang() === 'en' ? en : fi;
  const normalize = value => String(value).trim().toUpperCase();
  let records = null, state = 'idle', match = null, request = 0;
  function render() {
    result.replaceChildren();
    if (state === 'idle') return;
    if (state === 'planned') { result.textContent = t('Erä L270701: suunniteltu satokausi 07/2027. Vahvistetut erätiedot julkaistaan sadonkorjuun ja pakkaamisen jälkeen.','Batch L270701: planned harvest 07/2027. Verified batch details will be published after harvest and packing.'); return; }
    if (state === 'loading') { result.textContent = t('Haetaan erätietoja…','Loading batch records…'); return; }
    if (state === 'error') { result.textContent = t('Erätietoja ei voitu ladata. Yritä uudelleen tai ota yhteyttä.','Could not load batch records. Try again or contact us.'); return; }
    if (state === 'missing') { result.textContent = records.length === 0 ? t('Erätietoja ei ole vielä julkaistu. Kysy lisätietoja.','No batch records have been published yet. Contact us for details.') : t('Julkaistua erää ei löytynyt. Tarkista eränumero tai ota yhteyttä.','No published batch found. Check the batch number or contact us.'); return; }
    if (match.id === 'TEST001') {
      const notice = document.createElement('p');
      notice.textContent = t('TESTIERÄ – Ei myyntiin. Kaikki tiedot ovat kuvitteellisia.','TEST BATCH – Not for sale. All details are fictional.');
      notice.style.fontWeight = 'bold';
      result.append(notice);
    }
    const dl = document.createElement('dl');
    for (const [key, fi, en] of [['id','Eränumero','Batch number'],['origin','Alkuperäalue','Origin region'],['harvest','Satokausi','Harvest season'],['packed','Pakkauspäivä','Packing date'],['type','Hunajan tyyppi','Honey type'],['bestBefore','Parasta ennen','Best before']]) {
      const raw = match[key];
      const value = typeof raw === 'object' && raw !== null ? raw[lang()] : raw;
      if (typeof value !== 'string' || !value.trim()) continue;
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = t(fi,en); dd.textContent = value; dl.append(dt,dd);
    }
    result.append(dl);
  }
  input.addEventListener('input', () => { request++; state = 'idle'; render(); });
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const id = normalize(input.value);
    if (!id) { input.focus(); return; }
    const current = ++request;
    state = 'loading'; render();
    try {
      if (id === 'TEST001') {
        match = {id:'TEST001',origin:{fi:'Suomi, Turku (esimerkki)',en:'Finland, Turku (example)'},harvest:'07/2027',packed:'2027-07-31',type:{fi:'Hunaja – testierä, 500 g',en:'Honey – test batch, 500 g'},bestBefore:{fi:'07/2029 loppua',en:'End of 07/2029'}};
        state = 'found'; render(); return;
      }
      if (!records) {
        const response = await fetch('batches.json',{cache:'no-cache'});
        if (!response.ok) throw new Error('HTTP '+response.status);
        const data = await response.json();
        if (!Array.isArray(data) || data.some(row => !row || typeof row.id !== 'string' || !row.id.trim())) throw new Error('Invalid batch records');
        if (new Set(data.map(row => normalize(row.id))).size !== data.length) throw new Error('Duplicate batch IDs');
        records = data;
      }
      if (current !== request) return;
      match = records.find(row => normalize(row.id) === id);
      state = match ? 'found' : id === 'L270701' ? 'planned' : 'missing';
    } catch { if (current !== request) return; state = 'error'; }
    render();
  });
  const linkedId = new URLSearchParams(window.location.search).get('era');
  if (linkedId && /^L[A-Z0-9-]{1,39}$|^TEST001$/i.test(linkedId)) {
    input.value = normalize(linkedId);
    form.dispatchEvent(new Event('submit', {cancelable:true}));
  }
})();
