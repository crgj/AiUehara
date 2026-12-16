(() => {
  const options = new URLSearchParams(location.search);
  if (options.has('reference')) return;
  document.querySelector('#field').addEventListener('scene-ready', () => {
    const selected = window.gaussianCatalog.find(p => p.key === options.get('look')) ?? window.gaussianCatalog[0];
    if (!document.body.classList.contains('paused')) document.querySelector('#pause-button').click();
    document.querySelector('#portraits img[src$="/' + selected.id + '.webp"]').closest('button').click();
  }, {once:true});
})();
