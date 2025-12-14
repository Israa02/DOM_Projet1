document.addEventListener('DOMContentLoaded', function () {
  const totalEl = document.querySelector('.total');

  function parsePrice(text) {
    // expects format like "100 $" or "20 $"
    return parseFloat(text.replace('$', '').trim()) || 0;
  }

  function updateTotal() {
    const productWrappers = document.querySelectorAll('.list-products > .card-body');
    let total = 0;
    productWrappers.forEach((product) => {
      const priceEl = product.querySelector('.unit-price');
      const quantityEl = product.querySelector('.quantity');
      if (!priceEl || !quantityEl) return;
      const unit = parsePrice(priceEl.textContent);
      const qty = parseInt(quantityEl.textContent) || 0;
      total += unit * qty;
    });
    totalEl.textContent = ` ${total} $ `;
  }

  function setupProduct(product) {
    const plus = product.querySelector('.fa-plus-circle');
    const minus = product.querySelector('.fa-minus-circle');
    const trash = product.querySelector('.fa-trash-alt');
    const heart = product.querySelector('.fa-heart');
    const quantityEl = product.querySelector('.quantity');

    if (plus) {
      plus.addEventListener('click', () => {
        const qty = parseInt(quantityEl.textContent) || 0;
        quantityEl.textContent = qty + 1;
        updateTotal();
      });
    }

    if (minus) {
      minus.addEventListener('click', () => {
        const qty = parseInt(quantityEl.textContent) || 0;
        if (qty > 0) {
          quantityEl.textContent = qty - 1;
          updateTotal();
        }
      });
    }

    if (trash) {
      trash.addEventListener('click', () => {
        // remove the whole product wrapper
        product.remove();
        updateTotal();
      });
    }

    if (heart) {
      heart.addEventListener('click', () => {
        heart.classList.toggle('liked');
      });
    }
  }

  // initialize
  const products = document.querySelectorAll('.list-products > .card-body');
  products.forEach((p) => setupProduct(p));

  // compute initial total
  updateTotal();
});
