// Augalų duomenys iš JSON
let plantsData = [];

// Įkelti augalus iš JSON
async function loadPlants() {
  try {
    const response = await fetch('data/plants.json');
    const data = await response.json();
    plantsData = data.plants;
    console.log('Augalai sukrauti:', plantsData.length);
  } catch (error) {
    console.error('Klaida įkeliant augalus:', error);
  }
}

// Gauti augalą pagal ID
function getPlantById(id) {
  return plantsData.find(p => p.id === id);
}

// Gauti visas kategorijas
function getCategories() {
  const categories = {};

  plantsData.forEach(plant => {
    if (!categories[plant.category]) {
      categories[plant.category] = plant.categoryLabel || plant.category || '';
    }
  });

  return Object.keys(categories).map(key => ({
    id: key,
    label: categories[key]
  }));
}


// Rodyti augalus pagal kriterijus
function displayPlants(plants, container = 'plantsGrid') {
  const grid = document.getElementById(container);

  if (!grid) return;

  if (plants.length === 0) {
    grid.innerHTML = '';

    const noResults = document.getElementById('noResults');
    if (noResults) noResults.style.display = 'block';

    return;
  }

  const noResults = document.getElementById('noResults');
  if (noResults) noResults.style.display = 'none';


  grid.innerHTML = plants.map(plant => `
    <article class="plant-card" data-id="${plant.id}">

      <div class="plant-image">
        <img 
          src="images/plants/${plant.image || ''}?v=12345"
          alt="${plant.name || ''}" 
          loading="lazy"
        >
      </div>


      <div class="plant-content">

        <div class="plant-category">
          ${plant.categoryLabel || plant.category || ''}
        </div>


        <h3 class="plant-name">
          ${plant.name || ''}
        </h3>


        ${plant.latinName 
          ? `<div class="plant-latin">${plant.latinName}</div>` 
          : ''
        }


        ${plant.description 
          ? `<p class="plant-description">${plant.description}</p>` 
          : ''
        }


        <div class="plant-footer">

          ${
            plant.price 
              ? `<span class="plant-price">${plant.price}</span>` 
              : ''
          }


          <button 
            class="add-btn ${isInCart(plant.id) ? 'in-cart' : ''}" 
            onclick="addToCart('${plant.id}')"
          >
            ${
              isInCart(plant.id)
                ? `Krepšelyje · ${cart[plant.id]}`
                : 'Į krepšelį'
            }
          </button>

        </div>

      </div>

    </article>
  `).join('');
}



// Sukurti kategorijų mygtukai
function displayCategories() {
  const container = document.getElementById('categoryList');

  if (!container) return;


  const categories = getCategories();


  container.innerHTML = `
    <button 
      class="category-btn active" 
      onclick="filterByCategory('all')"
    >
      Visi
    </button>


    ${categories.map(cat => `
      <button 
        class="category-btn" 
        onclick="filterByCategory('${cat.id}')"
      >
        ${cat.label}
      </button>
    `).join('')}

  `;
}



// Filtruoti pagal kategoriją
function filterByCategory(categoryId) {

  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.remove('active');
  });


  if (event && event.target) {
    event.target.classList.add('active');
  }


  const filtered = categoryId === 'all'
    ? plantsData
    : plantsData.filter(p => p.category === categoryId);


  displayPlants(filtered);
}



// Inicijuoti puslapį
async function initPage() {

  await loadPlants();

  displayCategories();

  displayPlants(plantsData);

  updateCartUI();

  updateFavsUI();

}



// Paleidžiam kai puslapis įkraunasi
document.addEventListener('DOMContentLoaded', initPage);