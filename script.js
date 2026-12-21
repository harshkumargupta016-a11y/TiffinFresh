/* =========================================================
   TiffinFresh Interactive Scripts (Vanilla JS)
   ========================================================= */

const BASE_DATA = window.TIFFIN_DATA || { whatsappNumber: '919334793772', menuItems: [], subscriptionPlans: [], siteContent: {} };
let savedOverrides = {};
try {
  savedOverrides = JSON.parse(localStorage.getItem('tiffinfresh_site_data') || '{}');
} catch {
  savedOverrides = {};
}
const DATA = {
  ...BASE_DATA,
  ...savedOverrides,
  siteContent: { ...(BASE_DATA.siteContent || {}), ...(savedOverrides.siteContent || {}) }
};
const WHATSAPP_NUMBER = DATA.whatsappNumber || '919334793772';

// Sync configurable business contact details, editable site content & WhatsApp links
function syncBusinessContactUI() {
  const phoneEl = document.getElementById('contactPhoneText');
  const emailEl = document.getElementById('contactEmailText');
  const addressEl = document.getElementById('contactAddressText');
  const hoursEl = document.getElementById('contactHoursText');

  if (phoneEl && DATA.businessPhoneDisplay) phoneEl.textContent = DATA.businessPhoneDisplay;
  if (emailEl && DATA.businessEmail) emailEl.textContent = DATA.businessEmail;
  if (addressEl && DATA.businessAddress) addressEl.textContent = DATA.businessAddress;
  if (hoursEl && DATA.workingHours) hoursEl.textContent = DATA.workingHours;

  if (DATA.siteContent) {
    const annEl = document.getElementById('announcementText');
    const kickerEl = document.querySelector('.hero .hero-kicker');
    const heroSubEl = document.querySelector('.hero-subtitle');
    const specNameEl = document.querySelector('.special-name');
    const specDescEl = document.querySelector('.special-desc');
    const specPriceEl = document.querySelector('.special-price');
    const specImgEl = document.querySelector('.special-image-wrap img');
    const specBtnEl = document.querySelector('.special-footer .add-to-cart-btn');

    if (annEl && DATA.siteContent.announcement) annEl.innerHTML = `<span aria-hidden="true">🌿</span> ${DATA.siteContent.announcement}`;
    if (kickerEl && DATA.siteContent.heroKicker) kickerEl.textContent = DATA.siteContent.heroKicker;
    if (heroSubEl && DATA.siteContent.heroSubtitle) heroSubEl.textContent = DATA.siteContent.heroSubtitle;
    if (specNameEl && DATA.siteContent.specialName) specNameEl.textContent = DATA.siteContent.specialName;
    if (specDescEl && DATA.siteContent.specialDesc) specDescEl.textContent = DATA.siteContent.specialDesc;
    if (specPriceEl && DATA.siteContent.specialPrice) specPriceEl.textContent = `₹${DATA.siteContent.specialPrice}`;
    if (specImgEl && DATA.siteContent.specialImage) specImgEl.src = DATA.siteContent.specialImage;
    if (specBtnEl && DATA.siteContent.specialName && DATA.siteContent.specialPrice) {
      specBtnEl.dataset.name = `${DATA.siteContent.specialName} Thali`;
      specBtnEl.dataset.price = String(DATA.siteContent.specialPrice);
    }
  }

  document.querySelectorAll('a[href*="wa.me/"]').forEach((anchor) => {
    anchor.href = anchor.href.replace(/wa\.me\/\d+/, `wa.me/${WHATSAPP_NUMBER}`);
  });
}

syncBusinessContactUI();

// 1. Mobile Navigation Toggle
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    hamburgerBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.hidden = isExpanded;
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    });
  });
}

// 2. Toast Notification Helper
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2600);
}

// 3. Inline Order / Cart Management & WhatsApp Checkout
const cartCountEl = document.getElementById('cartCount');
const navCartCountEl = document.getElementById('navCartCount');
const mobileCartCountEl = document.getElementById('mobileCartCount');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutWhatsAppBtn = document.getElementById('checkoutWhatsAppBtn');
const clearCartBtn = document.getElementById('clearCartBtn');

let cart = [];

if (clearCartBtn) {
  clearCartBtn.addEventListener('click', () => {
    cart = [];
    renderCart();
    showToast('Order cleared');
  });
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCountEl) cartCountEl.textContent = String(totalQty);
  if (navCartCountEl) navCartCountEl.textContent = String(totalQty);
  if (mobileCartCountEl) mobileCartCountEl.textContent = String(totalQty);
  if (cartTotalEl) cartTotalEl.textContent = `₹${totalAmount}`;
  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="cart-empty">Your order is empty. Click "Add to Cart" on any dish above to add it here.</p>';
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p style="font-size: 0.84rem; color: var(--text-muted);">₹${item.price} × ${item.qty}</p>
        </div>
        <div class="cart-item-controls">
          <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>`
    )
    .join('');
}

function bindAddToCartButtons(scope = document) {
  scope.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }
      renderCart();
      showToast(`Added ${name} to enquiry/cart`);
    });
  });
}

bindAddToCartButtons();

if (cartItemsContainer) {
  cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const action = btn.dataset.action;
    if (action === 'inc') {
      cart[idx].qty += 1;
    } else if (action === 'dec') {
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
    }
    renderCart();
  });
}

if (checkoutWhatsAppBtn) {
  checkoutWhatsAppBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Please add at least one meal to your cart.');
      return;
    }
    const summary = cart.map((i) => `• ${i.name} x${i.qty} (₹${i.price * i.qty})`).join('\n');
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const msg = `Hi TiffinFresh! I would like to order:\n${summary}\n\nTotal: ₹${total}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}

// 4. Dynamic Food Menu (Search, Category & Veg/Non-Veg Filter)
const menuGrid = document.getElementById('menuGrid');
const menuEmptyState = document.getElementById('menuEmptyState');
const menuSearchInput = document.getElementById('menuSearchInput');
const resetMenuFiltersBtn = document.getElementById('resetMenuFiltersBtn');

let activeCategory = 'All';
let activeDiet = 'All';
let searchQuery = '';

function renderMenu() {
  if (!menuGrid) return;
  const filtered = DATA.menuItems.filter((item) => {
    const matchCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchDiet = activeDiet === 'All' || item.diet === activeDiet;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCategory && matchDiet && matchSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = '';
    if (menuEmptyState) menuEmptyState.hidden = false;
    return;
  }

  if (menuEmptyState) menuEmptyState.hidden = true;
  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="food-card">
        <div class="food-card-img">
          <img src="${item.image}" alt="${item.name}" width="720" height="540" loading="lazy" decoding="async" />
          <span class="diet-badge ${item.diet}">
            <span class="diet-dot" aria-hidden="true"></span>
            ${item.diet === 'veg' ? 'Veg' : 'Non-Veg'}
          </span>
          <span class="category-chip">${item.category}</span>
        </div>
        <div class="food-card-body">
          <div>
            <h3 class="food-card-title">${item.name}</h3>
            <p class="food-card-desc">${item.description}</p>
          </div>
          <div class="food-card-footer">
            <span class="food-price">₹${item.price}</span>
            <div class="food-card-actions">
              <a
                href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi TiffinFresh! I would like to enquire about ${item.name} (₹${item.price}).`)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-wa-outline"
                aria-label="Enquire about ${item.name} on WhatsApp"
              >WhatsApp</a>
              <button type="button" class="btn btn-orange btn-sm add-to-cart-btn" data-name="${item.name}" data-price="${item.price}">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </article>`
    )
    .join('');

  bindAddToCartButtons(menuGrid);
}

document.querySelectorAll('#categoryFilters .filter-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('#categoryFilters .filter-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.category;
    renderMenu();
  });
});

document.querySelectorAll('#dietFilters .filter-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('#dietFilters .filter-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    activeDiet = pill.dataset.diet;
    renderMenu();
  });
});

if (menuSearchInput) {
  menuSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderMenu();
  });
}

if (resetMenuFiltersBtn) {
  resetMenuFiltersBtn.addEventListener('click', () => {
    activeCategory = 'All';
    activeDiet = 'All';
    searchQuery = '';
    if (menuSearchInput) menuSearchInput.value = '';
    document.querySelectorAll('#categoryFilters .filter-pill').forEach((p) => p.classList.toggle('active', p.dataset.category === 'All'));
    document.querySelectorAll('#dietFilters .filter-pill').forEach((p) => p.classList.toggle('active', p.dataset.diet === 'All'));
    renderMenu();
  });
}

renderMenu();

// 4b. Dynamic Subscription Plans & Subscription Enquiry Modal
const plansGrid = document.getElementById('plansGrid');
let selectedPlanDiet = 'veg';
let selectedPlanSlot = 'lunch';

const subscriptionModal = document.getElementById('subscriptionModal');
const subModalBackdrop = document.getElementById('subModalBackdrop');
const closeSubModalBtn = document.getElementById('closeSubModalBtn');
const subscriptionForm = document.getElementById('subscriptionForm');
const subSuccessView = document.getElementById('subSuccessView');
const subSummaryText = document.getElementById('subSummaryText');
const subWhatsAppLink = document.getElementById('subWhatsAppLink');
const subFormError = document.getElementById('subFormError');
const subEditBtn = document.getElementById('subEditBtn');
const subStartDateInput = document.getElementById('subStartDate');

if (subStartDateInput) {
  const today = new Date().toISOString().split('T')[0];
  subStartDateInput.min = today;
  subStartDateInput.value = today;
}

function openSubscriptionModal(planName) {
  if (!subscriptionModal || !subModalBackdrop) return;
  const subPlanEl = document.getElementById('subPlan');
  const subDietEl = document.getElementById('subDiet');
  const subSlotEl = document.getElementById('subSlot');

  if (subPlanEl && planName) subPlanEl.value = planName;
  if (subDietEl) subDietEl.value = selectedPlanDiet === 'veg' ? 'Veg' : 'Non-Veg';
  if (subSlotEl) {
    subSlotEl.value =
      selectedPlanSlot === 'lunch' ? 'Lunch Only' : selectedPlanSlot === 'dinner' ? 'Dinner Only' : 'Lunch & Dinner';
  }

  if (subscriptionForm) subscriptionForm.hidden = false;
  if (subSuccessView) subSuccessView.hidden = true;
  if (subFormError) subFormError.textContent = '';

  subscriptionModal.hidden = false;
  subModalBackdrop.hidden = false;
}

function closeSubscriptionModal() {
  if (!subscriptionModal || !subModalBackdrop) return;
  subscriptionModal.hidden = true;
  subModalBackdrop.hidden = true;
}

if (closeSubModalBtn) closeSubModalBtn.addEventListener('click', closeSubscriptionModal);
if (subModalBackdrop) subModalBackdrop.addEventListener('click', closeSubscriptionModal);
if (subEditBtn) {
  subEditBtn.addEventListener('click', () => {
    if (subscriptionForm) subscriptionForm.hidden = false;
    if (subSuccessView) subSuccessView.hidden = true;
  });
}

function renderPlans() {
  if (!plansGrid) return;
  plansGrid.innerHTML = DATA.subscriptionPlans
    .map((plan) => {
      const price = plan.prices[selectedPlanDiet][selectedPlanSlot];
      const mealMeta = plan.mealsLabel[selectedPlanSlot];
      return `
      <article class="plan-card ${plan.popular ? 'plan-popular' : ''}">
        ${plan.popular ? '<span class="popular-pill">Most Popular</span>' : ''}
        <div class="plan-icon ${plan.popular ? 'plan-icon-orange' : ''}" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M12 10V7"/><circle cx="12" cy="6" r="1"/></svg>
        </div>
        <h3 class="plan-title">${plan.name}</h3>
        <p class="plan-meta">${mealMeta} • ${selectedPlanDiet === 'veg' ? 'Veg' : 'Non-Veg'}</p>
        <p class="plan-price">₹${price.toLocaleString('en-IN')} <span>${plan.unit}</span></p>
        <button type="button" class="btn ${plan.popular ? 'btn-green' : 'btn-soft'} subscribe-now-btn" data-plan="${plan.name}">
          Subscribe Now
        </button>
      </article>`;
    })
    .join('');

  plansGrid.querySelectorAll('.subscribe-now-btn').forEach((btn) => {
    btn.addEventListener('click', () => openSubscriptionModal(btn.dataset.plan));
  });
}

document.querySelectorAll('[data-plan-diet]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-plan-diet]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    selectedPlanDiet = btn.dataset.planDiet;
    renderPlans();
  });
});

document.querySelectorAll('[data-plan-slot]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-plan-slot]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    selectedPlanSlot = btn.dataset.planSlot;
    renderPlans();
  });
});

renderPlans();

if (subscriptionForm) {
  subscriptionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = subscriptionForm.subName.value.trim();
    const phone = subscriptionForm.subPhone.value.trim();
    const plan = subscriptionForm.subPlan.value;
    const diet = subscriptionForm.subDiet.value;
    const slot = subscriptionForm.subSlot.value;
    const area = subscriptionForm.subArea.value.trim();
    const startDate = subscriptionForm.subStartDate.value;

    if (name.length < 2) {
      subFormError.textContent = 'Please enter your name.';
      subFormError.className = 'form-feedback error';
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ''))) {
      subFormError.textContent = 'Please enter a valid 10-digit Indian mobile number.';
      subFormError.className = 'form-feedback error';
      return;
    }

    if (area.length < 3) {
      subFormError.textContent = 'Please enter your delivery area / locality.';
      subFormError.className = 'form-feedback error';
      return;
    }

    if (!startDate) {
      subFormError.textContent = 'Please select a preferred start date.';
      subFormError.className = 'form-feedback error';
      return;
    }

    const waMessage =
      `Hi TiffinFresh! I would like to enquire about a Tiffin Subscription:\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Plan: ${plan}\n` +
      `• Meal Preference: ${diet} (${slot})\n` +
      `• Delivery Area: ${area}\n` +
      `• Start Date: ${startDate}\n\n` +
      `Please confirm final pricing and availability.`;

    if (subSummaryText) {
      subSummaryText.innerHTML =
        `<strong>Name:</strong> ${name}<br>` +
        `<strong>Phone:</strong> ${phone}<br>` +
        `<strong>Plan:</strong> ${plan}<br>` +
        `<strong>Preference:</strong> ${diet} • ${slot}<br>` +
        `<strong>Delivery Area:</strong> ${area}<br>` +
        `<strong>Start Date:</strong> ${startDate}`;
    }

    if (subWhatsAppLink) {
      subWhatsAppLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;
    }

    subscriptionForm.hidden = true;
    if (subSuccessView) subSuccessView.hidden = false;
    showToast('Subscription enquiry ready!');
  });
}

// 5. Testimonials Carousel
const testimonials = [
  {
    initials: 'PS',
    quote: '“The food quality is excellent and delivery is always on time. Truly feels like home-cooked food every single day!”',
    author: 'Priya Sharma',
    city: 'Indore',
  },
  {
    initials: 'RV',
    quote: '“Zero excess oil and great weekly variety. My office lunch headaches are completely gone thanks to TiffinFresh.”',
    author: 'Rohan Verma',
    city: 'Bhopal',
  },
  {
    initials: 'AM',
    quote: '“I subscribed to the Monthly Tiffin for my parents—hygienic packaging, soft rotis, and super polite delivery.”',
    author: 'Ananya Mehta',
    city: 'Pune',
  },
];

let currentTestimonial = 0;
const avatarEl = document.getElementById('testimonialAvatar');
const quoteEl = document.getElementById('testimonialQuote');
const authorEl = document.getElementById('testimonialAuthor');
const cityEl = document.getElementById('testimonialCity');
const dots = document.querySelectorAll('#testimonialDots .dot');

function updateTestimonial(index) {
  currentTestimonial = (index + testimonials.length) % testimonials.length;
  const item = testimonials[currentTestimonial];
  if (avatarEl) avatarEl.textContent = item.initials;
  if (quoteEl) quoteEl.textContent = item.quote;
  if (authorEl) authorEl.textContent = item.author;
  if (cityEl) cityEl.textContent = item.city;

  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentTestimonial);
  });
}

const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
if (prevBtn) prevBtn.addEventListener('click', () => updateTestimonial(currentTestimonial - 1));
if (nextBtn) nextBtn.addEventListener('click', () => updateTestimonial(currentTestimonial + 1));
dots.forEach((dot) => {
  dot.addEventListener('click', () => updateTestimonial(Number(dot.dataset.index)));
});

// 6. FAQ Accordion
document.querySelectorAll('.faq-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    const panel = trigger.nextElementSibling;
    trigger.setAttribute('aria-expanded', String(!isExpanded));
    if (panel) panel.hidden = isExpanded;
  });
});

// 7. Contact Form Validation & Honest Submission
const contactForm = document.getElementById('contactForm');
const contactFeedback = document.getElementById('contactFeedback');
const submitContactBtn = document.getElementById('submitContactBtn');
const contactFallbackActions = document.getElementById('contactFallbackActions');
const contactFallbackWa = document.getElementById('contactFallbackWa');
const contactFallbackMail = document.getElementById('contactFallbackMail');

if (contactForm && contactFeedback) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (contactFallbackActions) contactFallbackActions.hidden = true;

    const fullName = contactForm.fullName.value.trim();
    const phoneRaw = contactForm.phone.value.trim().replace(/[\s\-()]/g, '').replace(/^\+91/, '');
    const email = contactForm.email.value.trim();
    const subject = contactForm.subject.value.trim();
    const message = contactForm.message.value.trim();

    if (fullName.length < 2) {
      contactFeedback.textContent = 'Please enter your full name (at least 2 characters).';
      contactFeedback.className = 'form-feedback error';
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phoneRaw)) {
      contactFeedback.textContent = 'Please enter a valid 10-digit Indian mobile number.';
      contactFeedback.className = 'form-feedback error';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      contactFeedback.textContent = 'Please enter a valid email address.';
      contactFeedback.className = 'form-feedback error';
      return;
    }

    if (subject.length < 3) {
      contactFeedback.textContent = 'Please enter a subject for your message.';
      contactFeedback.className = 'form-feedback error';
      return;
    }

    if (message.length < 8) {
      contactFeedback.textContent = 'Please enter a message (at least 8 characters).';
      contactFeedback.className = 'form-feedback error';
      return;
    }

    const waText =
      `Hi TiffinFresh! New Contact Enquiry:\n` +
      `• Name: ${fullName}\n` +
      `• Phone: ${phoneRaw}\n` +
      `• Email: ${email}\n` +
      `• Subject: ${subject}\n` +
      `• Message: ${message}`;
    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    const mailHref = `mailto:${DATA.businessEmail || 'hello@tiffinfresh.in'}?subject=${encodeURIComponent(`[TiffinFresh] ${subject}`)}&body=${encodeURIComponent(waText)}`;

    // If a Web3Forms access key is configured in data.js, submit via real HTTP API
    if (DATA.web3formsAccessKey) {
      try {
        if (submitContactBtn) {
          submitContactBtn.disabled = true;
          submitContactBtn.textContent = 'Sending...';
        }
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: DATA.web3formsAccessKey,
            name: fullName,
            phone: phoneRaw,
            email,
            subject,
            message
          })
        });
        const result = await res.json();
        if (res.ok && result.success) {
          contactFeedback.textContent = `Thank you, ${fullName}! Your message has been delivered to our team.`;
          contactFeedback.className = 'form-feedback success';
          showToast('Message sent successfully!');
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } catch (err) {
        contactFeedback.textContent = 'Could not deliver via email service right now. Please send directly via WhatsApp or Email below.';
        contactFeedback.className = 'form-feedback error';
        if (contactFallbackWa) contactFallbackWa.href = waHref;
        if (contactFallbackMail) contactFallbackMail.href = mailHref;
        if (contactFallbackActions) contactFallbackActions.hidden = false;
      } finally {
        if (submitContactBtn) {
          submitContactBtn.disabled = false;
          submitContactBtn.textContent = 'Send Message';
        }
      }
      return;
    }

    // Honest fallback when no backend / Web3Forms key is configured
    contactFeedback.textContent =
      'Details validated! No email backend is connected yet (add your free Web3Forms key in data.js to enable direct email). Send your message instantly via WhatsApp or your Email app below:';
    contactFeedback.className = 'form-feedback info';
    if (contactFallbackWa) contactFallbackWa.href = waHref;
    if (contactFallbackMail) contactFallbackMail.href = mailHref;
    if (contactFallbackActions) contactFallbackActions.hidden = false;
  });
}

// 8. Newsletter Subscription
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const val = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showToast('Please enter a valid email address.');
      return;
    }
    showToast('Subscribed! Welcome to TiffinFresh.');
    newsletterForm.reset();
  });
}

// 9. Scroll Reveal Animation
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}
