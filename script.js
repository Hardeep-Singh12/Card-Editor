// ===== Elements =====
const features = document.getElementById('featuresDiv');
const textInput = document.getElementById('newText');
const fontSelect = document.getElementById('fontSelect');
const colorInput = document.getElementById('colorPicker');
const weightSelect = document.getElementById('fontWeightSelect');
const sizeSelect = document.getElementById('fontSizeSelect');
const alignSelect = document.getElementById('alignSelect');
const addTextBtn = document.getElementById('addTextBtn');

const cardWrapper = document.getElementById('cardWrapper');
const cards = Array.from(document.querySelectorAll('.card'));

let currentCard = 0;
let selectedText = null;
let dragOffset = { x: 0, y: 0 };
let draggingText = null;

function showCard(index = currentCard) {
  cards.forEach((card, i) => card.style.display = i === index ? 'block' : 'none');
  features.style.display = 'none';
  addTextBtn.style.display = 'flex';
  selectedText = null;
}

function nextCard() {
  currentCard = (currentCard + 1) % cards.length;
  showCard();
}

function prevCard() {
  currentCard = (currentCard - 1 + cards.length) % cards.length;
  showCard();
}

function addNewText() {
  const card = cards[currentCard];
  const p = document.createElement('p');
  p.className = 'editableText';
  p.textContent = 'New text here';
  p.style.cssText = `
    font-family: Arial, sans-serif;
    font-size: 16px;
    color: #3b2c2c;
    font-weight: 400;
    position: absolute;
    left: 10px;
    top: 10px;
    cursor: move;
  `;
  console.log(p);

  card.appendChild(p);
}

cardWrapper.addEventListener('click', (e) => {
  if (!e.target.classList.contains('editableText')) return;

  selectedText = e.target;
  addTextBtn.style.display = 'none';
  features.style.display = 'block';

  cards[currentCard].querySelectorAll('.editableText').forEach(t => t.style.border = 'none');
  selectedText.style.border = '2px dashed #3b2c2c';

  textInput.value = selectedText.textContent;
  fontSelect.value = selectedText.style.fontFamily || 'Arial, sans-serif';
  colorInput.value = rgbToHex(selectedText.style.color);
  weightSelect.value = selectedText.style.fontWeight || '400';
  sizeSelect.value = selectedText.style.fontSize || '16px';
  alignSelect.value = selectedText.style.textAlign || 'left';
});

document.addEventListener('mousedown', (e) => {
  if (!e.target.classList.contains('editableText')) return;

  draggingText = e.target;
  const rect = draggingText.getBoundingClientRect();
  dragOffset.x = e.clientX - rect.left;
  console.log(dragOffset.x);

  dragOffset.y = e.clientY - rect.top;
  console.log(dragOffset.y);

});

document.addEventListener('mousemove', (e) => {
  if (!draggingText) return;

  console.log(draggingText);

  const card = cards[currentCard];
  const left = clamp(e.clientX - card.offsetLeft - dragOffset.x, 0, card.clientWidth - draggingText.offsetWidth);
  const top = clamp(e.clientY - card.offsetTop - dragOffset.y, 0, card.clientHeight - draggingText.offsetHeight);

  draggingText.style.left = left + 'px';
  draggingText.style.top = top + 'px';
});

document.addEventListener('mouseup', () => {
  draggingText = null;
});

function updateText() {
  if (!selectedText) return;
  Object.assign(selectedText.style, {
    fontFamily: fontSelect.value,
    color: colorInput.value,
    fontWeight: weightSelect.value,
    fontSize: sizeSelect.value,
    textAlign: alignSelect.value
  });
  selectedText.textContent = textInput.value;
}

function rgbToHex(rgb) {
  if (!rgb) return '#3b2c2c';
  const nums = rgb.match(/\d+/g);
  return nums ? '#' + nums.map(n => (+n).toString(16).padStart(2, '0')).join('') : '#3b2c2c';
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

document.addEventListener('click', (e) => {
  if (selectedText && !features.contains(e.target) && !selectedText.contains(e.target)) {
    selectedText.style.border = 'none';
    selectedText = null;
    features.style.display = 'none';
    addTextBtn.style.display = 'flex';
  }
});

textInput.addEventListener('input', updateText);
fontSelect.addEventListener('change', updateText);
colorInput.addEventListener('input', updateText);
weightSelect.addEventListener('change', updateText);
sizeSelect.addEventListener('change', updateText);
alignSelect.addEventListener('change', updateText);

showCard();

window.nextCard = nextCard;
window.prevCard = prevCard;
window.addNewText = addNewText;
