// Hardcoded array of Pet Products equipped with placeholder images
const products = [
  {
    id: 1,
    title: "Premium Dry Dog Food - Natural Chicken and Rice Recipe, 30 lbs",
    price: "45.99",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500&q=80",
    rating: 4.8,
    reviews: 12453
  },
  {
    id: 2,
    title: "Multi-Level Cat Scratcher Tree with Sisal Rope and Plush Resting Areas",
    price: "65.50",
    image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=500&q=80",
    rating: 4.5,
    reviews: 3210
  },
  {
    id: 3,
    title: "Elegant Large Metallic Bird Cage with Perches and Food Bowls",
    price: "89.99",
    image: "https://images.unsplash.com/photo-1550853024-fae8cd4be47f?w=500&q=80",
    rating: 4.2,
    reviews: 845
  },
  {
    id: 4,
    title: "Durable Colorful Braided Rope Chew Toy for Large Dogs",
    price: "12.99",
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=500&q=80",
    rating: 4.6,
    reviews: 5120
  }
];

let cartCount = 0;

// Render products inside the grid container
function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating">
                ${getStars(product.rating)}
                <span class="count">${product.reviews.toLocaleString()}</span>
            </div>
            <div class="product-price">
                <span class="currency">$</span>${product.price.split('.')[0]}<span class="currency">${product.price.split('.')[1]}</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart()"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
        </div>
    `).join('');
}

// Helper to inject FontAwesome star icons
function getStars(rating) {
  let starsHtml = '';
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    starsHtml += '<i class="fa-solid fa-star"></i>';
  }
  if (hasHalfStar) {
    starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
  }
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    starsHtml += '<i class="fa-regular fa-star"></i>';
  }
  return starsHtml;
}

// Simulate Add to Cart logic & proceed to checkout popup
function addToCart() {
  cartCount++;
  document.querySelector('.cart-count').textContent = cartCount;

  // As it is a demo, immediately offer a redirect
  setTimeout(() => {
    const confirmAdd = confirm("Item added successfully! Would you like to proceed to simulated checkout?");
    if (confirmAdd) {
      window.location.href = "/success"; // Send them to the success route
    }
  }, 200);
}

// Run render when DOM finishes loading
document.addEventListener('DOMContentLoaded', renderProducts);
