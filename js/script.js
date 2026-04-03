// E-commerce Website JavaScript - Full Feature Implementation

// ============================================
// PRODUCT TABS FUNCTIONALITY
// ============================================
function initializeProductTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            const content = document.getElementById(tabId + '-tab');
            if (content) {
                content.classList.add('active');
            }
        });
    });
}

// ============================================
// CART FUNCTIONALITY
// ============================================
class CartManager {
    constructor() {
        this.cartItems = [
            { id: 1, name: 'Samsung Galaxy S23 Ultra Smartphone', price: 999.50, quantity: 1, image: 'assets/images/tech/6.png' },
            { id: 2, name: 'Apple iPhone 14 Pro Max Smartphone', price: 1199.50, quantity: 1, image: 'assets/images/tech/8.png' }
        ];
    }

    updateQuantity(itemId, quantity) {
        const item = this.cartItems.find(i => i.id === itemId);
        if (item && quantity > 0) {
            item.quantity = parseInt(quantity);
            this.updateCartDisplay();
        }
    }

    removeItem(itemId) {
        this.cartItems = this.cartItems.filter(i => i.id !== itemId);
        this.updateCartDisplay();
    }

    toggleItem(itemId) {
        const checkboxes = document.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(cb => {
            if (cb.dataset.itemId == itemId) {
                cb.checked = !cb.checked;
            }
        });
        this.updateCartDisplay();
    }

    calculateSubtotal() {
        return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    calculateTax(subtotal) {
        return subtotal * 0.1; // 10% tax
    }

    calculateTotal(subtotal, tax) {
        return subtotal + tax;
    }

    updateCartDisplay() {
        const subtotal = this.calculateSubtotal();
        const tax = this.calculateTax(subtotal);
        const total = this.calculateTotal(subtotal, tax);

        // Update summary
        const subtotalEl = document.querySelector('[data-subtotal]');
        const taxEl = document.querySelector('[data-tax]');
        const totalEl = document.querySelector('[data-total]');

        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

        // Update item count
        const itemCountEl = document.querySelector('[data-item-count]');
        if (itemCountEl) {
            itemCountEl.textContent = `${this.cartItems.length} item${this.cartItems.length !== 1 ? 's' : ''}`;
        }
    }
}

// ============================================
// QUANTITY CONTROLS
// ============================================
function initializeQuantityControls() {
    document.addEventListener('click', function(e) {
        // Plus button
        if (e.target.matches('button:has(> .fa-plus)') || e.target.closest('button')?.querySelector('.fa-plus')) {
            const input = e.target.closest('div')?.querySelector('input') || e.target.previousElementSibling;
            if (input && input.type === 'text') {
                input.value = Math.max(1, parseInt(input.value) + 1);
                input.dispatchEvent(new Event('change'));
            }
        }
        
        // Minus button
        if (e.target.matches('button:has(> .fa-minus)') || e.target.closest('button')?.querySelector('.fa-minus')) {
            const input = e.target.closest('div')?.querySelector('input') || e.target.nextElementSibling;
            if (input && input.type === 'text') {
                input.value = Math.max(1, parseInt(input.value) - 1);
                input.dispatchEvent(new Event('change'));
            }
        }

        // Delete button
        if (e.target.matches('.fa-trash') || e.target.closest('.fa-trash')) {
            const cartItem = e.target.closest('div[style*="padding: 20px"]')?.parentElement;
            if (cartItem) {
                cartItem.style.opacity = '0';
                setTimeout(() => cartItem.remove(), 300);
            }
        }
    });

    // Quantity input change
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.addEventListener('change', function() {
            this.value = Math.max(1, parseInt(this.value) || 1);
        });
    });
}

// ============================================
// WISHLIST/FAVORITES
// ============================================
function initializeWishlist() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.wishlist-btn') || e.target.closest('.fa-heart')) {
            const btn = e.target.closest('.wishlist-btn') || e.target.closest('.fa-heart').parentElement;
            if (btn) {
                btn.classList.toggle('active');
                btn.style.color = btn.classList.contains('active') ? '#ff3d3d' : '#666';
            }
        }
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
function initializeSearch() {
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchInput = document.querySelector('.search-input');
            if (searchInput && searchInput.value.trim()) {
                console.log('Searching for:', searchInput.value);
                alert('Search feature: Looking for "' + searchInput.value + '"');
            }
        });
    }
}

// ============================================
// NEWSLETTER SUBSCRIPTION
// ============================================
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]');
            if (email && email.value.trim()) {
                alert('Thank you for subscribing! Check your email at: ' + email.value);
                this.reset();
            }
        });
    }
}

// ============================================
// INQUIRY FORM
// ============================================
function initializeInquiryForm() {
    const inquiryForm = document.querySelector('.inquiry-form');
    if (inquiryForm) {
        const submitBtn = inquiryForm.querySelector('.form-btn');
        if (submitBtn) {
            submitBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const inputs = inquiryForm.querySelectorAll('input, select');
                let allFilled = true;
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        allFilled = false;
                    }
                });
                if (allFilled) {
                    alert('Inquiry sent successfully! We will contact you soon.');
                    inquiryForm.reset();
                } else {
                    alert('Please fill all fields');
                }
            });
        }
    }
}

// ============================================
// ADD TO CART BUTTON
// ============================================
function initializeAddToCart() {
    document.addEventListener('click', function(e) {
        if (e.target.textContent.includes('Add to Cart') && e.target.tagName === 'BUTTON') {
            const quantity = e.target.parentElement?.querySelector('input[type="text"]')?.value || 1;
            alert(`Added ${quantity} item(s) to cart! ✓`);
        }
    });
}

// ============================================
// RESPONSIVE DESIGN
// ============================================
function handleResponsive() {
    const width = window.innerWidth;
    const searchContainer = document.querySelector('.search-container');
    if (width < 480 && searchContainer) {
        searchContainer.style.display = 'none';
    } else if (searchContainer) {
        searchContainer.style.display = 'flex';
    }
}

// ============================================
// ANIMATIONS & HOVER EFFECTS
// ============================================
function initializeAnimations() {
    const productCards = document.querySelectorAll('.product-card, .product-card-large');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
            this.style.transform = 'translateY(-6px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('✓ E-commerce website fully loaded');
    
    // Initialize all features
    initializeProductTabs();
    initializeQuantityControls();
    initializeWishlist();
    initializeSmoothScroll();
    initializeSearch();
    initializeNewsletter();
    initializeInquiryForm();
    initializeAddToCart();
    initializeAnimations();
    
    // Initialize cart manager
    window.cartManager = new CartManager();
    window.cartManager.updateCartDisplay();
});

window.addEventListener('resize', handleResponsive);
handleResponsive();
