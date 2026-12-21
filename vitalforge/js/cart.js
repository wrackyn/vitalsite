const Cart = {
  key: 'vitalforge_demo_cart',

  get() {
    try {
      return JSON.parse(localStorage.getItem(this.key) || '[]');
    } catch {
      return [];
    }
  },

  save(items) {
    localStorage.setItem(this.key, JSON.stringify(items));
    this.updateUI();
  },

  add(productId, qty = 1) {
    const items = this.get();
    const existing = items.find(i => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ id: productId, qty });
    }
    this.save(items);
    this.triggerBadgeBounce();
  },

  remove(productId) {
    const items = this.get().filter(i => i.id !== productId);
    this.save(items);
  },

  updateQty(productId, qty) {
    const items = this.get();
    const item = items.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.save(items);
    }
  },

  clear() {
    localStorage.removeItem(this.key);
    this.updateUI();
  },

  getCount() {
    return this.get().reduce((sum, i) => sum + i.qty, 0);
  },

  getTotal() {
    return this.get().reduce((sum, i) => {
      const p = products.find(pr => pr.id === i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  },

  updateUI() {
    const count = this.getCount();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      if (count > 0) {
        el.classList.add('visible');
      } else {
        el.classList.remove('visible');
      }
    });
  },

  triggerBadgeBounce() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.classList.remove('bounce');
      void el.offsetWidth; // reflow
      el.classList.add('bounce');
    });
  }
};

document.addEventListener('DOMContentLoaded', () => Cart.updateUI());
