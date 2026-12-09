const products = [
  {
    id: 'black-ff-suit',
    name: 'Black FF Suit',
    category: 'sweatsuits',
    price: 100,
    tag: 'SIGNATURE SET',
    desc: 'Jet-black 500gsm cropped full-zip hoodie & wide flared sweatpants with crisp white FF script.',
    layout: 'stacked',
    baseColor: '#171718',
    highlightColor: '#29292B',
    logoColor: '#FFFFFF'
  },
  {
    id: 'pink-ff-suit',
    name: 'Pink FF Suit',
    category: 'sweatsuits',
    price: 100,
    tag: 'WASHED ARCHIVE',
    desc: 'Sun-faded washed rose full-zip hoodie & raw-hem flared sweatpants with cream FF embroidery.',
    layout: 'side-by-side',
    baseColor: '#C86D87',
    highlightColor: '#DF8FA6',
    logoColor: '#FAF6F0'
  },
  {
    id: 'green-ff-suit',
    name: 'Green FF Suit',
    category: 'sweatsuits',
    price: 100,
    tag: 'WASHED ARCHIVE',
    desc: 'Vintage washed pine full-zip hoodie & flared sweatpants with tonal forest FF embroidery.',
    layout: 'side-by-side',
    baseColor: '#4B6B52',
    highlightColor: '#698A70',
    logoColor: '#1E3524'
  },
  {
    id: 'espresso-ff-sweatpants',
    name: 'Espresso FF Flared Sweatpants',
    category: 'sweatpants',
    price: 50,
    tag: 'BOTTOMS',
    desc: 'Heavyweight roast-brown cotton fleece with raw-edge flared leg opening and left-thigh FF crest.',
    layout: 'pants-only',
    baseColor: '#3B281E',
    highlightColor: '#563D30',
    logoColor: '#FAF8F5'
  },
  {
    id: 'alabaster-ff-sweater',
    name: 'Alabaster FF Baggy Zip Sweater',
    category: 'sweater',
    price: 50,
    tag: 'TOPS',
    desc: 'Warm off-white heavyweight fleece zip sweater with espresso brown FF chest embroidery.',
    layout: 'hoodie-only',
    baseColor: '#EFECE6',
    highlightColor: '#FFFFFF',
    logoColor: '#3B281E'
  },
  {
    id: 'mocha-ff-sweater',
    name: 'Mocha Wash FF Zip Hoodie',
    category: 'sweater',
    price: 50,
    tag: 'TOPS',
    desc: 'Pigment-dyed warm mocha fleece hoodie with drop shoulders and tonal cream FF script.',
    layout: 'hoodie-only',
    baseColor: '#7A5C49',
    highlightColor: '#967661',
    logoColor: '#FAF8F5'
  }
];

let activeCategory = 'all';
let cart = [];
const selectedSizes = {};
products.forEach(p => { selectedSizes[p.id] = 'M'; });

/* Renders bespoke flat-lay vector artwork matching the exact FF suit layouts */
function createGarmentSVG(item) {
  const uid = item.id;
  const defs = `
    <defs>
      <radialGradient id="wash-${uid}" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${item.highlightColor}" />
        <stop offset="100%" stop-color="${item.baseColor}" />
      </radialGradient>
    </defs>
  `;

  if (item.layout === 'stacked') {
    // Stacked vertical layout matching the Black FF Suit reference
    return `
      <svg class="garment-svg" viewBox="0 0 260 280" xmlns="http://www.w3.org/2000/svg">
        ${defs}
        <!-- Hoodie (Top) -->
        <g transform="translate(55, 8)">
          <path d="M55,14 C55,2 95,2 95,14 L102,32 L48,32 Z" fill="${item.baseColor}" />
          <path d="M48,30 L102,30 L134,58 L122,102 L106,96 L104,116 L46,116 L44,96 L28,102 L16,58 Z" fill="url(#wash-${uid})" />
          <line x1="75" y1="30" x2="75" y2="116" stroke="#555" stroke-width="1.4" />
          <text x="83" y="64" fill="${item.logoColor}" font-family="'Cormorant Garamond', serif" font-style="italic" font-weight="700" font-size="16">FF</text>
        </g>
        <!-- Flared Sweatpants (Bottom) -->
        <g transform="translate(55, 130)">
          <path d="M50,0 L100,0 L118,136 L86,136 L75,54 L64,136 L32,136 Z" fill="url(#wash-${uid})" />
          <line x1="71" y1="4" x2="70" y2="18" stroke="#666" stroke-width="1.2" />
          <line x1="79" y1="4" x2="80" y2="18" stroke="#666" stroke-width="1.2" />
          <text x="82" y="38" fill="${item.logoColor}" font-family="'Cormorant Garamond', serif" font-style="italic" font-weight="700" font-size="13">FF</text>
        </g>
      </svg>
    `;
  }

  if (item.layout === 'side-by-side') {
    // Side-by-side flat-lay matching the Pink & Green FF Suit references
    return `
      <svg class="garment-svg" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
        ${defs}
        <!-- Left: Washed Full-Zip Hoodie -->
        <g transform="translate(12, 22)">
          <path d="M56,12 C56,0 96,0 96,12 L104,34 L48,34 Z" fill="${item.baseColor}" />
          <path d="M48,32 L104,32 L144,76 L132,144 L112,138 L110,164 L42,164 L40,138 L20,144 L8,76 Z" fill="url(#wash-${uid})" />
          <line x1="76" y1="32" x2="76" y2="164" stroke="rgba(0,0,0,0.28)" stroke-width="1.5" />
          <text x="86" y="76" fill="${item.logoColor}" font-family="'Cormorant Garamond', serif" font-style="italic" font-weight="700" font-size="21">FF</text>
        </g>
        <!-- Right: Raw-Hem Flared Sweatpants -->
        <g transform="translate(185, 16)">
          <path d="M36,4 L104,4 L126,184 L86,184 L70,74 L54,184 L14,184 Z" fill="url(#wash-${uid})" />
          <line x1="65" y1="8" x2="63" y2="24" stroke="rgba(0,0,0,0.3)" stroke-width="1.3" />
          <line x1="75" y1="8" x2="77" y2="24" stroke="rgba(0,0,0,0.3)" stroke-width="1.3" />
          <text x="80" y="54" fill="${item.logoColor}" font-family="'Cormorant Garamond', serif" font-style="italic" font-weight="700" font-size="19">FF</text>
        </g>
      </svg>
    `;
  }

  if (item.layout === 'pants-only') {
    return `
      <svg class="garment-svg" viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg">
        ${defs}
        <g transform="translate(40, 14)">
          <path d="M36,4 L104,4 L128,205 L86,205 L70,82 L54,205 L12,205 Z" fill="url(#wash-${uid})" />
          <text x="82" y="60" fill="${item.logoColor}" font-family="'Cormorant Garamond', serif" font-style="italic" font-weight="700" font-size="20">FF</text>
        </g>
      </svg>
    `;
  }

  return `
    <svg class="garment-svg" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
      ${defs}
      <g transform="translate(34, 18)">
        <path d="M56,12 C56,0 96,0 96,12 L104,34 L48,34 Z" fill="${item.baseColor}" />
        <path d="M48,32 L104,32 L144,76 L132,150 L112,144 L110,172 L42,172 L40,144 L20,150 L8,76 Z" fill="url(#wash-${uid})" />
        <line x1="76" y1="32" x2="76" y2="172" stroke="rgba(0,0,0,0.22)" stroke-width="1.5" />
        <text x="86" y="78" fill="${item.logoColor}" font-family="'Cormorant Garamond', serif" font-style="italic" font-weight="700" font-size="22">FF</text>
      </g>
    </svg>
  `;
}

/* Render Products */
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const heading = document.getElementById('collectionHeading');

  const categoryTitles = {
    all: 'FF Heavyweight Fleece Collection',
    sweatsuits: 'Signature FF Sweatsuits',
    sweatpants: 'FF Flared Sweatpants',
    sweaters: 'FF Heavyweight Sweaters'
  };
  heading.textContent = categoryTitles[activeCategory] || categoryTitles.all;

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  grid.innerHTML = filtered.map(item => `
    <article class="product-card">
      <div class="garment-stage">
        <span class="garment-tag">${item.tag}</span>
        ${createGarmentSVG(item)}
      </div>
      <div class="product-info">
        <div class="product-title-row">
          <h3 class="product-title">${item.name}</h3>
          <span class="product-price">$${item.price}</span>
        </div>
        <p class="product-desc">${item.desc}</p>
        <div class="size-row">
          ${['S', 'M', 'L', 'XL'].map(size => `
            <button
              class="size-btn ${selectedSizes[item.id] === size ? 'selected' : ''}"
              onclick="selectSize('${item.id}', '${size}')">
              ${size}
            </button>
          `).join('')}
        </div>
        <button class="add-bag-btn" onclick="addToBag('${item.id}')">
          Add to Bag — $${item.price}
        </button>
      </div>
    </article>
  `).join('');
}

function selectSize(productId, size) {
  selectedSizes[productId] = size;
  renderProducts();
}

function setCategory(category) {
  activeCategory = category;

  document.querySelectorAll('.pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });

  document.querySelectorAll('.drawer-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });

  renderProducts();
  closeDrawers();

  if (category === 'all') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    document.getElementById('collectionSection').scrollIntoView({ behavior: 'smooth' });
  }
}

/* Cart Logic */
function addToBag(productId) {
  const product = products.find(p => p.id === productId);
  const size = selectedSizes[productId];
  cart.push({ ...product, size, cartUid: Date.now() + Math.random() });
  updateCartUI();
  showToast(`Added ${product.name} (${size}) to bag`);
}

function removeFromBag(cartUid) {
  cart = cart.filter(item => item.cartUid !== cartUid);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById('bagCount').textContent = cart.length;
  const cartItemsEl = document.getElementById('cartItems');
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('cartSubtotal').textContent = `$${subtotal}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#7C6E65; font-size:0.9rem; margin-top:1rem;">Your Fashion Feinn bag is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">Size: ${item.size} • $${item.price}</div>
      </div>
      <button class="remove-item-btn" onclick="removeFromBag(${item.cartUid})">Remove</button>
    </div>
  `).join('');
}

/* Drawers, Modal & Toast */
const sideNav = document.getElementById('sideNav');
const cartDrawer = document.getElementById('cartDrawer');
const backdrop = document.getElementById('menuBackdrop');
const signInModal = document.getElementById('signInModal');

function closeDrawers() {
  sideNav.classList.remove('open');
  cartDrawer.classList.remove('open');
  backdrop.classList.remove('open');
}

document.getElementById('menuOpenBtn').addEventListener('click', () => {
  sideNav.classList.add('open');
  backdrop.classList.add('open');
});

document.getElementById('menuCloseBtn').addEventListener('click', closeDrawers);

document.getElementById('cartOpenBtn').addEventListener('click', () => {
  cartDrawer.classList.add('open');
  backdrop.classList.add('open');
});

document.getElementById('cartCloseBtn').addEventListener('click', closeDrawers);
backdrop.addEventListener('click', closeDrawers);

/* Sign In Modal */
function openSignIn() {
  closeDrawers();
  signInModal.classList.add('open');
}

document.getElementById('signInBtn').addEventListener('click', openSignIn);
document.getElementById('drawerSignInBtn').addEventListener('click', openSignIn);
document.getElementById('closeSignInModal').addEventListener('click', () => {
  signInModal.classList.remove('open');
});

document.getElementById('signInForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('userEmail').value;
  signInModal.classList.remove('open');
  document.getElementById('signInBtn').textContent = email.split('@')[0];
  showToast(`Welcome back to FF, ${email.split('@')[0]}`);
});

/* Category Navigation Listeners */
document.querySelectorAll('[data-category]').forEach(btn => {
  btn.addEventListener('click', () => setCategory(btn.dataset.category));
});

document.getElementById('collectionHeaderBtn').addEventListener('click', () => {
  document.getElementById('collectionSection').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('heroCollectionBtn').addEventListener('click', () => {
  setCategory('all');
  document.getElementById('collectionSection').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('heroSuitsBtn').addEventListener('click', () => {
  setCategory('sweatsuits');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Add a piece to your bag first.');
    return;
  }
  showToast('Proceeding to FF — Fashion Feinn checkout...');
});

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* Initial Render */
renderProducts();
updateCartUI();


