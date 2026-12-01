const modal = document.querySelector('#publishModal');
const openModal = document.querySelector('#openModal');
const floatingAdd = document.querySelector('#floatingAdd');
const closeModal = document.querySelector('#closeModal');
const photoInput = document.querySelector('#photoInput');
const preview = document.querySelector('#preview');
const uploadEmpty = document.querySelector('#uploadEmpty');
const publishForm = document.querySelector('#publishForm');
const gallery = document.querySelector('#gallery');

function showModal() {
  modal.showModal();
}

openModal.addEventListener('click', showModal);
floatingAdd.addEventListener('click', showModal);
closeModal.addEventListener('click', () => modal.close());

modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener('load', () => {
    preview.src = reader.result;
    preview.style.display = 'block';
    uploadEmpty.style.display = 'none';
  });
  reader.readAsDataURL(file);
});

publishForm.addEventListener('submit', (event) => {
  event.preventEvent?.();
});

publishForm.querySelector('.submit-button').addEventListener('click', (event) => {
  event.preventDefault();
  if (!publishForm.checkValidity()) {
    publishForm.reportValidity();
    return;
  }

  const title = document.querySelector('#titleInput').value.trim();
  const name = document.querySelector('#nameInput').value.trim();
  const photo = preview.src;

  if (!photo || preview.style.display === 'none') {
    photoInput.reportValidity();
    return;
  }

  const card = document.createElement('article');
  card.className = 'beer-card';
  card.innerHTML = `
    <div class="card-image"><img src="${photo}" alt="${title.replace(/[<>]/g, '')}"></div>
    <div class="card-info">
      <div><h3>${title.replace(/[<>]/g, '')}</h3><p>@${name.replace(/[<>]/g, '')} • à l'instant</p></div>
      <button class="like-button" type="button" aria-label="J'aime cette bière"><span>♡</span> <b>0</b></button>
    </div>`;

  gallery.prepend(card);
  publishForm.reset();
  preview.removeAttribute('src');
  preview.style.display = 'none';
  uploadEmpty.style.display = 'flex';
  modal.close();
  document.querySelector('#feed').scrollIntoView({ behavior: 'smooth' });
});

function setupLikes(root = document) {
  root.querySelectorAll('.like-button').forEach((button) => {
    if (button.dataset.ready) return;
    button.dataset.ready = 'true';
    button.addEventListener('click', () => {
      const count = button.querySelector('b');
      const liked = button.classList.toggle('liked');
      button.querySelector('span').textContent = liked ? '♥' : '♡';
      count.textContent = Number(count.textContent) + (liked ? 1 : -1);
    });
  });
}

setupLikes();

const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => {
    if (node.nodeType === 1) setupLikes(node);
  }));
});
observer.observe(gallery, { childList: true });

document.querySelector('#shuffleButton').addEventListener('click', () => {
  const cards = [...gallery.children];
  cards.sort(() => Math.random() - 0.5).forEach((card) => gallery.appendChild(card));
});
