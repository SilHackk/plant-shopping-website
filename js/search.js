const searchInput = document.getElementById('searchInput');

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    if (query === '') {
      displayPlants(plantsData);
      return;
    }

    const filtered = plantsData.filter(plant => {
      const searchText = `${plant.name} ${plant.latinName} ${plant.description} ${plant.categoryLabel}`.toLowerCase();
      return searchText.includes(query);
    });

    displayPlants(filtered);
  });
}