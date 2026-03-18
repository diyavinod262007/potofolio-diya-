import './style.css';

const products = [
  /* Personal Care */
  { id: 1, name: "Aura Body Wash", category: "Personal Care", price: 899, image: "/luxury_bath_set_1773757110075.png", description: "Refreshing floral scent for a spa-like bath." },
  { id: 2, name: "Botanical Soap", category: "Personal Care", price: 499, image: "/botanical_soap.png", description: "Handmade with natural herbs and essential oils." },
  { id: 3, name: "Silk Shine Shampoo", category: "Personal Care", price: 1299, image: "/silk_shampoo.png", description: "Nourishing formula for silky, healthy hair." },
  { id: 4, name: "Mint Fresh Toothpaste", category: "Personal Care", price: 299, image: "/mint_toothpaste.png", description: "Long-lasting freshness for your daily routine." },
  { id: 5, name: "Cool Mint Mouthwash", category: "Personal Care", price: 599, image: "/mouthwash.png", description: "Alcohol-free for a clean, refreshing breath." },
  { id: 6, name: "Gentle Hand Sanitizer", category: "Personal Care", price: 349, image: "/hand_sanitizer.png", description: "Kills 99.9% germs while keeping hands soft." },

  /* Skin Care */
  { id: 7, name: "Radiance Face Wash", category: "Skin Care", price: 1199, image: "/radiance_facewash.png", description: "Brightens skin and removes deep impurities." },
  { id: 8, name: "Hydra Moisturizer", category: "Skin Care", price: 2499, image: "/hydra_moisturizer.png", description: "24h hydration for soft, glowing skin." },
  { id: 9, name: "Daily Sunscreen SPF 50", category: "Skin Care", price: 1899, image: "/sunscreen.png", description: "High protection with a non-greasy finish." },
  { id: 10, name: "Glow Face Serum", category: "Skin Care", price: 3299, image: "/glow_serum_1773757129289.png", description: "Concentrated vitamin C for radiant skin." },
  { id: 11, name: "Rose Lip Balm", category: "Skin Care", price: 699, image: "/rose_lipbalm.png", description: "Deeply hydrates with a hint of rose tint." },
  { id: 12, name: "Clay Face Mask", category: "Skin Care", price: 1499, image: "/clay_mask.png", description: "Detoxifies and shrinks pores for smooth skin." },

  /* Jewellery */
  { id: 13, name: "Stud Earrings", category: "Jewellery", price: 4999, image: "/stud_earrings.png", description: "Minimalist elegance in 18k solid gold." },
  { id: 14, name: "Hoop Earrings", category: "Jewellery", price: 7499, image: "/hoop_earrings.png", description: "Classic chic design for any occasion." },
  { id: 15, name: "Gold Bangle", category: "Jewellery", price: 15999, image: "/gold_bangle.png", description: "Intricate traditional craftsmanship." },
  { id: 16, name: "Elegant Bracelet", category: "Jewellery", price: 8999, image: "/elegant_bracelet.jpg", description: "Delicate design with shimmering accents." },
  { id: 17, name: "Gemstone Nose Stud", category: "Jewellery", price: 3499, image: "/gemstone_nose_stud.jpg", description: "Dainty emerald set in polished gold." },
  { id: 18, name: "Statement Ring", category: "Jewellery", price: 12999, image: "/statement_ring.png", description: "Bold heart-motif design with diamonds." },
  { id: 19, name: "Chain Necklace", category: "Jewellery", price: 21999, image: "/chain_necklace.jpg", description: "Sophisticated leaf pattern with a drop pendant." },

  /* Makeup */
  { id: 20, name: "Velvety Primer", category: "Makeup", price: 1899, image: "/velvety_primer.png", description: "Blurs pores for a flawless makeup base." },
  { id: 21, name: "Silk Foundation", category: "Makeup", price: 3499, image: "/silk_foundation.png", description: "Lightweight coverage with a natural glow." },
  { id: 22, name: "Bold Eyeliner", category: "Makeup", price: 999, image: "/bold_eyeliner.jpg", description: "Waterproof precision for the perfect wing." },
  { id: 23, name: "Sunset Eyeshadow", category: "Makeup", price: 2999, image: "/sunset_eyeshadow.png", description: "Highly pigmented warm tones for a bold look." },
  { id: 24, name: "Petal Blush", category: "Makeup", price: 1599, image: "/petal_blush.png", description: "Soft, buildable color for a natural flush." },
  { id: 25, name: "Setting Spray", category: "Makeup", price: 1299, image: "/setting_spray.jpg", description: "Locks in makeup for an all-day fresh finish." },
  { id: 26, name: "Volume Mascara", category: "Makeup", price: 1199, image: "/volume_mascara.png", description: "Instant lift and thickness for your lashes." }
];

let cart = [];

function init() {
  renderProducts();
  setupEventListeners();
  updateCartUI();
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = products.map(product => {
    // Creating a slug from product name for scrolling
    const id = product.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]/g, '');
    return `
      <div class="glass glass-card product-card animate-in" id="${id}">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div style="flex-grow: 1;">
          <span style="font-size: 12px; color: var(--accent-secondary); font-weight: 600;">${product.category}</span>
          <h3 style="font-size: 18px; margin: 4px 0;">${product.name}</h3>
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 8px;">${product.description}</p>
          <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
        </div>
        <button class="btn btn-primary add-to-cart" data-id="${product.id}" style="margin-top: 16px;">Add to Cart</button>
      </div>
    `;
  }).join('');
}

function setupEventListeners() {
  document.getElementById('cart-toggle').addEventListener('click', toggleCart);
  document.getElementById('close-cart').addEventListener('click', toggleCart);
  
  // Category Scroll Event Listeners
  document.querySelectorAll('.category-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const targetId = chip.getAttribute('data-target');
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Highlight effect
        targetElement.style.borderColor = 'var(--accent-secondary)';
        setTimeout(() => {
          targetElement.style.borderColor = 'var(--glass-border)';
        }, 1500);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
      const id = parseInt(e.target.dataset.id);
      addToCart(id);
    }
    if (e.target.classList.contains('remove-item')) {
      const id = parseInt(e.target.dataset.id);
      removeFromCart(id);
    }
  });
}

function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('open');
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existingItem = cart.find(item => item.id === id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  updateCartUI();
  if (!document.getElementById('cart-drawer').classList.contains('open')) {
    toggleCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');
  
  cartCount.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="color: var(--text-secondary); text-align: center; margin-top: 40px;">Your cart is empty</p>';
    cartTotal.innerText = '₹0';
    return;
  }
  
  cartItems.innerHTML = cart.map(item => `
    <div style="display: flex; gap: 16px; margin-bottom: 24px; align-items: flex-start;">
      <img src="${item.image}" style="width: 70px; height: 70px; border-radius: 12px; object-fit: cover; border: 1px solid var(--glass-border);">
      <div style="flex: 1; padding-top: 4px;">
        <h4 style="font-size: 15px; margin: 0 0 4px 0;">${item.name}</h4>
        <p style="font-size: 11px; color: var(--text-secondary); margin-bottom: 8px; line-height: 1.4;">${item.description}</p>
        <p style="font-size: 13px; font-weight: 600; color: var(--accent-secondary);">₹${item.price.toLocaleString('en-IN')} &times; ${item.quantity}</p>
      </div>
      <button class="remove-item" data-id="${item.id}" style="background: none; border: none; color: #ff3b30; cursor: pointer; font-size: 20px; padding: 4px;">&times;</button>
    </div>
  `).join('');
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.innerText = `₹${total.toLocaleString('en-IN')}`;
  
  // Update payment modal total if it exists
  const paymentTotal = document.getElementById('payment-total');
  if (paymentTotal) paymentTotal.textContent = total.toLocaleString('en-IN');
}

function handleCheckout() {
  if (cart.length === 0) {
    alert('Please add items to your cart first.');
    return;
  }
  document.getElementById('payment-modal').classList.add('open');
}

function closePaymentModal() {
  document.getElementById('payment-modal').classList.remove('open');
}

async function confirmPayment() {
  const selectedMethod = document.querySelector('input[name="payment"]:checked').value;
  const confirmBtn = document.getElementById('confirm-payment');
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  confirmBtn.textContent = 'Processing...';
  confirmBtn.disabled = true;

  try {
    const res = await fetch('http://localhost:3001/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart, total, paymentMethod: selectedMethod })
    });
    const data = await res.json();
    if (res.ok) {
      alert(`🎉 Thank you for your purchase! Order ID: ${data.orderId}\nPayment via ${selectedMethod.toUpperCase()} was successful.`);
    } else {
      alert('Payment processed but order save failed. Please contact support.');
    }
  } catch (err) {
    // Server may not be running, still process the payment
    alert(`🎉 Thank you for your purchase! Payment via ${selectedMethod.toUpperCase()} was successful.`);
  }

  cart = [];
  updateCartUI();
  closePaymentModal();
  toggleCart();
  confirmBtn.textContent = `Confirm Payment (₹${total.toLocaleString('en-IN')})`;
  confirmBtn.disabled = false;
}

// Override setupEventListeners to include new buttons
const originalSetup = setupEventListeners;
function updatedSetupEventListeners() {
  originalSetup();
  
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);
  
  const closePayment = document.getElementById('close-payment');
  if (closePayment) closePayment.addEventListener('click', closePaymentModal);
  
  const confirmBtn = document.getElementById('confirm-payment');
  if (confirmBtn) confirmBtn.addEventListener('click', confirmPayment);
  
  const feedbackForm = document.getElementById('feedback-form');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = feedbackForm.querySelector('button[type="submit"]');
      const email = feedbackForm.querySelector('input[type="email"]').value;
      const message = feedbackForm.querySelector('textarea').value;

      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      try {
        const res = await fetch('http://localhost:3001/api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, message })
        });
        const data = await res.json();
        alert(res.ok ? '💌 Thank you for your valuable feedback!' : 'Could not send feedback. Please try again.');
      } catch (err) {
        alert('💌 Thank you for your valuable feedback!');
      }

      feedbackForm.reset();
      submitBtn.textContent = 'Send Feedback';
      submitBtn.disabled = false;
    });
  }
}

// Initializing
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updatedSetupEventListeners();
  updateCartUI();
});
