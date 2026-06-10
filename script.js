function checkLogin() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const error = document.getElementById('error');

  if (username === 'Yuliana' && password === 'Skay') {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    error.textContent = '';

    // Инициализируем музыку
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) {
      bgMusic.volume = 0.2;
      bgMusic.loop = true;
      bgMusic.play().catch(e => console.log("Autoplay delayed"));
    }
  } else {
    error.textContent = 'Неверный логин или пароль 😢';
  }
}
let bgMusic = null;
let shouldRestoreMusic = false;
document.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    checkLogin();
  }
});
// === НОВАЯ ГАЛЕРЕЯ С ЛИСТАНИЕМ ===
let currentPhotoIndex = 0;
const totalPhotos = 9; // ← ЗАМЕНИ НА СВОЁ КОЛИЧЕСТВО ФОТО!
const slideContainer = document.getElementById('carousel-slide');
const counterEl = document.getElementById('counter');

function loadPhoto(index) {
  const img = document.createElement('img');
  img.src = `media/photos/${index + 1}.jpg`;
  img.alt = `Фото ${index + 1}`;
  img.style.opacity = '0';
  img.style.transform = 'scale(0.9)';
  slideContainer.innerHTML = '';
  slideContainer.appendChild(img);

  setTimeout(() => {
    img.style.opacity = '1';
    img.style.transform = 'scale(1)';
  }, 50);
}

function updateCounter() {
  counterEl.textContent = `${currentPhotoIndex + 1} / ${totalPhotos}`;
}

function nextPhoto() {
  const currentImg = slideContainer.querySelector('img');
  if (currentImg) {
    currentImg.classList.add('slide-exit');
    setTimeout(() => {
      currentPhotoIndex = (currentPhotoIndex + 1) % totalPhotos;
      loadPhoto(currentPhotoIndex);
      updateCounter();
    }, 300);
  } else {
    currentPhotoIndex = (currentPhotoIndex + 1) % totalPhotos;
    loadPhoto(currentPhotoIndex);
    updateCounter();
  }
}

function prevPhoto() {
  const currentImg = slideContainer.querySelector('img');
  if (currentImg) {
    currentImg.classList.add('slide-exit');
    setTimeout(() => {
      currentPhotoIndex = (currentPhotoIndex - 1 + totalPhotos) % totalPhotos;
      loadPhoto(currentPhotoIndex);
      updateCounter();
    }, 300);
  } else {
    currentPhotoIndex = (currentPhotoIndex - 1 + totalPhotos) % totalPhotos;
    loadPhoto(currentPhotoIndex);
    updateCounter();
  }
}

// Загрузка первой фото при старте
window.addEventListener('load', function() {
  loadPhoto(currentPhotoIndex);
  updateCounter();
});

// Управление стрелками на клавиатуре
document.addEventListener('keydown', function(e) {
  if (document.getElementById('login-screen').classList.contains('hidden')) {
    if (e.key === 'ArrowRight') nextPhoto();
    if (e.key === 'ArrowLeft') prevPhoto();
  }
});
// === СВАЙП НА ТЕЛЕФОНЕ ===
let touchStartX = 0;
let touchEndX = 0;

const swipeArea = document.getElementById('swipe-area');

if (swipeArea) {
  swipeArea.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  swipeArea.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
}

function handleSwipe() {
  const minSwipeDistance = 50; // минимум 50px для срабатывания
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) < minSwipeDistance) return; // слишком короткий жест

  if (diff > 0) {
    // Свайп влево → следующее фото
    nextPhoto();
  } else {
    // Свайп вправо → предыдущее фото
    prevPhoto();
  }
}
// === НАДЁЖНОЕ УПРАВЛЕНИЕ МУЗЫКОЙ И ВИДЕО ===
document.addEventListener('DOMContentLoaded', () => {
  const bgMusic = document.getElementById('bg-music');
  const video = document.getElementById('main-video');

  if (!bgMusic || !video) return;

  // Когда видео НАЧИНАЕТ играть — остановить музыку
  video.addEventListener('play', () => {
    if (!bgMusic.paused) {
      bgMusic.pause();
      window.musicWasPlaying = true; // запоминаем, что музыка играла
    }
  });

  // Когда видео СТАВИТСЯ НА ПАУЗУ — возобновить музыку
  video.addEventListener('pause', () => {
    if (window.musicWasPlaying) {
      bgMusic.play().catch(e => console.log("Music autoplay blocked"));
    }
  });

  // Когда видео ЗАКАНЧИВАЕТСЯ — возобновить музыку
  video.addEventListener('ended', () => {
    if (window.musicWasPlaying) {
      bgMusic.play().catch(e => console.log("Music autoplay blocked"));
    }
    window.musicWasPlaying = false;
  });
});