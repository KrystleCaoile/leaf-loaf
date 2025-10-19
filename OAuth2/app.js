const state = {
  productFilter: 'all',
};

const PRODUCTS = [
  {
    id: 'zz-plant',
    name: 'ZZ Plant',
    price: 26,
    category: 'Low Light',
    description: 'Glossy, drought-tolerant foliage that stays vibrant with minimal light.',
    traits: ['Thrives on weekly watering', 'Air purifying workhorse', 'Best for busy plant parents'],
    img: 'https://images.unsplash.com/photo-1524591964081-4aa3b0e45ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80',
    fallback: 'assets/zz-plant.svg',
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    price: 28,
    category: 'Low Light',
    description: 'Architectural leaves that filter toxins and survive in almost any room.',
    traits: ['Low to medium light', 'Water every 2 to 3 weeks', 'Not pet friendly'],
    img: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Sansevieria_trifasciata_190520.jpg',
    fallback: 'assets/snake-plant.svg',
  },
  {
    id: 'pothos',
    name: 'Golden Pothos',
    price: 18,
    category: 'Air Purifying',
    description: 'Trailing leaves with natural variegation that brighten shelves and mantels.',
    traits: ['Fast growing vine', 'Loves bright, indirect light', 'Beginner friendly'],
    img: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Epipremnum_aureum_%28Money_Plant%29.jpg',
    fallback: 'assets/golden-pothos.svg',
  },
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    price: 24,
    category: 'Air Purifying',
    description: 'Elegant white blooms and lush leaves that lift humidity in drier homes.',
    traits: ['Medium, filtered light', 'Not pet friendly', 'Warns you when it needs water'],
    img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    fallback: 'assets/peace-lily.svg',
  },
  {
    id: 'calathea',
    name: 'Calathea Medallion',
    price: 30,
    category: 'Pet Friendly',
    description: 'Color-rich leaves that close at night and open with the morning light.',
    traits: ['Bright, indirect light', 'Pet safe foliage', 'Keep soil lightly moist'],
    img: 'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=900&q=80',
    fallback: 'assets/calathea.svg',
  },
  {
    id: 'parlor-palm',
    name: 'Parlor Palm',
    price: 22,
    category: 'Pet Friendly',
    description: 'Feathery fronds that bring instant tropical energy to any corner.',
    traits: ['Low to medium light', 'Pet friendly', 'Loves a weekly mist'],
    img: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=900&q=80',
    fallback: 'assets/parlor-palm.svg',
  },
];

const ROUTES = {
  home: renderHome,
  products: renderProducts,
  cart: renderCart,
};

const CURRENCY = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

const CART_KEY = 'leafloft_cart_v1';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch (error) {
    console.warn('Unable to parse cart from storage:', error);
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function cartItemsCount(cart) {
  return Object.values(cart).reduce((total, qty) => total + qty, 0);
}

function cartTotal(cart) {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find((item) => item.id === id);
    return sum + (product ? product.price * qty : 0);
  }, 0);
}

function formatMoney(value) {
  return CURRENCY.format(value);
}

function addToCart(id, initialQty = 1) {
  const cart = loadCart();
  cart[id] = (cart[id] || 0) + initialQty;
  saveCart(cart);
  setCartBadge();
}

function updateCartItem(id, delta) {
  const cart = loadCart();
  if (!cart[id] && delta < 0) {
    return;
  }
  const nextQty = (cart[id] || 0) + delta;
  if (nextQty <= 0) {
    delete cart[id];
  } else {
    cart[id] = Math.min(nextQty, 99);
  }
  saveCart(cart);
  setCartBadge();
}

function removeCartItem(id) {
  const cart = loadCart();
  if (cart[id]) {
    delete cart[id];
    saveCart(cart);
    setCartBadge();
  }
}

function clearCart() {
  saveCart({});
  setCartBadge();
}

function setCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const count = cartItemsCount(loadCart());
  badge.textContent = String(count);
  badge.dataset.count = String(count);
}

function setActiveNav(view) {
  const links = document.querySelectorAll('[data-nav]');
  links.forEach((link) => {
    const isActive = link.getAttribute('data-nav') === view;
    link.classList.toggle('active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value === null || typeof value === 'undefined') return;
    if (key === 'class') {
      el.className = value;
    } else if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2), value);
    } else if (key === 'text') {
      el.textContent = value;
    } else if (key === 'html') {
      el.innerHTML = value;
    } else {
      el.setAttribute(key, value);
    }
  });
  const nodes = Array.isArray(children) ? children : [children];
  nodes.filter(Boolean).forEach((child) => {
    if (typeof child === 'string') {
      el.appendChild(document.createTextNode(child));
    } else {
      el.appendChild(child);
    }
  });
  return el;
}

// Views --------------------------------------------------------------------

function renderHome(root) {
  const stats = [
    { value: '150+', label: 'Plant parents supported' },
    { value: '4.9', label: 'Average customer rating' },
    { value: '72h', label: 'Greenhouse-to-door delivery' },
  ];

  const hero = h('section', { class: 'hero' }, [
    h('div', { class: 'hero-content' }, [
      h('div', { class: 'hero-copy' }, [
        h('span', { class: 'eyebrow' }, 'Plant care, simplified'),
        h('h1', {}, 'Bring nature indoors with confidence'),
        h(
          'p',
          {},
          'Leaf & Loft pairs resilient houseplants with step-by-step care cards, so your space stays vibrant without the guesswork.'
        ),
        h('div', { class: 'hero-actions' }, [
          h('a', { href: '#/products', class: 'btn btn-primary', 'data-link': '' }, 'Browse plants'),
          h('a', { href: '#/cart', class: 'btn btn-soft', 'data-link': '' }, 'View cart'),
        ]),
        h(
          'div',
          { class: 'stats' },
          stats.map((item) =>
            h('div', { class: 'stat-card' }, [
              h('strong', {}, item.value),
              h('span', {}, item.label),
            ])
          )
        ),
      ]),
      h('div', { class: 'hero-media' }, [
        h('div', { class: 'hero-media-card' }, [
          h('img', {
            src: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Houseplants_in_a_window.jpg',
            alt: 'Living room with plants styled on shelves',
            loading: 'lazy',
          }),
          h('div', { class: 'hero-media-body' }, [
            h('strong', {}, 'Greenhouse guarantee'),
            h(
              'p',
              {},
              'Every delivery includes a 30-day happiness check-in from our horticulture team.'
            ),
          ]),
        ]),
      ]),
    ]),
  ]);

  const features = [
    {
      title: 'Curated by experts',
      detail: 'We only source hearty varieties that flourish in modern apartments and home offices.',
    },
    {
      title: 'Care that adapts',
      detail: 'Personalized watering reminders based on light level, pot size, and your local weather.',
    },
    {
      title: 'Sustainable shipping',
      detail: 'Plastic-free packaging made from recycled fibers keeps every plant secure in transit.',
    },
  ];

  const featureSection = h('section', { class: 'section' }, [
    h('div', { class: 'section-header' }, [
      h('div', {}, [
        h('h2', { class: 'section-title' }, 'Why plant lovers choose Leaf & Loft'),
        h('p', { class: 'section-subtitle' }, 'Delivered with care kits, live support, and the freshest greenery from our greenhouse partners.'),
      ]),
    ]),
    h(
      'div',
      { class: 'feature-grid' },
      features.map((item) =>
        h('article', { class: 'feature-card' }, [
          h('strong', {}, item.title),
          h('p', {}, item.detail),
        ])
      )
    ),
  ]);

  const collection = h('section', { class: 'section' }, [
    h('div', { class: 'collection' }, [
      h('div', { class: 'collection-header' }, [
        h('h3', {}, 'This month in the greenhouse'),
        h('p', {}, 'Fresh arrivals handpicked for their color and resilience, ready for bright corners or cozy nooks.'),
      ]),
      h('div', { class: 'collection-media' }, [
        h('figure', {}, [
          h('img', {
            src: 'https://images.unsplash.com/photo-1483794344563-d27a8d18014e?q=80&w=1200&auto=format&fit=crop',
            alt: 'Hanging planters with trailing foliage in a sunlit window',
            loading: 'lazy',
          }),
          h('figcaption', {}, 'Trailing pothos and ferns staged for filtered morning light.'),
        ]),
        h('figure', {}, [
          h('img', {
            src: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop',
            alt: 'Mix of tabletop plants on a wooden bench with watering can',
            loading: 'lazy',
          }),
          h('figcaption', {}, 'Tabletop bundle featuring snake plant, ZZ plant, and watering essentials.'),
        ]),
      ]),
    ]),
  ]);

  const testimonial = h('section', { class: 'section' }, [
    h('div', { class: 'testimonial' }, [
      h('blockquote', {}, '"My apartment finally feels alive. The care texts told me exactly when to water, and every plant arrived thriving."'),
      h('cite', {}, 'Ava M. - Brooklyn, NY'),
      h('div', {}, [
        h('a', { href: '#/products', class: 'btn btn-soft', 'data-link': '' }, 'See starter bundles'),
      ]),
    ]),
  ]);

  root.replaceChildren(hero, featureSection, collection, testimonial);
}

function renderProducts(root) {
  const cart = loadCart();
  const categories = Array.from(new Set(PRODUCTS.map((item) => item.category)));
  if (state.productFilter !== 'all' && !categories.includes(state.productFilter)) {
    state.productFilter = 'all';
  }

  const options = ['all', ...categories];
  const filterBar = h(
    'div',
    { class: 'filter-bar' },
    options.map((option) => {
      const isActive = state.productFilter === option;
      const label = option === 'all' ? `All plants (${PRODUCTS.length})` : `${option}`;
      return h(
        'button',
        {
          class: `filter-btn${isActive ? ' active' : ''}`,
          type: 'button',
          onclick: () => {
            state.productFilter = option;
            renderProducts(root);
          },
        },
        label
      );
    })
  );

  const filtered = state.productFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((item) => item.category === state.productFilter);

  const banner = h('section', { class: 'section page-hero' }, [
    h('div', { class: 'banner-card' }, [
      h('img', {
        src: 'https://images.unsplash.com/photo-1496387314164-18b0105f7553?q=80&w=1200&auto=format&fit=crop',
        alt: 'Shelves filled with assorted houseplants in terracotta pots',
        loading: 'lazy',
      }),
      h('div', { class: 'banner-copy' }, [
        h('span', { class: 'label' }, 'New arrivals'),
        h('h3', {}, 'Plant pairings curated for every room'),
        h('p', {}, 'Mix and match low-light climbers with bold statement palms to build a resilient indoor jungle.'),
        h('ul', { class: 'banner-list' }, [
          h('li', {}, 'Bundle and save 10% when you add three varieties'),
          h('li', {}, 'Each plant ships with a tailored care postcard'),
          h('li', {}, 'Combine categories to balance light and pet-friendly needs'),
        ]),
      ]),
    ]),
  ]);

  const productCards = filtered.map((product) => {
    const isInCart = Boolean(cart[product.id]);
    return h('article', { class: 'product-card' }, [
      h('img', {
        src: product.img,
        alt: product.name,
        loading: 'lazy',
        onerror: (event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = product.fallback;
        },
      }),
      h('div', { class: 'product-body' }, [
        h('span', { class: 'category-pill' }, product.category),
        h('h3', { class: 'product-name' }, product.name),
        h('p', { class: 'product-desc' }, product.description),
        h('ul', { class: 'product-meta' }, product.traits.map((trait) => h('li', {}, trait))),
        h('div', { class: 'price-row' }, [
          h('span', { class: 'price' }, formatMoney(product.price)),
          h('span', { class: 'shipping-note' }, 'Ships in 2-4 days'),
        ]),
        h('div', { class: 'product-footer' }, [
          h(
            'button',
            {
              class: 'btn btn-primary',
              disabled: isInCart ? 'disabled' : null,
              onclick: () => {
                if (isInCart) return;
                addToCart(product.id);
                renderProducts(root);
              },
            },
            isInCart ? 'In cart' : 'Add to cart'
          ),
          h(
            'a',
            { href: '#/cart', class: 'btn btn-soft', 'data-link': '' },
            'View cart'
          ),
        ]),
      ]),
    ]);
  });

  const productSection = h('section', { class: 'section' }, [
    h('div', { class: 'product-header' }, [
      h('div', {}, [
        h('h2', { class: 'section-title' }, 'Fresh from our greenhouse'),
        h('p', { class: 'section-subtitle' }, 'Filter by care level or let us suggest a resilient favorite.'),
      ]),
      filterBar,
    ]),
    filtered.length
      ? h('div', { class: 'product-grid' }, productCards)
      : h('div', { class: 'cart-empty' }, [
          h('p', {}, 'No plants in this category yet. Explore all plants while we propagate more stock.'),
          h('a', { href: '#/products', class: 'btn btn-primary', 'data-link': '' }, 'Back to all plants'),
        ]),
  ]);

  root.replaceChildren(banner, productSection);
}

function renderCart(root) {
  const cart = loadCart();
  const entries = Object.entries(cart);
  const totalCount = cartItemsCount(cart);

  const cartBanner = h('section', { class: 'section page-hero' }, [
    h('div', { class: 'banner-card banner-compact' }, [
      h('div', { class: 'banner-copy' }, [
        h('span', { class: 'label' }, 'Prep for delivery'),
        h('h3', {}, 'Your plants ship with premium soil mixes'),
        h('p', {}, 'We stage every order in breathable grow pots, add humidity packs, and include the exact care guide for your light levels.'),
        h('ul', { class: 'banner-list' }, [
          h('li', {}, 'Double-boxed packaging with recyclable padding'),
          h('li', {}, 'Heat or cool packs added based on your local forecast'),
          h('li', {}, 'Optional gift note printed on seeded cardstock'),
        ]),
      ]),
      h('img', {
        src: 'https://images.unsplash.com/photo-1484914440268-81a79be0ca04?q=80&w=1200&auto=format&fit=crop',
        alt: 'Packed houseplants ready to ship with soil and misting bottle',
        loading: 'lazy',
      }),
    ]),
  ]);

  const cartBannerEmpty = h('section', { class: 'section page-hero' }, [
    h('div', { class: 'banner-card banner-compact' }, [
      h('img', {
        src: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?q=80&w=1200&auto=format&fit=crop',
        alt: 'Tray of young houseplant cuttings in a greenhouse',
        loading: 'lazy',
      }),
      h('div', { class: 'banner-copy' }, [
        h('span', { class: 'label' }, 'Need inspiration?'),
        h('h3', {}, 'Start with a trio of hardy growers'),
        h('p', {}, 'Combine a trailing pothos, architectural snake plant, and pet-friendly parlor palm to create instant depth.'),
        h('a', { href: '#/products', class: 'btn btn-primary', 'data-link': '' }, 'Browse best sellers'),
      ]),
    ]),
  ]);

  if (!entries.length) {
    root.replaceChildren(
      cartBannerEmpty,
      h('section', { class: 'section' }, [
        h('div', { class: 'cart-empty' }, [
          h('h2', {}, 'Your cart is empty'),
          h('p', {}, 'Add a plant or two and we will bundle care tips and a watering schedule for you.'),
          h('a', { href: '#/products', class: 'btn btn-primary', 'data-link': '' }, 'Shop plants'),
        ]),
      ])
    );
    return;
  }

  const tableBody = entries.map(([id, qty]) => {
    const product = PRODUCTS.find((item) => item.id === id);
    if (!product) return null;
    const subtotal = product.price * qty;
    return h('tr', {}, [
      h('td', {}, [
        h('div', { class: 'line-item' }, [
          h('img', {
            class: 'cart-thumb',
            src: product.img,
            alt: product.name,
            loading: 'lazy',
            onerror: (event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = product.fallback;
            },
          }),
          h('div', {}, [
            h('strong', {}, product.name),
            h('p', { class: 'shipping-note' }, `${product.category} collection`),
          ]),
        ]),
      ]),
      h('td', {}, formatMoney(product.price)),
      h('td', {}, [
        h('div', { class: 'qty-controls' }, [
          h('button', { class: 'qty-btn', title: 'Decrease quantity', onclick: () => { updateCartItem(id, -1); renderCart(root); } }, '-'),
          h('span', {}, String(qty)),
          h('button', { class: 'qty-btn', title: 'Increase quantity', onclick: () => { updateCartItem(id, 1); renderCart(root); } }, '+'),
        ]),
      ]),
      h('td', {}, formatMoney(subtotal)),
      h('td', {}, [
        h('button', { class: 'btn btn-soft', onclick: () => { removeCartItem(id); renderCart(root); } }, 'Remove'),
      ]),
    ]);
  }).filter(Boolean);

  const subtotal = cartTotal(cart);
  const shipping = subtotal >= 75 ? 0 : 8;
  const total = subtotal + shipping;

  const table = h('table', { class: 'cart-table' }, [
    h('thead', {}, [
      h('tr', {}, [
        h('th', {}, 'Plant'),
        h('th', {}, 'Price'),
        h('th', {}, 'Quantity'),
        h('th', {}, 'Subtotal'),
        h('th', {}, ''),
      ]),
    ]),
    h('tbody', {}, tableBody),
  ]);

  const summary = h('aside', { class: 'cart-summary' }, [
    h('h3', {}, 'Order summary'),
    h('div', { class: 'summary-row' }, [h('span', {}, 'Items'), h('span', {}, String(totalCount))]),
    h('div', { class: 'summary-row' }, [h('span', {}, 'Subtotal'), h('span', {}, formatMoney(subtotal))]),
    h('div', { class: 'summary-row' }, [h('span', {}, 'Shipping'), h('span', {}, shipping === 0 ? 'Included' : formatMoney(shipping))]),
    h('div', { class: 'summary-row total' }, [h('span', {}, 'Total'), h('span', {}, formatMoney(total))]),
    h('p', { class: 'support-note' }, 'Need help choosing soil or pots? Chat with us after checkout and we will customize your bundle.'),
    h('button', { class: 'btn btn-primary', onclick: () => { alert('Checkout coming soon. We will notify you when it launches.'); } }, 'Checkout'),
    h('button', { class: 'btn btn-soft', onclick: () => { clearCart(); renderCart(root); } }, 'Clear cart'),
    h('a', { href: '#/products', class: 'btn btn-soft', 'data-link': '' }, 'Continue shopping'),
  ]);

  const layout = h('div', { class: 'cart-layout' }, [table, summary]);

  const section = h('section', { class: 'section' }, [
    h('div', { class: 'section-header' }, [
      h('div', {}, [
        h('h2', { class: 'section-title' }, 'Your cart'),
        h('p', { class: 'section-subtitle' }, `You are caring for ${totalCount} plant${totalCount > 1 ? 's' : ''}.`),
      ]),
    ]),
    layout,
  ]);

  root.replaceChildren(cartBanner, section);
}

// Router -------------------------------------------------------------------

function router() {
  const hash = location.hash.replace('#/', '');
  const route = hash || 'home';
  const view = ROUTES[route] ? route : 'home';
  const root = document.getElementById('app');
  ROUTES[view](root);
  setActiveNav(view);
  setCartBadge();
}

window.addEventListener('hashchange', router);

window.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
  router();
});
