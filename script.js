const paletteElement = document.getElementById('palette');
const generateButton = document.getElementById('generateButton');

const createColor = () => {
  const randomValue = Math.floor(Math.random() * 0xffffff);
  return `#${randomValue.toString(16).padStart(6, '0').toUpperCase()}`;
};

const createCard = (hex) => {
  const card = document.createElement('article');
  card.className = 'color-card';

  const swatch = document.createElement('div');
  swatch.className = 'swatch';
  swatch.style.backgroundColor = hex;

  const meta = document.createElement('div');
  meta.className = 'color-card__meta';

  const codeLabel = document.createElement('p');
  codeLabel.className = 'color-code';
  codeLabel.textContent = hex;

  const copyButton = document.createElement('button');
  copyButton.className = 'copy-button';
  copyButton.type = 'button';
  copyButton.textContent = 'Copy';
  copyButton.addEventListener('click', async () => {
    await navigator.clipboard.writeText(hex);
    showToast(`Copied ${hex}`);
  });

  meta.append(codeLabel, copyButton);
  card.append(swatch, meta);
  return card;
};

const showToast = (message) => {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('toast--visible');
  window.clearTimeout(toast.hideTimer);
  toast.hideTimer = window.setTimeout(() => {
    toast.classList.remove('toast--visible');
  }, 1800);
};

const renderPalette = () => {
  paletteElement.innerHTML = '';
  const count = 6;
  for (let i = 0; i < count; i += 1) {
    const hex = createColor();
    paletteElement.appendChild(createCard(hex));
  }
};

generateButton.addEventListener('click', renderPalette);
window.addEventListener('DOMContentLoaded', renderPalette);
