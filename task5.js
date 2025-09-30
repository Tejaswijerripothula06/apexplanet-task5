document.addEventListener('DOMContentLoaded', () => {
  const products = [
    { id: 1, name: 'head phones', price: 50.00, img: 'https://tse2.mm.bing.net/th/id/OIP.p4SB4H5KfF26Q9K94SZUNAHaFz?pid=Api&P=0&h=180' },
    { id: 2, name: 'collage bag', price: 79.00, img: 'https://tse1.mm.bing.net/th/id/OIP.TiE5JQ-uyepAtBPXiAsq6wHaHa?pid=Api&P=0&h=180' },
    { id: 3, name: 'smart phone', price: 100.99, img: 'https://tse1.mm.bing.net/th/id/OIP.y-WGb6wDHAl40H6tiwXBPQHaE7?pid=Api&P=0&h=180' },
    { id: 4, name: 'smartwatch', price: 49.99, img: 'https://www.bhphotovideo.com/images/images2500x2500/apple_mj3t2ll_a_watch_sport_smartwatch_42mm_1187199.jpg' },
    { id: 5, name: 'whashingmachine', price: 200.00, img: 'https://www.lg.com/in/images/washing-machines/md07540887/gallery/FHM1408BDL-Washing-Machines-Right-View-MZ-04-v1.jpg' },
    { id: 6, name: 'fridge', price: 190.00, img: 'https://mobileimages.lowes.com/productimages/d559af09-9108-4336-ba7d-682a6ada2b78/15368493.jpg' },
    { id: 7, name: 'mixy', price: 60.99, img: 'https://m.media-amazon.com/images/I/71772S6CW-L._SL1500_.jpg' },
    { id: 8, name: 'ricecooker', price: 50.00, img: 'https://m.media-amazon.com/images/I/71qriwT+pQL._AC_SL1500_.jpg' },
    { id: 9, name: 'handbag', price: 69.00, img: 'https://tse3.mm.bing.net/th/id/OIP.k-roWmGhy8B0hXqeMCggzgHaHo?pid=Api&P=0&h=180' },

  ];



  const productList = document.querySelector('.product-list');
  const cartItemsDiv = document.getElementById('cart-items');
  const cartCountSpan = document.getElementById('cart-count');

  let cart = [];

  function updateCartDisplay() {
    cartCountSpan.textContent = cart.length;
    if (cart.length === 0) {
      cartItemsDiv.textContent = 'No items in cart.';
      return;
    }
    cartItemsDiv.innerHTML = '';
    cart.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.textContent = `${item.name} - $${item.price.toFixed(2)}`;
      cartItemsDiv.appendChild(itemEl);
    });
  }

  products.forEach(product => {
    const productEl = document.createElement('div');
    productEl.className = 'product';
    productEl.innerHTML = `
      <img src="${product.img}" alt="${product.name}" loading="lazy" />
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button class="add-to-cart">Add to Cart</button>
    `;
    const addButton = productEl.querySelector('.add-to-cart');
    addButton.addEventListener('click', () => {
      cart.push(product);
      updateCartDisplay();
    });
    productList.appendChild(productEl);
  });

  updateCartDisplay();
});
