document.addEventListener('DOMContentLoaded', () => {
  // ----- Mobile menu -----
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // ----- Navbar scroll effect -----
  const navbar = document.querySelector('.navbar');
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Scroll progress
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  });

  // ----- Demo checkout modal -----
  const modal = document.getElementById('demo-modal');
  if (modal) {
    document.querySelectorAll('[data-checkout]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('active');
      });
    });
    modal.querySelector('.modal-close')?.addEventListener('click', () => {
      modal.classList.remove('active');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }

  // ----- Intersection Observer for reveal animations -----
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: unobserve after reveal for performance
        // revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements with reveal classes
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .section-header').forEach(el => {
    revealObserver.observe(el);
  });

  // Observe category cards and product cards that are already in DOM
  document.querySelectorAll('.category-card, .product-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
    revealObserver.observe(el);
  });

  // ----- Init shop filters -----
  if (typeof initShopFilters === 'function') {
    initShopFilters();
  }

  // ----- Product detail page -----
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  if (productId && document.getElementById('product-detail')) {
    const p = products.find(pr => pr.id === productId);
    if (p) {
      const nameEl = document.getElementById('pd-name');
      const catEl = document.getElementById('pd-category');
      const priceEl = document.getElementById('pd-price');
      const descEl = document.getElementById('pd-desc');
      const imgEl = document.getElementById('pd-image');

      if (nameEl) nameEl.textContent = p.name;
      if (catEl) catEl.textContent = getCategoryLabel(p.category);
      if (priceEl) priceEl.textContent = formatPrice(p.price);
      if (descEl) descEl.textContent = p.description;
      if (imgEl) {
        imgEl.src = p.image;
        imgEl.alt = p.name;
      }

      // Related products
      const related = products.filter(pr => pr.category === p.category && pr.id !== p.id).slice(0, 4);
      if (related.length && document.getElementById('related-grid')) {
        renderProducts(related, 'related-grid');
      }
    }
  }

  // ----- Cart page -----
  if (document.getElementById('cart-items')) {
    renderCartPage();
  }

  // ----- Category page product filtering -----
  const categoryPage = document.body.dataset.category;
  if (categoryPage && document.getElementById('products-grid')) {
    const filtered = products.filter(p => p.category === categoryPage);
    renderProducts(filtered);
  }

  // ----- Featured products on homepage -----
  if (document.getElementById('featured-grid')) {
    renderProducts(products.slice(0, 4), 'featured-grid');
  }
});

function renderCartPage() {
  const items = Cart.get();
  const tbody = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!tbody) return;

  if (items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center;padding:3.5rem 1rem;color:var(--silver)">
          O carrinho de demonstração está vazio.
        </td>
      </tr>`;
    if (totalEl) totalEl.textContent = '0,00 €';
    return;
  }

  tbody.innerHTML = items.map(item => {
    const p = products.find(pr => pr.id === item.id);
    if (!p) return '';
    return `
      <tr>
        <td>
          <div class="cart-item-info">
            <img src="${p.image}" alt="${p.name}">
            <div>
              <strong>${p.name}</strong><br>
              <small style="color:var(--silver)">${getCategoryLabel(p.category)}</small>
            </div>
          </div>
        </td>
        <td>${formatPrice(p.price)}</td>
        <td>
          <div class="qty-selector">
            <button onclick="Cart.updateQty(${p.id}, ${item.qty - 1}); renderCartPage()">−</button>
            <span>${item.qty}</span>
            <button onclick="Cart.updateQty(${p.id}, ${item.qty + 1}); renderCartPage()">+</button>
          </div>
        </td>
        <td>
          ${formatPrice(p.price * item.qty)}
          <button style="margin-left:1rem;background:none;border:none;color:var(--silver);cursor:pointer;font-size:0.85rem"
            onclick="Cart.remove(${p.id}); renderCartPage()">Remover</button>
        </td>
      </tr>
    `;
  }).join('');

  if (totalEl) totalEl.textContent = formatPrice(Cart.getTotal());
}

// Expose for inline handlers
window.renderCartPage = renderCartPage;
window.Cart = Cart;
