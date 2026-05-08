// Centralized App State - SINGLE SOURCE OF TRUTH
const state = {
  products: [
    {
      id: 1,
      title: "Classic Cheeseburger",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
      category: "Burger",
      rating: 4.8,
      description: "Juicy beef patty with melted cheddar cheese, fresh lettuce, tomato, and our signature sauce.",
      wishlist: false,
      done: false
    },
    {
      id: 2,
      title: "Margherita Pizza",
      price: 14.50,
      image:"/images/pngtree-top-view-of-a-margherita-pizza-png-image_14226822.png",
      category: "Pizza",
      rating: 4.6,
      description: "Fresh mozzarella, ripe tomatoes, basil leaves, and extra virgin olive oil on thin crust.",
      wishlist: false,
      done: false
    },
    {
      id: 3,
      title: "Chicken Shawarma",
      price: 9.99,
      image: "/images/Chickenshawarma.jpg",
      category: "Wrap",
      rating: 4.9,
      description: "Marinated chicken, garlic sauce, pickles, and fresh veggies wrapped in warm pita bread.",
      wishlist: false,
      done: false
    },
    {
      id: 4,
      title: "Pad Thai",
      price: 13.25,
      image: "/images/pngtree-pad-thai-thai-food-png-image_13027346.png",
      category: "Noodles",
      rating: 4.7,
      description: "Stir-fried rice noodles with shrimp, tofu, peanuts, and tamarind sauce.",
      wishlist: false,
      done: false
    },
    {
      id: 5,
      title: "Grilled Salmon",
      price: 18.99,
      image: "/images/pngtree-perfectly-grilled-salmon-with-garlic-butter-png-image_19322424.png",
      category: "Seafood",
      rating: 4.9,
      description: "Fresh Atlantic salmon grilled with lemon herb butter and served with roasted vegetables.",
      wishlist: false,
      done: false
    },
    {
      id: 6,
      title: "Veggie Sushi Roll",
      price: 11.50,
      image: "/images/susshi roll.png",
      category: "Sushi",
      rating: 4.5,
      description: "Avocado, cucumber, carrot, and cream cheese rolled in premium nori seaweed.",
      wishlist: false,
      done: false
    },
    {
      id: 7,
      title: "BBQ Ribs",
      price: 22.99,
      image: "/images/Braaied-Pork-Shoulder-Steaks-1.jpeg",
      category: "Ribs",
      rating: 4.8,
      description: "Slow-cooked pork ribs glazed with our signature smoky BBQ sauce.",
      wishlist: false,
      done: false
    },
    {
      id: 8,
      title: "Chocolate Lava Cake",
      price: 7.99,
      image: "/images/lava .png",
      category: "Dessert",
      rating: 4.9,
      description: "Warm chocolate cake with molten center served with vanilla ice cream.",
      wishlist: false,
      done: false
    }
  ],
  cart: [],
  wishlist: [],
  sliderIndex: 0,
  isCartOpen: false,
  isImageModalOpen: false,
  currentModalImage: '',
  isMobileMenuOpen: false
};

// DOM Elements
const DOM = {
  loader: document.getElementById('loader'),
  navbar: document.getElementById('navbar'),
  productsGrid: document.getElementById('productsGrid'),
  cartSidebar: document.getElementById('cartSidebar'),
  cartOverlay: document.getElementById('cartOverlay'),
  cartCount: document.getElementById('cartCount'),
  cartItems: document.getElementById('cartItems'),
  cartEmpty: document.getElementById('cartEmpty'),
  cartFooter: document.getElementById('cartFooter'),
  totalPrice: document.querySelector('.total-price'),
  imageModal: document.getElementById('imageModal'),
  modalImage: document.getElementById('modalImage'),
  sliderContainer: document.getElementById('sliderContainer'),
  sliderTrack: document.getElementById('sliderTrack'),
  sliderDots: document.getElementById('sliderDots'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  hamburger: document.getElementById('hamburger'),
  mobileMenuOverlay: document.getElementById('mobileMenuOverlay'),
  heroVideo: document.getElementById('heroVideo')
};

// Initialize App
function init() {
  // Hide loader after 2 seconds
  setTimeout(() => {
    DOM.loader.classList.add('hidden');
  }, 2000);

  // Event Listeners
  setupEventListeners();

  // Initial Render
  render();

  // Start slider
  setInterval(() => nextSlide(), 5000);
}

// Setup Event Listeners
function setupEventListeners() {
  // Cart
  document.getElementById('cartBtn').addEventListener('click', toggleCart);
  document.getElementById('closeCart').addEventListener('click', toggleCart);
  DOM.cartOverlay.addEventListener('click', toggleCart);

  // Image Modal
  DOM.imageModal.addEventListener('click', (e) => {
    if (e.target === DOM.imageModal) closeImageModal();
  });
  document.getElementById('closeModal').addEventListener('click', closeImageModal);

  // Slider
  DOM.prevBtn.addEventListener('click', prevSlide);
  DOM.nextBtn.addEventListener('click', nextSlide);

  // Mobile Menu
  DOM.hamburger.addEventListener('click', toggleMobileMenu);
  DOM.mobileMenuOverlay.addEventListener('click', toggleMobileMenu);

  // Hero buttons
  document.getElementById('orderNowBtn').addEventListener('click', () => toggleCart());
  document.getElementById('exploreMenuBtn').addEventListener('click', () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });

  // Navbar scroll effects
  window.addEventListener('scroll', handleScroll);
}

// Core Rendering Functions
function render() {
  renderProducts();
  renderCart();
  renderSlider();
  updateCartCount();
}

function renderProducts() {
  DOM.productsGrid.innerHTML = '';
  
  state.products.forEach(product => {
    const productCard = createProductCard(product);
    DOM.productsGrid.appendChild(productCard);
  });
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.id = product.id;

  card.innerHTML = `
    <img class="product-image" src="${product.image}" alt="${product.title}" onclick="openImageModal('${product.image}')">
    <div class="product-content">
      <h3 class="product-title ${product.done ? 'done' : ''}">${product.title}</h3>
      <div class="product-rating">
        <div class="stars">${renderStars(product.rating)}</div>
        <span>(${product.rating})</span>
      </div>
      <p class="product-desc">${product.description}</p>
      <div class="product-price">$${product.price.toFixed(2)}</div>
      <div class="product-actions">
        <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        <button class="btn-wishlist ${product.wishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button class="btn-done ${product.done ? 'active' : ''}" onclick="toggleDone(${product.id})">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  return card;
}

function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += `<svg class="star" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9l-5 4.74L18.18 21.25 12 17.77l-6.18 3.48L7 14.74 2 9l6.91-.76L12 2z"/>
    </svg>`;
  }
  return stars;
}

function renderCart() {
  if (state.cart.length === 0) {
    DOM.cartEmpty.style.display = 'block';
    DOM.cartItems.innerHTML = '';
    DOM.cartFooter.style.display = 'none';
    return;
  }

  DOM.cartEmpty.style.display = 'none';
  DOM.cartFooter.style.display = 'block';

  DOM.cartItems.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-image" src="${item.image}" alt="${item.title}">
      <div class="cart-item-content">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="quantity-controls">
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');

  DOM.totalPrice.textContent = `$${calculateTotal().toFixed(2)}`;
}

function renderSlider() {
  // Featured products slider
  const featured = state.products.slice(0, 5);
  DOM.sliderTrack.innerHTML = featured.map(product => `
    <div class="slider-slide">
      <img src="${product.image}" alt="${product.title}" style="width: 100%; height: 400px; object-fit: cover; border-radius: var(--border-radius);">
    </div>
  `).join('');

  // Dots
  DOM.sliderDots.innerHTML = featured.map((_, index) => 
    `<span class="dot ${index === state.sliderIndex ? 'active' : ''}" onclick="goToSlide(${index})"></span>`
  ).join('');

  // Update slider position
  updateSlider();
}

function updateSlider() {
  const slides = DOM.sliderTrack.children;
  if (slides.length > 0) {
    DOM.sliderTrack.style.transform = `translateX(-${state.sliderIndex * 100}%)`;
  }
}

// State Management Functions
function addToCart(productId) {
  const product = state.products.find(p => p.id === productId);
  const existingItem = state.cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  render();
}

function updateQuantity(productId, change) {
  const item = state.cart.find(item => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      render();
    }
  }
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  render();
}

function toggleWishlist(productId) {
  const product = state.products.find(p => p.id === productId);
  product.wishlist = !product.wishlist;
  render();
}

function toggleDone(productId) {
  const product = state.products.find(p => p.id === productId);
  product.done = !product.done;
  render();
}

function clearCart() {
  state.cart = [];
  render();
}

function calculateTotal() {
  return state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartCount() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  DOM.cartCount.textContent = count;
  DOM.cartCount.style.display = count > 0 ? 'flex' : 'none';
}

// UI Control Functions
function toggleCart() {
  state.isCartOpen = !state.isCartOpen;
  DOM.cartSidebar.classList.toggle('open', state.isCartOpen);
  DOM.cartOverlay.classList.toggle('active', state.isCartOpen);
  render();
}

function openImageModal(imageSrc) {
  state.currentModalImage = imageSrc;
  state.isImageModalOpen = true;
  DOM.modalImage.src = imageSrc;
  DOM.imageModal.classList.add('active');
}

function closeImageModal() {
  state.isImageModalOpen = false;
  DOM.imageModal.classList.remove('active');
}

function nextSlide() {
  state.sliderIndex = (state.sliderIndex + 1) % 5;
  updateSlider();
  renderSlider();
}

function prevSlide() {
  state.sliderIndex = (state.sliderIndex - 1 + 5) % 5;
  updateSlider();
  renderSlider();
}

function goToSlide(index) {
  state.sliderIndex = index;
  updateSlider();
  renderSlider();
}

function toggleMobileMenu() {
  state.isMobileMenuOpen = !state.isMobileMenuOpen;
  DOM.mobileMenuOverlay.classList.toggle('active', state.isMobileMenuOpen);
  DOM.hamburger.classList.toggle('active', state.isMobileMenuOpen);
}

function handleScroll() {
  if (window.scrollY > 100) {
    DOM.navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    DOM.navbar.style.boxShadow = 'var(--shadow)';
  } else {
    DOM.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    DOM.navbar.style.boxShadow = 'var(--shadow-light)';
  }
}

// Global functions for onclick handlers
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.toggleWishlist = toggleWishlist;
window.toggleDone = toggleDone;
window.clearCart = clearCart;
window.openImageModal = openImageModal;
window.toggleCart = toggleCart;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.goToSlide = goToSlide;
window.toggleMobileMenu = toggleMobileMenu;

// Start the app
init();