function createProductCard(p, index = 0) {
  return `
    <article class="product-card" data-delay="${index}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-badge">Demo</span>
      </div>
      <div class="product-info">
        <div class="product-category">${getCategoryLabel(p.category)}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">${formatPrice(p.price)}</div>
        <div class="product-actions">
          <a href="product.html?id=${p.id}" class="btn btn-outline btn-sm">Ver detalhes</a>
          <button class="btn btn-primary btn-sm add-to-cart" data-id="${p.id}">Adicionar</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(list, containerId = 'products-grid') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = list.map((p, i) => createProductCard(p, i)).join('');

  // Bind add to cart buttons with animation feedback
  container.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function () {
      const id = parseInt(this.dataset.id);
      Cart.add(id);
      this.classList.add('added');
      setTimeout(() => this.classList.remove('added'), 700);
    });
  });

  // Trigger entrance animations with stagger
  requestAnimationFrame(() => {
    const cards = container.querySelectorAll('.product-card');
    cards.forEach((card, i) => {
      setTimeout(() => {
        card.classList.add('visible');
      }, 80 * i);
    });
  });
}

function initShopFilters() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  renderProducts(products);

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
      renderProducts(filtered);
    });
  });

  const search = document.getElementById('search-input');
  if (search) {
    search.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        getCategoryLabel(p.category).toLowerCase().includes(q)
      );
      renderProducts(filtered);
    });
  }
}
