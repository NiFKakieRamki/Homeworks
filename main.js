'use strict';

const openAddForm = document.getElementById('open-add-form');
const addPopup = document.getElementById('add-popup');
const closeAddBtn = document.getElementById('close-add');
const closeViewBtn = document.getElementById('close-view');
const addPhotoForm = document.getElementById('add-photo-form');
const searchInput = document.getElementById('search-title'); 
const yearFilter = document.getElementById('year-filter'); 
const gallery = document.getElementById('gallery'); 

const photoUrl = document.getElementById('photo-url');
const photoTitle = document.getElementById('photo-title');
const photoLocation = document.getElementById('photo-location');
const photoYear = document.getElementById('photo-year');
const photoTags = document.getElementById('photo-tags');
const photoDescription = document.getElementById('photo-description');
const submitBtn = addPhotoForm.querySelector('button[type="submit"]');

const STORAGE_KEY = 'photos';

// Открытие формы для добавления фотокарточки
openAddForm.addEventListener('click', () => {
  addPopup.classList.remove('hidden');
  photoUrl.focus();
  submitBtn.textContent = 'Добавить фото';
  addPhotoForm.dataset.mode = 'add';
});

// Закрытие формы
closeAddBtn.addEventListener('click', closeForm);

addPopup.addEventListener('click', (e) => {
  if (e.target === addPopup) closeForm();
});

// Обработка отправки формы (универсальная)
addPhotoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const mode = addPhotoForm.dataset.mode;

  if (mode === 'add') {
    handleAddFormSubmit();
  } else if (mode === 'edit') {
    handleEditFormSubmit();
  }
});

// Функция для добавления нового фото
function handleAddFormSubmit() {
  const photoData = {
    id: Date.now(),
    url: photoUrl.value.trim(),
    title: photoTitle.value.trim(),
    location: photoLocation.value.trim(),
    year: photoYear.value.trim(),
    tags: photoTags.value.trim().split(',').map(tag => tag.trim()).filter(tag => tag),
    description: photoDescription.value.trim(),
    likes: 0
  };

  if (!photoData.title || !photoData.url) {
    alert('Пожалуйста, заполните поля');
    return;
  }

  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  storedPhotos.push(photoData);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(storedPhotos));

  renderTagsList();
  renderGallery();
  populateYearFilter();
  setupViewHandler();
  setupLikeHandler();
  closeForm();
  resetForm();

}

// функция для редактирования фото
function handleEditFormSubmit() {
  const photoId = parseInt(document.getElementById('photo-id').value, 10);
  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const index = storedPhotos.findIndex(photo => photo.id === photoId);


  if (index === -1) {
    alert('Фото не найдено!');
    return;
  }

  const currentLikes = storedPhotos[index].likes || 0;

  const updatedPhoto = {
    id: photoId,
    url: photoUrl.value.trim(),
    title: photoTitle.value.trim(),
    location: photoLocation.value.trim(),
    year: photoYear.value.trim(),
    tags: photoTags.value.trim().split(',').map(tag => tag.trim()).filter(tag => tag),
    description: photoDescription.value.trim(),
    likes: currentLikes
  };

  if (!updatedPhoto.title || !updatedPhoto.url) {
    alert('Пожалуйста, заполните поля');
    return;
  }

  storedPhotos[index] = updatedPhoto;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(storedPhotos));

  renderTagsList();
  renderGallery();
  populateYearFilter();
  setupViewHandler();
  setupLikeHandler();
  closeForm();
  resetForm();
}


// Рендеринг всей галереи
function renderGallery() {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';

  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  storedPhotos.forEach(photo => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.dataset.id = photo.id;
    card.innerHTML = generatePhotoCardHTML(photo);
    gallery.appendChild(card);
  });
}

// Загрузка всех фото при старте
function loadPhotos() {
  renderGallery();
}

// Обработчик клика по кнопке "Редактировать"
function setupEditHandler() {
  document.getElementById('gallery').addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn')) {
      const photoId = parseInt(e.target.dataset.id, 10);
      const photo = getPhotoById(photoId);
      if (photo) openEditForm(photo);
    }
  });
}

// Обработчик клика по кнопке "Удалить"
function setupDeleteHandler() {
  document.getElementById('gallery').addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
      const photoId = e.target.dataset.id;
      if (confirm('Вы действительно хотите удалить это фото?')) {
        removePhotoFromStorage(photoId);
        renderTagsList();
        renderGallery(); // Перерисовываем после удаления
        populateYearFilter(); 
      }
    }
  });
}

// Удаление фото из localStorage
function removePhotoFromStorage(id) {
  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const filteredPhotos = storedPhotos.filter(photo => photo.id != id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredPhotos));
}

// Поиск фото по ID в localStorage
function getPhotoById(id) {
  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  return storedPhotos.find(photo => photo.id === id);
}

// Открытие формы в режиме редактирования
function openEditForm(photo) {
  let idInput = document.getElementById('photo-id');
  if (!idInput) {
    idInput = document.createElement('input');
    idInput.type = 'hidden';
    idInput.id = 'photo-id';
    addPhotoForm.insertBefore(idInput, addPhotoForm.firstElementChild);
  }

  idInput.value = photo.id;

  addPopup.classList.remove('hidden');
  photoUrl.value = photo.url || '';
  photoTitle.value = photo.title || '';
  photoLocation.value = photo.location || '';
  photoYear.value = photo.year || '';
  photoTags.value = (photo.tags || []).join(', ');
  photoDescription.value = photo.description || '';

  addPopup.classList.remove('hidden');
  submitBtn.textContent = 'Сохранить изменения';
  addPhotoForm.dataset.mode = 'edit';
}

// Сброс формы
function resetForm() {
  photoUrl.value = '';
  photoTitle.value = '';
  photoLocation.value = '';
  photoYear.value = '';
  photoTags.value = '';
  photoDescription.value = '';
}

// Закрытие формы
function closeForm() {
  addPopup.classList.add('hidden');
  resetForm();
  document.getElementById('photo-id')?.remove();
}

// Создание HTML карточки фото
function generatePhotoCardHTML(photo) {
  return `
    <div class="photo-image">
      <img src="${photo.url}" alt="${photo.title}" />
    </div>
    <div class="photo-info">
      <h3 class="photo-title">${photo.title}</h3>
      <p class="photo-location">${photo.location || ''}</p>
      <p class="photo-year">${photo.year || ''}</p>
      <div class="photo-tags">
        ${photo.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ')}
      </div>
      <button class="view-btn" data-id="${photo.id}">Посмотреть</button>
    </div>
    <button class="edit-btn" data-id="${photo.id}">Редактировать</button>
    <button class="delete-btn" data-id="${photo.id}">Удалить</button>

    <!-- Кнопка лайка -->
    <button class="like-btn" data-id="${photo.id}">
      ❤️ <span class="like-count">${photo.likes}</span>
    </button>
  `;
}

// Обработчик клика "Посмотреть"
function setupViewHandler() {
  document.getElementById('gallery').addEventListener('click', (e) => {
    if (e.target.classList.contains('view-btn')) {
      const photoId = parseInt(e.target.dataset.id, 10);
      const photo = getPhotoById(photoId);
      if (photo) openViewPopup(photo);
    }
  });
}

// Закрыть попап
closeViewBtn.addEventListener('click', () => {
  document.getElementById('view-popup').classList.add('hidden');
});

document.getElementById('view-popup').addEventListener('click', (e) => {
  if (e.target === document.getElementById('view-popup')) {
    document.getElementById('view-popup').classList.add('hidden');
  }
});

function setupLikeHandler() {
  document.getElementById('gallery').addEventListener('click', (e) => {
    if (e.target.classList.contains('like-btn') || 
        e.target.closest('.like-btn')) {
      
      const photoId = parseInt(e.target.dataset.id || e.target.closest('.like-btn').dataset.id, 10);
      toggleLike(photoId);
    }
  });
}

// функция открытия попапа
function openViewPopup(photo) {
  const viewPopup = document.getElementById('view-popup');
  const popupImage = document.getElementById('popup-image');
  const popupTitle = document.getElementById('popup-title');
  const popupLocation = document.getElementById('popup-location');
  const popupYear = document.getElementById('popup-year');
  const popupTags = document.getElementById('popup-tags');
  const popupDescription = document.getElementById('popup-description');
  const popupLikeCount = document.getElementById('popup-like-count');

  popupImage.src = photo.url;
  popupImage.alt = photo.title;
  popupTitle.textContent = photo.title;
  popupLocation.textContent = photo.location || '';
  popupYear.textContent = photo.year || '';
  popupLikeCount.textContent = photo.likes || 0;
  
  popupTags.innerHTML = '';
  if (photo.tags && photo.tags.length > 0) {
    photo.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      popupTags.appendChild(span);
    });
  }
  
  const popupLikeBtn = document.getElementById('popup-like');
  popupLikeBtn.onclick = () => toggleLike(photo.id);

  popupDescription.textContent = photo.description || '';
  popupLikeCount.textContent = photo.likes || 0; 

  viewPopup.classList.remove('hidden');
}

function toggleLike(photoId) {
  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const photoIndex = storedPhotos.findIndex(p => p.id === photoId);

  if (photoIndex === -1) return;

  const currentLikes = storedPhotos[photoIndex].likes || 0;
  storedPhotos[photoIndex].likes = currentLikes === 0 ? 1 : 0;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(storedPhotos));

  updateLikeButton(photoId, storedPhotos[photoIndex].likes);
}

function updateLikeButton(photoId, count) {
  const likeBtn = document.querySelector(`.like-btn[data-id="${photoId}"]`);
  if (likeBtn) {
    likeBtn.querySelector('.like-count').textContent = count;
  }

  const popupLikeCount = document.getElementById('popup-like-count');
  if (popupLikeCount && 
      document.getElementById('view-popup').classList.contains('hidden') === false) {
    popupLikeCount.textContent = count;
  }
}


// Функция для рендеринга списка тегов 
function renderTagsList() {
  const tagsList = document.getElementById('tags-list');
  tagsList.innerHTML = ''; 

  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const allTags = new Set(); 
 
  storedPhotos.forEach(photo => {
    if (photo.tags) {
      photo.tags.forEach(tag => allTags.add(tag.toLowerCase())); 
    }
  });

  allTags.forEach(tag => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.dataset.tag = tag; 
    btn.textContent = tag;
    btn.addEventListener('click', filterByTag); 
    li.appendChild(btn);
    tagsList.appendChild(li);
  });
}


// Функция фильтрации галереи по тегу
function filterByTag(e) {
  const selectedTag = e.target.dataset.tag.toLowerCase(); 
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = ''; 

  const allTagButtons = document.querySelectorAll('.tag-btn');
  allTagButtons.forEach(btn => btn.classList.remove('active'));

  e.target.classList.add('active');

  const storedPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const filteredPhotos = storedPhotos.filter(photo => {
    if (!photo.tags) return false;
    return photo.tags.some(tag => tag.toLowerCase() === selectedTag);
  });

  // Рендерим отфильтрованные фото
  filteredPhotos.forEach(photo => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.dataset.id = photo.id;
    card.innerHTML = generatePhotoCardHTML(photo);
    gallery.appendChild(card);
  });
}


// Функция сброса фильтра (возвращение всех фото)
function resetFilter() {
  renderGallery(); 
}

document.getElementById('reset-filter').addEventListener('click', () => {
  const allTagButtons = document.querySelectorAll('.tag-btn');
  allTagButtons.forEach(btn => btn.classList.remove('active'));
  renderGallery(); 
});


// Блок поиска

// Поиск по названию
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  filterByTitle(query); 
});

// Фильтрация по году
yearFilter.addEventListener('change', () => {
  const selectedYear = yearFilter.value;
  filterByYear(selectedYear); 
});

function filterByYear(selectedYear) {
  const photoCards = gallery.querySelectorAll('.photo-card');


  photoCards.forEach(card => {
    const yearElement = card.querySelector('.photo-year');
    const year = yearElement ? yearElement.textContent.trim() : '';

    if (selectedYear === 'all') {
      card.style.display = 'block';
      return;
    }

    if (!year) {
      card.style.display = 'none';
      return;
    }

    card.style.display = (year === selectedYear) ? 'block' : 'none';
  });
}

function populateYearFilter() {
  const photoCards = gallery.querySelectorAll('.photo-card');
  const years = new Set();

  photoCards.forEach(card => {
    const yearElement = card.querySelector('.photo-year');
    if (yearElement && yearElement.textContent) {
      const year = yearElement.textContent.trim();
      if (year) years.add(year);
    }
  });

  yearFilter.innerHTML = '<option value="all">Все годы</option>';


  Array.from(years)
    .sort((a, b) => b - a)
    .forEach(year => {
      const option = document.createElement('option');
      option.value = year;
      option.textContent = year;
      yearFilter.appendChild(option);
    });
}

document.addEventListener('DOMContentLoaded', () => {
  loadPhotos();
  setupEditHandler();
  setupDeleteHandler();
  setupViewHandler();
  setupLikeHandler();
  renderTagsList();
  populateYearFilter();
});