export function addGalleryItem(container, { imageDataUrl, label, onSelect }) {
  const item = document.createElement('div');
  item.className = 'thumb';
  item.innerHTML = `<img alt="${label}" src="${imageDataUrl}"/><div>${label}</div>`;
  item.addEventListener('click', onSelect);
  container.prepend(item);
}
