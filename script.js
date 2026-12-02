const typewriter = document.getElementById('typewriter');
const openLetterBtn = document.getElementById('openLetterBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');
const letterModal = document.getElementById('letterModal');
const musicLikeBtn = document.getElementById('musicLikeBtn');
const petals = document.getElementById('petals');

const monthsCounter = document.getElementById('monthsCounter');
const smilesCounter = document.getElementById('smilesCounter');

const heroText = 'Eres la maestra de los corazones y la mujer que ilumina cada uno de mis días.';

function runTypewriter(text, speed = 34) {
  let i = 0;
  const timer = setInterval(() => {
    typewriter.textContent += text[i] ?? '';
    i += 1;

    if (i >= text.length) {
      clearInterval(timer);
    }
  }, speed);
}

function animateCounter(element, start, end, duration) {
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(start + (end - start) * progress);
    element.textContent = String(value);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

function openModal() {
  letterModal.classList.add('open');
  letterModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  letterModal.classList.remove('open');
  letterModal.setAttribute('aria-hidden', 'true');
}

function createPetal() {
  const petal = document.createElement('span');
  petal.textContent = '❀';
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.fontSize = `${10 + Math.random() * 18}px`;
  petal.style.animationDuration = `${6 + Math.random() * 7}s`;
  petals.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 13000);
}

runTypewriter(heroText);
animateCounter(monthsCounter, 0, 6, 1700);
animateCounter(smilesCounter, 0, 120, 2200);

openLetterBtn.addEventListener('click', openModal);
closeLetterBtn.addEventListener('click', closeModal);

letterModal.addEventListener('click', (event) => {
  if (event.target === letterModal) closeModal();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

musicLikeBtn.addEventListener('click', () => {
  musicLikeBtn.textContent = '💓 Mi corazón es tuyo, Jaky';
  musicLikeBtn.disabled = true;
});

setInterval(createPetal, 360);
