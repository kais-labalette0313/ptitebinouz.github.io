const modal=document.querySelector('#publishModal');
const openModal=document.querySelector('#openModal');
const floatingAdd=document.querySelector('#floatingAdd');
const closeModal=document.querySelector('#closeModal');
const photoInput=document.querySelector('#photoInput');
const preview=document.querySelector('#preview');
const uploadEmpty=document.querySelector('#uploadEmpty');
const publishForm=document.querySelector('#publishForm');
const gallery=document.querySelector('#gallery');
const searchInput=document.querySelector('#searchInput');
const emptyState=document.querySelector('#emptyState');
let activeCategory='all';
let activeKind='all';

function showModal(){modal.showModal();}
openModal?.addEventListener('click',showModal);
floatingAdd.addEventListener('click',showModal);
closeModal.addEventListener('click',()=>modal.close());
modal.addEventListener('click',event=>{if(event.target===modal)modal.close();});
photoInput.addEventListener('change',()=>{const file=photoInput.files[0];if(!file)return;const reader=new FileReader();reader.addEventListener('load',()=>{preview.src=reader.result;preview.style.display='block';uploadEmpty.style.display='none';});reader.readAsDataURL(file);});
publishForm.querySelector('.submit-button').addEventListener('click',event=>{event.preventDefault();if(!publishForm.checkValidity()){publishForm.reportValidity();return;}const title=document.querySelector('#titleInput').value.trim();const name=document.querySelector('#nameInput').value.trim();const photo=preview.src;if(!photo||preview.style.display==='none'){photoInput.reportValidity();return;}const card=document.createElement('article');card.className='pin-card pin-card-medium';card.dataset.category='community';card.dataset.kind='community';card.dataset.name=title+' '+name;card.innerHTML=`<img src="${photo}" alt="${title.replace(/[<>]/g,'')}"><div class="pin-overlay"><button class="save-button" type="button">♡ Sauvegarder</button></div><div class="pin-info"><h3>${title.replace(/[<>]/g,'')}</h3><p>@${name.replace(/[<>]/g,'')} • à l'instant</p></div>`;gallery.prepend(card);publishForm.reset();preview.removeAttribute('src');preview.style.display='none';uploadEmpty.style.display='flex';modal.close();applyFilters();document.querySelector('#feed').scrollIntoView({behavior:'smooth'});});
function setupSaveButtons(root=document){root.querySelectorAll('.save-button').forEach(button=>{if(button.dataset.ready)return;button.dataset.ready='true';button.addEventListener('click',()=>{const saved=button.classList.toggle('saved');button.textContent=saved?'♥ Sauvegardée':'♡ Sauvegarder';});});}
setupSaveButtons();
function applyFilters(){const search=searchInput.value.trim().toLowerCase();let visible=0;gallery.querySelectorAll('.pin-card').forEach(card=>{const categoryMatch=activeCategory==='all'||card.dataset.category===activeCategory;const kindMatch=activeKind==='all'||card.dataset.kind===activeKind;const searchMatch=!search||(card.dataset.name||card.textContent).toLowerCase().includes(search);const show=categoryMatch&&kindMatch&&searchMatch;card.style.display=show?'inline-block':'none';if(show)visible++;});emptyState.style.display=visible?'none':'block';}
document.querySelectorAll('.category-pill').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.category-pill').forEach(item=>item.classList.remove('active'));button.classList.add('active');activeCategory=button.dataset.category;applyFilters();}));
document.querySelectorAll('.nav-button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.nav-button').forEach(item=>item.classList.remove('active'));button.classList.add('active');activeKind=button.dataset.filter==='community'?'community':'all';applyFilters();}));
searchInput.addEventListener('input',applyFilters);
const observer=new MutationObserver(()=>{setupSaveButtons(gallery);applyFilters();});observer.observe(gallery,{childList:true});
