// POCO LOCO — Shared Layout Injector (Announcement Bar, Header, Mobile Menu, Search, Cart Drawer, Wishlist Drawer, Footer, Product Cards)

(function () {
  const NAV_LINKS = [
    { label: 'Home', href: 'index.html', key: 'home' },
    { label: 'Shop', href: 'shop.html', key: 'shop' },
    { label: 'Lookbook', href: 'lookbook.html', key: 'lookbook' },
    { label: 'Our Story', href: 'about.html', key: 'about' },
    { label: 'Contact', href: 'contact.html', key: 'contact' },
  ];

  const FREE_SHIP_THRESHOLD = 120;

  function currentPageKey() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (file === '' || file === 'index.html') return 'home';
    if (file === 'shop.html' || file === 'product.html') return 'shop';
    if (file === 'lookbook.html') return 'lookbook';
    if (file === 'about.html') return 'about';
    if (file === 'contact.html') return 'contact';
    if (file === 'account.html') return 'account';
    if (file === 'checkout.html') return 'checkout';
    return '';
  }

  function renderHeader() {
    const activeKey = currentPageKey();
    const isHome = activeKey === 'home';

    const headerMount = document.getElementById('pl-header');
    if (!headerMount) return;

    headerMount.innerHTML = `
      <!-- Announcement Bar -->
      <div class="bg-ink text-alabaster text-[11px] uppercase tracking-[0.2em] py-2 px-4 text-center relative z-40">
        <div class="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
          <span>Drop 04 · Solaris Club is live</span>
          <span class="hidden sm:inline text-white/30">•</span>
          <span class="hidden sm:inline">Free worldwide shipping over $120</span>
          <span class="hidden md:inline text-white/30">•</span>
          <span class="hidden md:inline">Use <strong class="text-terracotta font-semibold">LOCO10</strong> for 10% off</span>
        </div>
      </div>

      <!-- Sticky Navbar -->
      <header id="pl-navbar" class="sticky top-0 z-40 transition-all duration-300 border-b border-borderwarm/70 bg-alabaster/90 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <!-- Left: Mobile trigger + Nav -->
          <div class="flex items-center gap-3 lg:gap-8">
            <button id="pl-mobile-menu-btn" aria-label="Open menu" class="lg:hidden p-2 -ml-2 text-ink hover:text-terracotta transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path stroke-linecap="round" d="M3 6h18M3 12h18M3 18h12"/>
              </svg>
            </button>
            <nav class="hidden lg:flex items-center gap-7" aria-label="Main navigation">
              ${NAV_LINKS.map((l) => `
                <a href="${l.href}" class="nav-link text-xs uppercase tracking-[0.16em] font-medium ${activeKey === l.key ? 'active text-ink' : 'text-muted hover:text-ink'} transition-colors">${l.label}</a>
              `).join('')}
            </nav>
          </div>

          <!-- Center: Brand Wordmark -->
          <a href="index.html" class="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.04em] text-ink flex items-center gap-1.5 whitespace-nowrap">
            POCO<span class="text-terracotta">·</span>LOCO
          </a>

          <!-- Right: Utilities -->
          <div class="flex items-center gap-1 sm:gap-2">
            <button id="pl-search-btn" aria-label="Search catalog" class="p-2 text-ink hover:text-terracotta transition-colors" title="Search">
              <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7"/>
                <path stroke-linecap="round" d="m20 20-3.5-3.5"/>
              </svg>
            </button>
            <a href="account.html" aria-label="Account" class="p-2 text-ink hover:text-terracotta transition-colors hidden sm:inline-flex" title="Account & Orders">
              <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4"/>
                <path stroke-linecap="round" d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5"/>
              </svg>
            </a>
            <button id="pl-wishlist-btn" aria-label="Open wishlist" class="p-2 text-ink hover:text-terracotta transition-colors relative" title="Saved Items">
              <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path stroke-linejoin="round" d="M12 20.4s-7-4.5-9.2-8.7C1.1 8.4 3 4.8 6.7 4.8c2 0 3.6 1 5.3 2.8 1.7-1.8 3.3-2.8 5.3-2.8 3.7 0 5.6 3.6 3.9 6.9C19 15.9 12 20.4 12 20.4z"/>
              </svg>
              <span id="pl-wishlist-count" class="hidden absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-olive text-alabaster text-[10px] font-semibold flex items-center justify-center">0</span>
            </button>
            <button id="pl-cart-btn" aria-label="Open shopping bag" class="p-2 pr-1 sm:pr-2 text-ink hover:text-terracotta transition-colors flex items-center gap-1.5 relative" title="Shopping Bag">
              <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
                <path stroke-linejoin="round" d="M5 8h14l1 12H4L5 8z"/>
                <path stroke-linecap="round" d="M9 8V6a3 3 0 0 1 6 0v2"/>
              </svg>
              <span id="pl-cart-count" class="min-w-[18px] h-[18px] px-1 rounded-full bg-ink text-alabaster text-[10px] font-semibold flex items-center justify-center">0</span>
            </button>
          </div>
        </div>
      </header>
    `;

    if (isHome) {
      // subtle extra scroll elevation
      const nav = document.getElementById('pl-navbar');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 40) nav.classList.add('shadow-soft');
        else nav.classList.remove('shadow-soft');
      }, { passive: true });
    }
  }

  function renderFooter() {
    const footerMount = document.getElementById('pl-footer');
    if (!footerMount) return;

    footerMount.innerHTML = `
      <footer class="bg-ink text-alabaster pt-16 sm:pt-20 pb-10 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
            <!-- Brand Block -->
            <div class="md:col-span-4 space-y-5">
              <a href="index.html" class="font-display font-extrabold text-3xl tracking-[-0.04em] inline-block">
                POCO<span class="text-terracotta">·</span>LOCO
              </a>
              <p class="text-sm text-alabaster/70 leading-relaxed max-w-sm">
                A little wild. Always tailored. Contemporary small-batch silhouettes cut from heavyweight cotton, European flax linen, and matte Japanese nylon.
              </p>
              <div class="flex items-center gap-3 pt-1">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" class="w-9 h-9 border border-white/15 flex items-center justify-center text-alabaster/75 hover:border-terracotta hover:text-terracotta transition-colors text-xs font-medium">IG</a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok" class="w-9 h-9 border border-white/15 flex items-center justify-center text-alabaster/75 hover:border-terracotta hover:text-terracotta transition-colors text-xs font-medium">TT</a>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest" class="w-9 h-9 border border-white/15 flex items-center justify-center text-alabaster/75 hover:border-terracotta hover:text-terracotta transition-colors text-xs font-medium">PI</a>
                <a href="contact.html" aria-label="Email" class="w-9 h-9 border border-white/15 flex items-center justify-center text-alabaster/75 hover:border-terracotta hover:text-terracotta transition-colors text-xs font-medium">@</a>
              </div>
            </div>

            <!-- Shop Links -->
            <div class="md:col-span-2 space-y-3">
              <h4 class="text-[11px] uppercase tracking-[0.2em] text-alabaster/50 font-semibold">Shop</h4>
              <ul class="space-y-2.5 text-sm text-alabaster/80">
                <li><a href="shop.html" class="hover:text-terracotta transition-colors">All Pieces</a></li>
                <li><a href="shop.html?category=outerwear" class="hover:text-terracotta transition-colors">Outerwear</a></li>
                <li><a href="shop.html?category=tops" class="hover:text-terracotta transition-colors">Heavy Tees</a></li>
                <li><a href="shop.html?category=knitwear" class="hover:text-terracotta transition-colors">Fleece & Knits</a></li>
                <li><a href="shop.html?category=bottoms" class="hover:text-terracotta transition-colors">Trousers</a></li>
              </ul>
            </div>

            <!-- World Links -->
            <div class="md:col-span-2 space-y-3">
              <h4 class="text-[11px] uppercase tracking-[0.2em] text-alabaster/50 font-semibold">Explore</h4>
              <ul class="space-y-2.5 text-sm text-alabaster/80">
                <li><a href="lookbook.html" class="hover:text-terracotta transition-colors">Lookbook</a></li>
                <li><a href="about.html" class="hover:text-terracotta transition-colors">Our Story</a></li>
                <li><a href="account.html" class="hover:text-terracotta transition-colors">Saved & Orders</a></li>
                <li><a href="contact.html#stores" class="hover:text-terracotta transition-colors">Flagships</a></li>
                <li><a href="contact.html#faq" class="hover:text-terracotta transition-colors">FAQ & Care</a></li>
              </ul>
            </div>

            <!-- Newsletter -->
            <div class="md:col-span-4 space-y-4">
              <h4 class="text-[11px] uppercase tracking-[0.2em] text-alabaster/50 font-semibold">Club Dispatch</h4>
              <p class="text-sm text-alabaster/70 leading-relaxed">
                Early access to numbered drops, atelier notes, and <span class="text-alabaster font-medium">10% off</span> your first order with code <span class="text-terracotta font-semibold">LOCO10</span>.
              </p>
              <form id="pl-footer-newsletter" class="flex flex-col sm:flex-row gap-2">
                <input type="email" required placeholder="you@domain.com" class="flex-1 bg-white/5 border border-white/15 px-4 py-3 text-sm text-alabaster placeholder:text-alabaster/40 focus:outline-none focus:border-terracotta transition-colors" />
                <button type="submit" class="bg-terracotta hover:bg-terracotta-dark text-alabaster text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3 transition-colors whitespace-nowrap">
                  Join Club
                </button>
              </form>
              <p class="text-[11px] text-alabaster/40">No noise. Unsubscribe anytime in one click.</p>
            </div>
          </div>

          <div class="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-alabaster/50">
            <p>© <span id="pl-year">2026</span> POCO LOCO Studio. Crafted with pure HTML, CSS, JS & Tailwind.</p>
            <div class="flex flex-wrap items-center gap-5">
              <span>Madrid · Mumbai · Tokyo</span>
              <a href="contact.html" class="hover:text-alabaster transition-colors">Shipping</a>
              <a href="contact.html#faq" class="hover:text-alabaster transition-colors">Returns</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    const yr = document.getElementById('pl-year');
    if (yr) yr.textContent = new Date().getFullYear();

    const form = document.getElementById('pl-footer-newsletter');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input?.value.trim()) {
        window.PLStore.subscribeNewsletter(input.value.trim());
        input.value = '';
      }
    });
  }

  function renderOverlays() {
    if (document.getElementById('pl-overlays')) return;
    const div = document.createElement('div');
    div.id = 'pl-overlays';
    div.innerHTML = `
      <!-- Backdrop -->
      <div id="pl-backdrop" class="backdrop-fade fixed inset-0 bg-ink/55 backdrop-blur-[2px] z-50"></div>

      <!-- Mobile Navigation Drawer -->
      <aside id="pl-mobile-drawer" class="drawer-panel-left fixed top-0 left-0 bottom-0 w-[85vw] max-w-xs bg-alabaster z-[60] flex flex-col border-r border-borderwarm">
        <div class="h-16 px-5 flex items-center justify-between border-b border-borderwarm">
          <span class="font-display font-extrabold text-lg tracking-[-0.04em]">POCO<span class="text-terracotta">·</span>LOCO</span>
          <button data-close-overlays aria-label="Close menu" class="p-2 text-ink hover:text-terracotta">✕</button>
        </div>
        <nav class="p-6 flex flex-col gap-5 flex-1">
          ${NAV_LINKS.map((l) => `
            <a href="${l.href}" class="font-display text-2xl font-bold tracking-tight hover:text-terracotta transition-colors">${l.label}</a>
          `).join('')}
          <div class="mt-auto pt-6 border-t border-borderwarm space-y-3 text-sm">
            <a href="account.html" class="block text-muted hover:text-ink">Account & Order History</a>
            <a href="checkout.html" class="block text-muted hover:text-ink">Checkout</a>
            <p class="text-[11px] uppercase tracking-[0.2em] text-muted pt-2">Drop 04 · Solaris Club</p>
          </div>
        </nav>
      </aside>

      <!-- Cart Slide-Over Drawer -->
      <aside id="pl-cart-drawer" class="drawer-panel fixed top-0 right-0 bottom-0 w-full max-w-md bg-alabaster z-[60] flex flex-col border-l border-borderwarm shadow-lift">
        <div class="h-16 px-6 flex items-center justify-between border-b border-borderwarm">
          <div class="flex items-center gap-2">
            <h3 class="font-display font-bold text-lg tracking-tight">Your Bag</h3>
            <span id="pl-drawer-cart-count" class="text-xs text-muted">(0)</span>
          </div>
          <button data-close-overlays aria-label="Close bag" class="p-2 text-ink hover:text-terracotta text-lg leading-none">✕</button>
        </div>

        <!-- Free shipping progress -->
        <div class="px-6 py-3.5 bg-bone border-b border-borderwarm">
          <p id="pl-ship-progress-text" class="text-xs text-espresso mb-2"></p>
          <div class="h-1 bg-borderwarm overflow-hidden">
            <div id="pl-ship-progress-bar" class="h-full bg-terracotta transition-all duration-500" style="width: 0%"></div>
          </div>
        </div>

        <div id="pl-cart-items" class="flex-1 overflow-y-auto px-6 py-5 space-y-5"></div>

        <div class="p-6 border-t border-borderwarm bg-bone/60 space-y-4">
          <div class="flex items-center justify-between text-sm">
            <span class="text-muted">Subtotal</span>
            <span id="pl-cart-subtotal" class="font-display font-bold text-lg">$0</span>
          </div>
          <p class="text-[11px] text-muted">Taxes & promo codes (try <strong class="text-ink">LOCO10</strong>) calculated at checkout.</p>
          <div class="grid grid-cols-2 gap-2.5">
            <a href="shop.html" data-close-overlays class="text-center border border-ink text-ink hover:bg-ink hover:text-alabaster transition-colors py-3.5 text-xs uppercase tracking-[0.16em] font-semibold">
              Keep Shopping
            </a>
            <a href="checkout.html" class="text-center bg-ink text-alabaster hover:bg-terracotta transition-colors py-3.5 text-xs uppercase tracking-[0.16em] font-semibold">
              Checkout →
            </a>
          </div>
        </div>
      </aside>

      <!-- Wishlist Slide-Over Drawer -->
      <aside id="pl-wishlist-drawer" class="drawer-panel fixed top-0 right-0 bottom-0 w-full max-w-md bg-alabaster z-[60] flex flex-col border-l border-borderwarm shadow-lift">
        <div class="h-16 px-6 flex items-center justify-between border-b border-borderwarm">
          <div class="flex items-center gap-2">
            <h3 class="font-display font-bold text-lg tracking-tight">Saved Items</h3>
            <span id="pl-drawer-wish-count" class="text-xs text-muted">(0)</span>
          </div>
          <button data-close-overlays aria-label="Close wishlist" class="p-2 text-ink hover:text-terracotta text-lg leading-none">✕</button>
        </div>
        <div id="pl-wishlist-items" class="flex-1 overflow-y-auto px-6 py-5 space-y-5"></div>
        <div class="p-6 border-t border-borderwarm bg-bone/60">
          <a href="account.html#wishlist" class="block text-center bg-ink text-alabaster hover:bg-terracotta transition-colors py-3.5 text-xs uppercase tracking-[0.16em] font-semibold">
            View Saved & Orders
          </a>
        </div>
      </aside>

      <!-- Search Modal -->
      <div id="pl-search-modal" class="hidden fixed inset-x-0 top-0 z-[70] bg-alabaster border-b border-borderwarm shadow-lift">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div class="flex items-center gap-3 border-b-2 border-ink pb-3">
            <svg class="w-5 h-5 text-muted shrink-0" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m20 20-3.5-3.5"/>
            </svg>
            <input id="pl-search-input" type="text" placeholder="Search jackets, heavyweight tees, linen trousers..." class="flex-1 bg-transparent text-lg sm:text-xl font-medium focus:outline-none placeholder:text-muted/60" autocomplete="off" />
            <button data-close-overlays aria-label="Close search" class="text-xs uppercase tracking-[0.18em] text-muted hover:text-ink font-semibold px-2 py-1">ESC</button>
          </div>
          <div class="flex items-center gap-2 flex-wrap mt-4 text-xs">
            <span class="text-muted uppercase tracking-[0.14em] mr-1">Popular:</span>
            <button data-search-chip="chore" class="px-3 py-1 bg-bone hover:bg-ink hover:text-alabaster transition-colors">Chore Jacket</button>
            <button data-search-chip="tee" class="px-3 py-1 bg-bone hover:bg-ink hover:text-alabaster transition-colors">Heavy Tee</button>
            <button data-search-chip="linen" class="px-3 py-1 bg-bone hover:bg-ink hover:text-alabaster transition-colors">Linen</button>
            <button data-search-chip="hoodie" class="px-3 py-1 bg-bone hover:bg-ink hover:text-alabaster transition-colors">Hoodie</button>
            <button data-search-chip="trouser" class="px-3 py-1 bg-bone hover:bg-ink hover:text-alabaster transition-colors">Trousers</button>
          </div>
          <div id="pl-search-results" class="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[52vh] overflow-y-auto"></div>
        </div>
      </div>
    `;
    document.body.appendChild(div);
  }

  function closeAllOverlays() {
    document.getElementById('pl-backdrop')?.classList.remove('is-open');
    document.getElementById('pl-mobile-drawer')?.classList.remove('is-open');
    document.getElementById('pl-cart-drawer')?.classList.remove('is-open');
    document.getElementById('pl-wishlist-drawer')?.classList.remove('is-open');
    document.getElementById('pl-search-modal')?.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function openMobileDrawer() {
    closeAllOverlays();
    document.getElementById('pl-backdrop')?.classList.add('is-open');
    document.getElementById('pl-mobile-drawer')?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartDrawer();
    document.getElementById('pl-backdrop')?.classList.add('is-open');
    document.getElementById('pl-cart-drawer')?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function openWishlistDrawer() {
    closeAllOverlays();
    renderWishlistDrawer();
    document.getElementById('pl-backdrop')?.classList.add('is-open');
    document.getElementById('pl-wishlist-drawer')?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function openSearchModal() {
    closeAllOverlays();
    document.getElementById('pl-backdrop')?.classList.add('is-open');
    const modal = document.getElementById('pl-search-modal');
    modal?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const input = document.getElementById('pl-search-input');
    renderSearchResults('');
    setTimeout(() => input?.focus(), 60);
  }

  function updateBadges() {
    const cartCount = window.PLStore.getCartCount();
    const wishCount = window.PLStore.getWishlist().length;

    const cartBadge = document.getElementById('pl-cart-count');
    if (cartBadge) cartBadge.textContent = cartCount;

    const drawerCartCount = document.getElementById('pl-drawer-cart-count');
    if (drawerCartCount) drawerCartCount.textContent = `(${cartCount})`;

    const wishBadge = document.getElementById('pl-wishlist-count');
    if (wishBadge) {
      wishBadge.textContent = wishCount;
      wishBadge.classList.toggle('hidden', wishCount === 0);
    }

    const drawerWishCount = document.getElementById('pl-drawer-wish-count');
    if (drawerWishCount) drawerWishCount.textContent = `(${wishCount})`;

    // Sync wishlist heart states across cards
    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-toggle');
      const active = window.PLStore.isWishlisted(id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const svg = btn.querySelector('svg');
      if (svg) {
        svg.setAttribute('fill', active ? '#C84B31' : 'none');
        svg.setAttribute('stroke', active ? '#C84B31' : 'currentColor');
      }
    });
  }

  function renderCartDrawer() {
    const listEl = document.getElementById('pl-cart-items');
    const subEl = document.getElementById('pl-cart-subtotal');
    const progressText = document.getElementById('pl-ship-progress-text');
    const progressBar = document.getElementById('pl-ship-progress-bar');
    if (!listEl) return;

    const cart = window.PLStore.getCart();
    const subtotal = window.PLStore.getCartSubtotal();

    if (subEl) subEl.textContent = window.PLStore.formatMoney(subtotal);

    const remaining = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (progressText) {
      progressText.innerHTML = remaining > 0
        ? `Add <strong>${window.PLStore.formatMoney(remaining)}</strong> more for <strong>free shipping</strong>`
        : `You've unlocked <strong>free worldwide shipping</strong>.`;
    }

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-16">
          <p class="font-display font-bold text-xl mb-2">Your bag is empty</p>
          <p class="text-sm text-muted max-w-xs mb-6">Explore Drop 04 · Solaris Club heavyweight tees, linen layers, and pleated trousers.</p>
          <a href="shop.html" class="bg-ink text-alabaster hover:bg-terracotta transition-colors px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold">Shop New Drop</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = cart.map((item) => `
      <div class="flex gap-4 pb-5 border-b border-borderwarm/70 last:border-b-0">
        <a href="product.html?id=${item.id}" class="w-20 h-24 bg-bone shrink-0 overflow-hidden">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
        </a>
        <div class="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div class="flex items-start justify-between gap-2">
              <a href="product.html?id=${item.id}" class="font-medium text-sm text-ink hover:text-terracotta leading-snug line-clamp-1">${item.name}</a>
              <button data-cart-remove="${item.key}" aria-label="Remove item" class="text-muted hover:text-terracotta text-xs shrink-0">✕</button>
            </div>
            <p class="text-xs text-muted mt-0.5">${item.color} · Size ${item.size}</p>
          </div>
          <div class="flex items-center justify-between mt-3">
            <div class="inline-flex items-center border border-borderwarm bg-alabaster">
              <button data-cart-qty="${item.key}" data-delta="-1" class="w-7 h-7 flex items-center justify-center text-sm hover:bg-bone">−</button>
              <span class="w-7 text-center text-xs font-medium">${item.qty}</span>
              <button data-cart-qty="${item.key}" data-delta="1" class="w-7 h-7 flex items-center justify-center text-sm hover:bg-bone">+</button>
            </div>
            <span class="text-sm font-semibold">${window.PLStore.formatMoney(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-cart-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.PLStore.updateCartQty(btn.getAttribute('data-cart-qty'), Number(btn.getAttribute('data-delta')));
      });
    });
    listEl.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.PLStore.removeFromCart(btn.getAttribute('data-cart-remove'));
      });
    });
  }

  function renderWishlistDrawer() {
    const listEl = document.getElementById('pl-wishlist-items');
    if (!listEl) return;
    const ids = window.PLStore.getWishlist();
    const products = ids.map((id) => window.PLStore.getProduct(id)).filter(Boolean);

    if (products.length === 0) {
      listEl.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-16">
          <p class="font-display font-bold text-xl mb-2">No saved pieces yet</p>
          <p class="text-sm text-muted max-w-xs mb-6">Tap the heart on any garment to build your seasonal shortlist.</p>
          <a href="shop.html" class="bg-ink text-alabaster hover:bg-terracotta transition-colors px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold">Browse Catalog</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = products.map((p) => `
      <div class="flex gap-4 pb-5 border-b border-borderwarm/70 last:border-b-0">
        <a href="product.html?id=${p.id}" class="w-20 h-24 bg-bone shrink-0 overflow-hidden">
          <img src="${p.images[0]}" alt="${p.name}" class="w-full h-full object-cover" />
        </a>
        <div class="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div class="flex items-start justify-between gap-2">
              <a href="product.html?id=${p.id}" class="font-medium text-sm text-ink hover:text-terracotta line-clamp-1">${p.name}</a>
              <button data-wish-rm="${p.id}" aria-label="Remove saved" class="text-muted hover:text-terracotta text-xs">✕</button>
            </div>
            <p class="text-sm font-semibold mt-1">${window.PLStore.formatMoney(p.price)}</p>
          </div>
          <button data-wish-add="${p.id}" class="self-start text-[11px] uppercase tracking-[0.16em] font-semibold border-b border-ink pb-0.5 hover:text-terracotta hover:border-terracotta transition-colors">
            Move to Bag +
          </button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-wish-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.PLStore.toggleWishlist(btn.getAttribute('data-wish-rm'));
        renderWishlistDrawer();
      });
    });
    listEl.querySelectorAll('[data-wish-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-wish-add');
        window.PLStore.addToCart(id, null, null, 1, true);
      });
    });
  }

  function renderSearchResults(query) {
    const container = document.getElementById('pl-search-results');
    if (!container) return;
    const q = query.trim().toLowerCase();
    const matches = (window.PL_PRODUCTS || []).filter((p) => {
      if (!q) return p.isFeatured;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
      );
    }).slice(0, 6);

    if (matches.length === 0) {
      container.innerHTML = `<div class="col-span-full py-10 text-center text-sm text-muted">No pieces found for "<strong>${q}</strong>". Try "jacket", "linen", or "hoodie".</div>`;
      return;
    }

    container.innerHTML = matches.map((p) => `
      <a href="product.html?id=${p.id}" class="flex gap-3 p-2.5 bg-bone/50 hover:bg-bone transition-colors group">
        <img src="${p.images[0]}" alt="${p.name}" class="w-16 h-20 object-cover shrink-0 bg-bone" />
        <div class="min-w-0 flex flex-col justify-center">
          <p class="text-[10px] uppercase tracking-[0.16em] text-muted">${p.category}</p>
          <p class="text-sm font-medium text-ink group-hover:text-terracotta line-clamp-1">${p.name}</p>
          <p class="text-sm font-semibold mt-0.5">${window.PLStore.formatMoney(p.price)}</p>
        </div>
      </a>
    `).join('');
  }

  // Reusable Product Card HTML
  function productCardHTML(product, extraClass = '') {
    const wish = window.PLStore.isWishlisted(product.id);
    const badgeColor =
      product.badge === 'Sale' ? 'bg-terracotta text-alabaster'
      : product.badge === 'Limited' ? 'bg-ink text-alabaster'
      : product.badge === 'Best Seller' ? 'bg-olive text-alabaster'
      : 'bg-alabaster text-ink border border-borderwarm';

    return `
      <article class="product-card group flex flex-col ${extraClass}">
        <div class="relative aspect-[3/4] bg-bone overflow-hidden mb-3.5">
          <a href="product.html?id=${product.id}" class="block w-full h-full">
            <img src="${product.images[0]}" alt="${product.name}" loading="lazy" class="product-img w-full h-full object-cover object-top" />
          </a>

          ${product.badge ? `<span class="absolute top-3 left-3 text-[10px] uppercase tracking-[0.18em] font-semibold px-2.5 py-1 ${badgeColor}">${product.badge}</span>` : ''}

          <button type="button" data-wishlist-toggle="${product.id}" aria-label="Save ${product.name}" aria-pressed="${wish}" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-alabaster/90 backdrop-blur-sm flex items-center justify-center text-ink hover:bg-alabaster transition-colors shadow-sm">
            <svg class="w-4 h-4" fill="${wish ? '#C84B31' : 'none'}" stroke="${wish ? '#C84B31' : 'currentColor'}" stroke-width="1.6" viewBox="0 0 24 24">
              <path stroke-linejoin="round" d="M12 20.4s-7-4.5-9.2-8.7C1.1 8.4 3 4.8 6.7 4.8c2 0 3.6 1 5.3 2.8 1.7-1.8 3.3-2.8 5.3-2.8 3.7 0 5.6 3.6 3.9 6.9C19 15.9 12 20.4 12 20.4z"/>
            </svg>
          </button>

          <!-- Quick Add Size Bar -->
          <div class="quick-add-bar absolute inset-x-0 bottom-0 bg-alabaster/95 backdrop-blur-md border-t border-borderwarm p-2.5">
            <p class="text-[10px] uppercase tracking-[0.16em] text-muted text-center mb-1.5 font-medium">Quick Add Size</p>
            <div class="flex items-center justify-center gap-1">
              ${product.sizes.map((sz) => `
                <button type="button" data-quick-add="${product.id}" data-size="${sz}" class="flex-1 py-1.5 text-[11px] font-semibold border border-borderwarm hover:bg-ink hover:text-alabaster hover:border-ink transition-colors">${sz}</button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <a href="product.html?id=${product.id}" class="text-sm font-medium text-ink hover:text-terracotta transition-colors line-clamp-1">${product.name}</a>
            <div class="flex items-center gap-1.5 mt-1.5">
              ${product.colors.slice(0, 3).map((c) => `
                <span class="w-2.5 h-2.5 rounded-full border border-ink/20" style="background-color:${c.hex}" title="${c.name}"></span>
              `).join('')}
              <span class="text-[11px] text-muted ml-0.5 capitalize">${product.category}</span>
            </div>
          </div>
          <div class="text-right shrink-0">
            <p class="text-sm font-semibold text-ink">${window.PLStore.formatMoney(product.price)}</p>
            ${product.compareAt ? `<p class="text-[11px] text-muted line-through">${window.PLStore.formatMoney(product.compareAt)}</p>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function bindGlobalCardEvents(root = document) {
    root.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.PLStore.toggleWishlist(btn.getAttribute('data-wishlist-toggle'));
      });
    });

    root.querySelectorAll('[data-quick-add]').forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.PLStore.addToCart(
          btn.getAttribute('data-quick-add'),
          btn.getAttribute('data-size'),
          null,
          1,
          true
        );
      });
    });
  }

  function initRevealObserver() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  function init() {
    document.body.classList.add('grain-overlay');
    renderHeader();
    renderFooter();
    renderOverlays();

    document.getElementById('pl-mobile-menu-btn')?.addEventListener('click', openMobileDrawer);
    document.getElementById('pl-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('pl-wishlist-btn')?.addEventListener('click', openWishlistDrawer);
    document.getElementById('pl-search-btn')?.addEventListener('click', openSearchModal);
    document.getElementById('pl-backdrop')?.addEventListener('click', closeAllOverlays);

    document.querySelectorAll('[data-close-overlays]').forEach((btn) => {
      btn.addEventListener('click', closeAllOverlays);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    const searchInput = document.getElementById('pl-search-input');
    searchInput?.addEventListener('input', (e) => renderSearchResults(e.target.value));
    document.querySelectorAll('[data-search-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const val = chip.getAttribute('data-search-chip');
        if (searchInput) {
          searchInput.value = val;
          renderSearchResults(val);
        }
      });
    });

    window.addEventListener('pl:cart-updated', () => {
      updateBadges();
      renderCartDrawer();
    });
    window.addEventListener('pl:wishlist-updated', () => {
      updateBadges();
    });

    updateBadges();
    bindGlobalCardEvents(document);
    initRevealObserver();
  }

  window.PLLayout = {
    openCartDrawer,
    openWishlistDrawer,
    openSearchModal,
    closeAllOverlays,
    productCardHTML,
    bindGlobalCardEvents,
    initRevealObserver,
    updateBadges,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
