// POCO LOCO — LocalStorage State Store (Cart, Wishlist, Orders, Reviews, Toasts)

(function () {
  const KEYS = {
    CART: 'poco_loco_cart_v1',
    WISHLIST: 'poco_loco_wishlist_v1',
    ORDERS: 'poco_loco_orders_v1',
    REVIEWS: 'poco_loco_reviews_v1',
    PROFILE: 'poco_loco_profile_v1',
    NEWSLETTER: 'poco_loco_newsletter_v1',
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable (private mode quota)
    }
  }

  function formatMoney(num) {
    return '$' + Number(num || 0).toFixed(2).replace(/\.00$/, '');
  }

  function formatMoneyExact(num) {
    return '$' + Number(num || 0).toFixed(2);
  }

  function getProduct(id) {
    return (window.PL_PRODUCTS || []).find((p) => p.id === id) || null;
  }

  // Cart API
  function getCart() {
    return readJSON(KEYS.CART, []);
  }

  function saveCart(cart) {
    writeJSON(KEYS.CART, cart);
    window.dispatchEvent(new CustomEvent('pl:cart-updated', { detail: { cart } }));
  }

  function addToCart(productId, size = null, color = null, qty = 1, openDrawer = true) {
    const product = getProduct(productId);
    if (!product) return;
    const chosenSize = size || product.sizes[Math.min(2, product.sizes.length - 1)];
    const chosenColor = color || product.colors[0].name;
    const cart = getCart();
    const existing = cart.find(
      (item) =>
        item.id === productId &&
        item.size === chosenSize &&
        item.color === chosenColor
    );

    if (existing) {
      existing.qty = Math.min(10, existing.qty + qty);
    } else {
      cart.push({
        key: `${productId}__${chosenSize}__${chosenColor}`,
        id: productId,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: chosenSize,
        color: chosenColor,
        qty: Math.min(10, qty),
      });
    }

    saveCart(cart);
    toast(`Added ${product.name} (${chosenSize}) to bag`);
    if (openDrawer && typeof window.PLLayout?.openCartDrawer === 'function') {
      window.PLLayout.openCartDrawer();
    }
  }

  function updateCartQty(key, delta) {
    const cart = getCart();
    const idx = cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    else cart[idx].qty = Math.min(10, cart[idx].qty);
    saveCart(cart);
  }

  function removeFromCart(key) {
    const cart = getCart().filter((i) => i.key !== key);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartSubtotal() {
    return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  // Wishlist API
  function getWishlist() {
    return readJSON(KEYS.WISHLIST, []);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const product = getProduct(productId);
    let list = getWishlist();
    const exists = list.includes(productId);
    if (exists) {
      list = list.filter((id) => id !== productId);
      if (product) toast(`Removed ${product.name} from saved`);
    } else {
      list.unshift(productId);
      if (product) toast(`Saved ${product.name} to wishlist`);
    }
    writeJSON(KEYS.WISHLIST, list);
    window.dispatchEvent(new CustomEvent('pl:wishlist-updated', { detail: { list } }));
    return !exists;
  }

  // Orders API
  function getOrders() {
    return readJSON(KEYS.ORDERS, []);
  }

  function createOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    writeJSON(KEYS.ORDERS, orders);
    window.dispatchEvent(new CustomEvent('pl:orders-updated', { detail: { orders } }));
    return order;
  }

  // Reviews API (merged with curated seed reviews)
  const SEED_REVIEWS = {
    'solaris-chore-jacket': [
      {
        author: 'Aarav M.',
        rating: 5,
        size: 'L',
        date: 'Nov 2026',
        title: 'Weight and dye are unreal',
        body: 'Feels like a $400 Japanese work jacket. The terracotta tone softens immediately in daylight and layers easily over a hoodie.',
      },
      {
        author: 'Clara V.',
        rating: 5,
        size: 'S',
        date: 'Oct 2026',
        title: 'Boxy cut done right',
        body: 'I usually struggle with boxy jackets overwhelming my frame, but the sleeves hit right at the wrist and the drape is super clean.',
      },
    ],
    'loco-heavy-tee': [
      {
        author: 'Rohan S.',
        rating: 5,
        size: 'M',
        date: 'Dec 2026',
        title: 'Best collar on any tee I own',
        body: 'Six washes in and zero twisting. Bought cream first and immediately came back for obsidian.',
      },
    ],
  };

  function getReviews(productId) {
    const custom = readJSON(KEYS.REVIEWS, {});
    return [...(custom[productId] || []), ...(SEED_REVIEWS[productId] || [])];
  }

  function addReview(productId, review) {
    const custom = readJSON(KEYS.REVIEWS, {});
    if (!custom[productId]) custom[productId] = [];
    custom[productId].unshift(review);
    writeJSON(KEYS.REVIEWS, custom);
    toast('Thank you — your review is live.');
    return getReviews(productId);
  }

  // Profile API
  function getProfile() {
    return readJSON(KEYS.PROFILE, {
      name: '',
      email: '',
      preferredSize: 'M',
      city: '',
    });
  }

  function saveProfile(profile) {
    writeJSON(KEYS.PROFILE, profile);
    toast('Profile preferences saved.');
  }

  // Newsletter
  function subscribeNewsletter(email) {
    const list = readJSON(KEYS.NEWSLETTER, []);
    if (!list.includes(email)) {
      list.push(email);
      writeJSON(KEYS.NEWSLETTER, list);
    }
    toast('Welcome to POCO LOCO. Check your inbox for LOCO10.');
  }

  // Toast helper
  let toastContainer = null;
  function toast(message, variant = 'dark') {
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'fixed bottom-6 right-6 z-[120] flex flex-col gap-2 pointer-events-none max-w-sm';
      document.body.appendChild(toastContainer);
    }
    const el = document.createElement('div');
    const bg = variant === 'error' ? 'bg-terracotta text-alabaster' : 'bg-ink text-alabaster';
    el.className = `pl-toast pointer-events-auto ${bg} px-4 py-3 text-xs tracking-wide uppercase font-medium shadow-lift flex items-center gap-3 border border-white/10`;
    el.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0"></span><span>${message}</span>`;
    toastContainer.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 300);
    }, 3100);
  }

  window.PLStore = {
    formatMoney,
    formatMoneyExact,
    getProduct,
    getCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getCartCount,
    getCartSubtotal,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getOrders,
    createOrder,
    getReviews,
    addReview,
    getProfile,
    saveProfile,
    subscribeNewsletter,
    toast,
  };
})();
