(() => {
  const link = document.querySelector('link[data-async-fonts]');
  if (!link) return;
  const activate = () => { link.media = 'all'; };
  link.addEventListener('load', activate, { once: true });
  if (link.sheet) activate();
})();
