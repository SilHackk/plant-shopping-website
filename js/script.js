// Krepšelis ir mėgstami
let cart = JSON.parse(localStorage.getItem('cart')) || {};
let favorites = JSON.parse(localStorage.getItem('favorites')) || {};

// Išsaugoti krepšelį
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
}

// Išsaugoti mėgstamus
function saveFavorites() {
  localStorage.setItem('favorites', JSON.stringify(favorites));
  updateFavsUI();
}

// Pridėti į krepšelį
function addToCart(plantId) {
  cart[plantId] = (cart[plantId] || 0) + 1;
  saveCart();
}

// Keisti kiekį
function changeQty(plantId, delta) {
  if (!cart[plantId]) return;
  cart[plantId] += delta;
  if (cart[plantId] <= 0) delete cart[plantId];
  saveCart();
}

// Pašalinti iš krepšelio
function removeFromCart(plantId) {
  delete cart[plantId];
  saveCart();
}

// Patikrinti ar yra krepšelyje
function isInCart(plantId) {
  return !!cart[plantId];
}

// Jungti/unjungti mėgstamą
function toggleFavorite(plantId) {
  if (favorites[plantId]) {
    delete favorites[plantId];
  } else {
    favorites[plantId] = true;
  }
  saveFavorites();
}

// Patikrinti ar yra mėgstamasis
function isFavorite(plantId) {
  return !!favorites[plantId];
}

// Atnaujinti krepšelio UI
function updateCartUI() {
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  document.getElementById('cartCount').textContent = totalCount;

  const cartItems = document.getElementById('cartItems');
  if (!cartItems) return;

  const items = Object.keys(cart).map(id => {
    const plant = getPlantById(id);
    if (!plant) return null;
    return {
      id,
      name: plant.name,
      price: plant.price || 'Kaina suderinamos',
      qty: cart[id]
    };
  }).filter(Boolean);

  if (items.length === 0) {
    cartItems.innerHTML = '<p style="text-align:center;color:#8a8d7a;padding:50px 10px;">Krepšelis tuščias.</p>';
    return;
  }

  cartItems.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price}</div>
      </div>
      <div class="cart-qty">
        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <span class="qty-display">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeFromCart('${item.id}')">✕</button>
    </div>
  `).join('');

  // Atnaujinti užsakymo linkį
  const orderLink = document.getElementById('orderLink');
  if (orderLink) {
    const lines = items.map(r => `- ${r.name} (${r.price}) x${r.qty}`).join('\n');
    const body = `Sveiki,\n\nnorėčiau užsakyti šiuos augalus:\n\n${lines}\n\nVardas:\nTelefonas:\nPageidaujamas atsiėmimo laikas:`;
    orderLink.href = `mailto:daivab18@gmail.com?subject=${encodeURIComponent('Augalų užsakymas')}&body=${encodeURIComponent(body)}`;
  }
}

// Atnaujinti mėgstamų UI
function updateFavsUI() {
  const favCount = Object.keys(favorites).length;
  const favCountEl = document.getElementById('favCount');
  if (favCountEl) favCountEl.textContent = favCount;
}

// Krepšelio modalas
const cartModal = document.getElementById('cartModal');
const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const modalOverlay = document.getElementById('modalOverlay');

if (cartBtn) {
  cartBtn.addEventListener('click', () => {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
}

function closeCart() {
  cartModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

if (closeCartBtn) {
  closeCartBtn.addEventListener('click', closeCart);
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', closeCart);
}

// Pradinis UI atnaujinimas
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    updateFavsUI();
  });
} else {
  updateCartUI();
  updateFavsUI();
}