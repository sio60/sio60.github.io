(() => {
  const links = [...document.querySelectorAll('a[href]')].filter(a => /\.(png|jpe?g|webp)(?:[?#]|$)/i.test(a.getAttribute('href')) && a.querySelector('img'));
  if (!links.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'photo-viewer';
  dialog.setAttribute('aria-label', '사진 확대 보기');
  const close = document.createElement('button');
  close.type = 'button'; close.className = 'photo-close'; close.textContent = '×';
  close.setAttribute('aria-label', '확대 사진 닫기');
  const image = document.createElement('img');
  dialog.append(close, image); document.body.append(dialog);
  let trigger;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('photo-open'); image.removeAttribute('src'); trigger?.focus();
  });
  links.forEach(link => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); trigger = link;
    image.src = link.href; image.alt = link.querySelector('img').alt;
    document.body.classList.add('photo-open'); dialog.showModal(); close.focus();
  }));
})();
