/* ==========================================
   HARITH GARDEN & PEST CLINIC
   Main JavaScript
   ========================================== */

'use strict';

// ========== PRODUCT DATA ==========
const PRODUCTS = [
  // ENVU BAYER
  {
    id: 1,
    name: 'AGENDA EC',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537019965f645175575a956579b7ab55ea55e16e.png',
    badge: 'new',
    desc: 'Broad-spectrum emulsifiable concentrate insecticide for professional pest control applications. Long residual action against crawling insects.',
    url: 'https://www.harithgpc.com/product/21/agenda-ec.html'
  },
  {
    id: 2,
    name: 'K-OBIOL',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/175370187254122f350016fe66dd8f22389afc5d72.png',
    badge: 'new',
    desc: 'Broad-spectrum insecticide for stored grain protection and public health pest control.',
    url: 'https://www.harithgpc.com/product/20/kobiol.html'
  },
  {
    id: 3,
    name: 'K-OTHRINE Flow',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/175370177081f0bbc7ead701bb4b62390a8fbaccd5.png',
    badge: 'new',
    desc: 'Deltamethrin-based flowable concentrate for long-lasting residual control of mosquitoes and flies.',
    url: 'https://www.harithgpc.com/product/19/kothrine-flow.html'
  },
  {
    id: 4,
    name: 'K-OTHRINE WG',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/1753701691a2f557ae9a57d13f3beebbcac5935d59.png',
    badge: 'new',
    desc: 'Water-dispersible granule formulation of deltamethrin for broad-spectrum insect control.',
    url: 'https://www.harithgpc.com/product/18/kothrine-wg.html'
  },
  {
    id: 5,
    name: 'MAXFORCE Forte',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/1753701574f8ff50539e088202cccab2a04ef66334.png',
    badge: 'new',
    desc: 'Highly effective cockroach gel bait with cascade effect. Kills cockroaches without the need for spraying.',
    url: 'https://www.harithgpc.com/product/17/maxforce-forte.html'
  },
  {
    id: 6,
    name: 'MAXFORCE Fusion',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/175370143354d73b3fa13ee3213303664bc00b466e.png',
    badge: '',
    desc: 'Advanced cockroach bait combining two active ingredients for complete colony elimination.',
    url: 'https://www.harithgpc.com/product/16/maxforce-fusion.html'
  },
  {
    id: 7,
    name: 'MAXFORCE Quantum',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537013185bfdc8d60335edb12eb2ad3ea8dbde38.png',
    badge: 'featured',
    desc: 'Next-generation ant gel bait with high water content for excellent ant attraction and control.',
    url: 'https://www.harithgpc.com/product/15/maxforce-quantum.html'
  },
  {
    id: 8,
    name: 'PREMISE 30.5SC',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537009140d30998ce974a131c8eeb3840f9cd353.png',
    badge: '',
    desc: 'Imidacloprid-based termiticide for pre and post-construction soil treatment against termites.',
    url: '#'
  },
  {
    id: 9,
    name: 'RACUMIN Sure',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17495778099a2264871651adeed2cd12b604f528e3.jpg',
    badge: '',
    desc: 'Effective rodenticide bait for control of rats and mice in various environments.',
    url: '#'
  },
  {
    id: 10,
    name: 'RESPONSAR SC',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537009140d30998ce974a131c8eeb3840f9cd353.png',
    badge: '',
    desc: 'Suspension concentrate insecticide with broad-spectrum activity and long residual action.',
    url: 'https://www.harithgpc.com/product/13/responsar-sc.html'
  },
  {
    id: 11,
    name: 'SOLFAC EW',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537007335fdc78368327db7cc4122cd03c52bf8d.png',
    badge: 'featured',
    desc: 'Emulsion in water formulation of cyfluthrin for professional pest control with excellent knockdown.',
    url: 'https://www.harithgpc.com/product/12/solfac-ew.html'
  },
  {
    id: 12,
    name: 'TEMPRID SC',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537007335fdc78368327db7cc4122cd03c52bf8d.png',
    badge: '',
    desc: 'Combination insecticide with two complementary active ingredients for hard-to-control pests.',
    url: '#'
  },
  {
    id: 13,
    name: 'Aqua K-OTHRINE',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/175370233094bea95a140a21291d9968304bf8cde6.png',
    badge: 'new',
    desc: 'Water-based deltamethrin formulation ideal for ULV application and space spraying.',
    url: 'https://www.harithgpc.com/product/22/aqua-kothrine.html'
  },
  {
    id: 14,
    name: 'BARAKI',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/1753702451735003e38aa5a3ddcaf4c1d4c6c82bb7.png',
    badge: 'new',
    desc: 'Insect growth regulator for mosquito larvae control in polluted and clean water.',
    url: 'https://www.harithgpc.com/product/23/baraki.html'
  },
  {
    id: 15,
    name: 'Bi-LARV WP',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/1753702561e1b4b2e1090f9f01343a29941f6f5f46.png',
    badge: 'new',
    desc: 'Biological larvicide for mosquito and blackfly control in clean and polluted water environments.',
    url: 'https://www.harithgpc.com/product/24/bilarv-wp.html'
  },
  {
    id: 16,
    name: 'KINGFOG ULV',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537026591acc469d1d3611345876aa4f17784e4e.png',
    badge: 'new',
    desc: 'Ultra-low volume insecticide for fogging machine applications against flying insects.',
    url: 'https://www.harithgpc.com/product/25/kingfog-ulv.html'
  },
  {
    id: 17,
    name: 'QUICK BAYT',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/17537027801d24caf073f0505cee8f6791421b98ad.png',
    badge: 'new',
    desc: 'Ready-to-use fly bait for fast knockdown and control of houseflies and other biting flies.',
    url: 'https://www.harithgpc.com/product/26/quick-bayt.html'
  },
  {
    id: 18,
    name: 'SOLFAC WP10',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/1753702934d326d2412ed561df6f3b56036282b42e.png',
    badge: 'new',
    desc: 'Wettable powder cyfluthrin formulation for long residual action on porous and non-porous surfaces.',
    url: 'https://www.harithgpc.com/product/27/solfac-wp10.html'
  },
  {
    id: 19,
    name: 'ZEVICTRA TC',
    brand: 'ENVU BAYER',
    img: 'https://www.harithgpc.com/uploads/images/1753705374fe0d0c3904227f9924758aba0820a3a3.png',
    badge: 'new',
    desc: 'Termite control concentrate for effective pre and post-construction anti-termite treatment.',
    url: 'https://www.harithgpc.com/product/28/zevictra-tc.html'
  },
  // SYNGENTA
  {
    id: 20,
    name: 'ICON 10WP',
    brand: 'SYNGENTA',
    img: 'https://www.harithgpc.com/uploads/images/17495778099a2264871651adeed2cd12b604f528e3.jpg',
    badge: 'featured',
    desc: 'Lambda-cyhalothrin wettable powder for indoor residual spraying (IRS) and mosquito net treatment.',
    url: 'https://www.harithgpc.com/product/8/lcon10wp.html'
  },
  {
    id: 21,
    name: 'ZEVICTRA TC',
    brand: 'SYNGENTA',
    img: 'https://www.harithgpc.com/uploads/images/1753705374fe0d0c3904227f9924758aba0820a3a3.png',
    badge: 'new',
    desc: 'Syngenta\'s advanced termite control solution for comprehensive building protection.',
    url: 'https://www.harithgpc.com/product/28/zevictra-tc.html'
  },
  // UPL LTD
  {
    id: 22,
    name: 'BANEST 20 EC',
    brand: 'UPL LTD',
    img: 'https://www.harithgpc.com/uploads/images/1749577658499e7cbab888087e8c39fbb867605a87.jpg',
    badge: 'featured',
    desc: 'Chlorpyrifos emulsifiable concentrate for broad-spectrum control of soil-borne and foliar insects.',
    url: 'https://www.harithgpc.com/product/3/banest-20ec.html'
  },
  // HERANBA
  {
    id: 23,
    name: 'PROTEX 20 EC',
    brand: 'HERANBA INDUSTRIES LIMITED',
    img: 'https://www.harithgpc.com/uploads/images/17495777295b8a659d805ab9f648e51f00e97f694a.jpg',
    badge: 'offer',
    desc: 'High-efficacy insecticide for control of cockroaches, ants, mosquitoes and other pest insects.',
    url: 'https://www.harithgpc.com/product/5/protex-20-ec.html'
  },
  // FOGGERS
  {
    id: 24,
    name: 'LOC Handy Fogger',
    brand: 'FOGGERS',
    img: 'https://www.harithgpc.com/uploads/images/17495776322b9a950fa1d0fb18d8c8e6ed849e8280.jpg',
    badge: 'featured',
    desc: 'Portable thermal fogging machine for effective outdoor and indoor pest control applications.',
    url: 'https://www.harithgpc.com/product/2/loc-handy-fogger.html'
  },
  // PCI PEST CONTROL
  {
    id: 25,
    name: 'Automatic Mosquito Repellent',
    brand: 'PCI PEST CONTROL PVT LTD',
    img: 'https://www.harithgpc.com/uploads/images/174957785765cf36919d74ec3dc1debbdd55469d15.jpg',
    badge: 'offer',
    desc: 'Automatic metered-dose aerosol dispenser for continuous mosquito protection in indoor spaces.',
    url: 'https://www.harithgpc.com/product/10/automatic-mosquito-repellent.html'
  },
  {
    id: 26,
    name: 'FLYCUTOR FC215BG',
    brand: 'PCI PEST CONTROL PVT LTD',
    img: 'https://www.harithgpc.com/uploads/images/17495777532abdf428e7cb5c74466cbb9d39bd230c.jpg',
    badge: 'offer',
    desc: 'Electric fly killer with UV light attraction and glue board for hygienic fly control in food areas.',
    url: 'https://www.harithgpc.com/product/6/flycutor-fc215bg.html'
  },
  // ULTIMA SEARCH
  {
    id: 27,
    name: 'RATOL Glue Trap (Big) Premium',
    brand: 'ULTIMA SEARCH',
    img: 'https://www.harithgpc.com/uploads/images/1749577833d9a36408d6be39380045a5ec405cce70.jpg',
    badge: '',
    desc: 'Premium grade extra-strength glue trap for rats and mice. Non-toxic, easy to dispose, pre-baited.',
    url: '#'
  },
  // ASPEE
  {
    id: 28,
    name: 'MARUT Hand Compression Sprayer 6',
    brand: 'ASPEE',
    img: 'https://www.harithgpc.com/uploads/images/1749577658499e7cbab888087e8c39fbb867605a87.jpg',
    badge: '',
    desc: '6-litre brass body hand compression sprayer for professional chemical application.',
    url: '#'
  },
  // A SAJ AGRICARE
  {
    id: 29,
    name: 'FLYCOBAIT',
    brand: 'A SAJ AGRICARE PVT LTD',
    img: 'https://www.harithgpc.com/uploads/images/1749577833d9a36408d6be39380045a5ec405cce70.jpg',
    badge: 'offer',
    desc: 'Premise fly bait for control of flies and cockroaches in commercial and domestic settings.',
    url: 'https://www.harithgpc.com/product/9/flycobait.html'
  }
];

// ========== STATE ==========
let cart = [];
let activeFilter = 'all';

// ========== DOM REFS ==========
const DOM = {
  header: document.getElementById('site-header'),
  hamburger: document.getElementById('hamburger'),
  mainNav: document.getElementById('main-nav'),
  searchToggle: document.getElementById('searchToggle'),
  searchBar: document.getElementById('searchBar'),
  searchInput: document.getElementById('searchInput'),
  searchResults: document.getElementById('searchResults'),
  productsGrid: document.getElementById('productsGrid'),
  filterBar: document.getElementById('filterBar'),
  cartBtn: document.getElementById('cartBtn'),
  cartClose: document.getElementById('cartClose'),
  cartOverlay: document.getElementById('cartOverlay'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartCount: document.getElementById('cartCount'),
  cartItems: document.getElementById('cartItems'),
  cartFooter: document.getElementById('cartFooter'),
  cartTotal: document.getElementById('cartTotal'),
  modalOverlay: document.getElementById('modalOverlay'),
  productModal: document.getElementById('productModal'),
  modalClose: document.getElementById('modalClose'),
  modalInner: document.getElementById('modalInner'),
  toast: document.getElementById('toast'),
  contactForm: document.getElementById('contactForm'),
};

// ========== HEADER SCROLL ==========
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    DOM.header.classList.add('scrolled');
  } else {
    DOM.header.classList.remove('scrolled');
  }

  // Active nav highlighting
  const sections = ['home', 'products', 'brands', 'about', 'contact'];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (rect.top <= 80 && rect.bottom > 80) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// ========== MOBILE MENU ==========
DOM.hamburger.addEventListener('click', () => {
  DOM.mainNav.classList.toggle('open');
});

DOM.mainNav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    DOM.mainNav.classList.remove('open');
  });
});

// ========== SEARCH ==========
DOM.searchToggle.addEventListener('click', () => {
  DOM.searchBar.classList.toggle('open');
  if (DOM.searchBar.classList.contains('open')) {
    DOM.searchInput.focus();
  }
});

DOM.searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) {
    DOM.searchResults.classList.remove('open');
    DOM.searchResults.innerHTML = '';
    return;
  }

  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.brand.toLowerCase().includes(query)
  ).slice(0, 8);

  if (results.length === 0) {
    DOM.searchResults.classList.remove('open');
    return;
  }

  DOM.searchResults.innerHTML = results.map(p => `
    <div class="search-result-item" data-id="${p.id}">
      <img src="${p.img}" alt="${p.name}" onerror="this.src=''" />
      <div>
        <div class="sri-name">${p.name}</div>
        <div class="sri-brand">${p.brand}</div>
      </div>
    </div>
  `).join('');

  DOM.searchResults.classList.add('open');

  DOM.searchResults.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = parseInt(item.dataset.id);
      const product = PRODUCTS.find(p => p.id === id);
      if (product) {
        openModal(product);
        DOM.searchBar.classList.remove('open');
        DOM.searchResults.classList.remove('open');
        DOM.searchInput.value = '';
      }
    });
  });
});

document.addEventListener('click', (e) => {
  if (!DOM.searchBar.contains(e.target) && !DOM.searchToggle.contains(e.target)) {
    DOM.searchResults.classList.remove('open');
  }
});

// ========== RENDER PRODUCTS ==========
function getBadgeHTML(badge) {
  if (!badge) return '';
  const labels = { featured: 'Featured', new: 'New', offer: 'Special Offer' };
  const classes = badge === 'new' ? 'product-badge new' : 'product-badge';
  return `<div class="${classes}">${labels[badge] || badge}</div>`;
}

function renderProducts(filter = 'all') {
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.brand === filter);

  DOM.productsGrid.innerHTML = filtered.map((p, i) => `
    <div class="product-card" data-id="${p.id}" style="animation-delay: ${i * 0.05}s">
      <div class="product-img-wrap">
        ${getBadgeHTML(p.badge)}
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.opacity=0.2" />
        <div class="product-overlay">
          <button class="overlay-btn" data-action="view" data-id="${p.id}">View Details</button>
          <button class="overlay-btn" data-action="cart" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <span class="product-price">Enquire</span>
          <button class="add-cart-btn ${cart.find(c => c.id === p.id) ? 'added' : ''}" data-id="${p.id}">
            ${cart.find(c => c.id === p.id) ? '✓ Added' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Bind events
  DOM.productsGrid.querySelectorAll('[data-action="view"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRODUCTS.find(x => x.id === parseInt(btn.dataset.id));
      if (p) openModal(p);
    });
  });

  DOM.productsGrid.querySelectorAll('[data-action="cart"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRODUCTS.find(x => x.id === parseInt(btn.dataset.id));
      if (p) addToCart(p);
    });
  });

  DOM.productsGrid.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRODUCTS.find(x => x.id === parseInt(btn.dataset.id));
      if (p) addToCart(p);
    });
  });
}

// ========== FILTER ==========
DOM.filterBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  DOM.filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.cat;
  renderProducts(activeFilter);
});

// ========== CART ==========
function addToCart(product) {
  if (cart.find(c => c.id === product.id)) {
    showToast(`${product.name} is already in your cart`);
    return;
  }
  cart.push(product);
  updateCartUI();
  showToast(`${product.name} added to cart! 🛒`);
  // Re-render to update button states
  renderProducts(activeFilter);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
  renderProducts(activeFilter);
}

function updateCartUI() {
  // Count
  DOM.cartCount.textContent = cart.length;
  DOM.cartCount.style.display = cart.length > 0 ? 'flex' : 'none';

  // Items
  if (cart.length === 0) {
    DOM.cartItems.innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <p>Your cart is empty</p>
      </div>`;
    DOM.cartFooter.style.display = 'none';
  } else {
    DOM.cartItems.innerHTML = cart.map(p => `
      <div class="cart-item">
        <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity=0.2" />
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-brand">${p.brand}</div>
        </div>
        <button class="cart-item-remove" data-id="${p.id}" title="Remove">✕</button>
      </div>
    `).join('');
    DOM.cartFooter.style.display = 'block';
    DOM.cartTotal.textContent = 'Enquire for Price';

    DOM.cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
    });
  }
}

// Cart open/close
function openCart() {
  DOM.cartDrawer.classList.add('open');
  DOM.cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  DOM.cartDrawer.classList.remove('open');
  DOM.cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

DOM.cartBtn.addEventListener('click', openCart);
DOM.cartClose.addEventListener('click', closeCart);
DOM.cartOverlay.addEventListener('click', closeCart);

// ========== PRODUCT MODAL ==========
function openModal(product) {
  DOM.modalInner.innerHTML = `
    <div class="modal-img-side">
      <img src="${product.img}" alt="${product.name}" onerror="this.style.opacity=0.2" />
    </div>
    <div class="modal-content-side">
      <div class="modal-brand">${product.brand}</div>
      <h2 class="modal-title">${product.name}</h2>
      <p class="modal-desc">${product.desc}</p>
      <div class="modal-actions">
        <button class="btn btn-primary" id="modalAddCart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          Add to Enquiry Cart
        </button>
        ${product.url && product.url !== '#' ? `<a href="${product.url}" target="_blank" class="btn btn-outline">View on Website</a>` : ''}
      </div>
    </div>
  `;

  document.getElementById('modalAddCart').addEventListener('click', () => {
    addToCart(product);
    closeModal();
  });

  DOM.productModal.classList.add('open');
  DOM.modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  DOM.productModal.classList.remove('open');
  DOM.modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

DOM.modalClose.addEventListener('click', closeModal);
DOM.modalOverlay.addEventListener('click', (e) => {
  if (e.target === DOM.modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCart();
  }
});

// ========== TOAST ==========
let toastTimer;
function showToast(msg) {
  DOM.toast.textContent = msg;
  DOM.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => DOM.toast.classList.remove('show'), 3000);
}

// ========== CONTACT FORM ==========
DOM.contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We\'ll contact you soon. 📬');
  DOM.contactForm.reset();
});

// ========== INTERSECTION OBSERVER (animations) ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function observeElements() {
  const els = document.querySelectorAll('.brand-card, .why-card, .feature-item, .contact-info, .contact-form');
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
    observer.observe(el);
  });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  observeElements();

  // Hide cart count initially
  DOM.cartCount.style.display = 'none';
});
