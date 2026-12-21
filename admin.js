/* =========================================================
   TiffinFresh Admin Panel Logic (Vanilla JS + localStorage)
   ========================================================= */

const ADMIN_CREDS = { userId: 'admin', pass: 'tiffin@123' };
const STORAGE_KEY = 'tiffinfresh_site_data';
const SESSION_KEY = 'tiffinfresh_admin_logged_in';

const baseData = window.TIFFIN_DATA || {};
let currentData = loadEditableData();

function loadEditableData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved) {
      return {
        ...baseData,
        ...saved,
        siteContent: { ...(baseData.siteContent || {}), ...(saved.siteContent || {}) }
      };
    }
  } catch {
    // Fallback to baseData
  }
  return JSON.parse(JSON.stringify(baseData));
}

function persistData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
}

const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// 1. Login / Logout
const loginSection = document.getElementById('adminLoginSection');
const dashboardSection = document.getElementById('adminDashboard');
const loginForm = document.getElementById('adminLoginForm');
const loginFeedback = document.getElementById('loginFeedback');
const logoutBtn = document.getElementById('adminLogoutBtn');

function showDashboard(loggedIn) {
  loginSection.hidden = loggedIn;
  dashboardSection.hidden = !loggedIn;
  if (loggedIn) {
    renderAdminDishes();
    renderAdminPlans();
    populateSiteForm();
  }
}

if (sessionStorage.getItem(SESSION_KEY) === 'true') {
  showDashboard(true);
}

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('adminUser').value.trim();
    const pass = document.getElementById('adminPass').value;
    if (user === ADMIN_CREDS.userId && pass === ADMIN_CREDS.pass) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      loginFeedback.textContent = '';
      showDashboard(true);
      showToast('Welcome back, Admin!');
    } else {
      loginFeedback.textContent = 'Invalid User ID or Password.';
      loginFeedback.className = 'form-feedback error';
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    showDashboard(false);
  });
}

// 2. Tabs
document.querySelectorAll('.admin-tabs [data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.admin-tabs [data-tab]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.admin-panel').forEach((panel) => {
      panel.hidden = panel.id !== btn.dataset.tab;
    });
  });
});

// 3. Menu Dishes CRUD
const dishForm = document.getElementById('dishForm');
const adminDishList = document.getElementById('adminDishList');
const editDishIndexInput = document.getElementById('editDishIndex');
const dishFormHeading = document.getElementById('dishFormHeading');
const saveDishBtn = document.getElementById('saveDishBtn');
const cancelEditDishBtn = document.getElementById('cancelEditDishBtn');

function renderAdminDishes() {
  if (!adminDishList) return;
  if (!currentData.menuItems || currentData.menuItems.length === 0) {
    adminDishList.innerHTML = '<p class="section-subtitle">No dishes in menu yet. Add one above.</p>';
    return;
  }

  adminDishList.innerHTML = currentData.menuItems
    .map(
      (item, idx) => `
      <div class="dish-row">
        <div class="dish-row-left">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <strong>${item.name}</strong> (${item.diet === 'veg' ? 'Veg' : 'Non-Veg'} • ${item.category})
            <p class="section-subtitle">₹${item.price} — ${item.description}</p>
          </div>
        </div>
        <div class="dish-row-actions">
          <button type="button" class="btn btn-outline btn-sm" data-edit-dish="${idx}">Edit</button>
          <button type="button" class="btn btn-orange btn-sm" data-del-dish="${idx}">Delete</button>
        </div>
      </div>`
    )
    .join('');
}

const dishPhotoFile = document.getElementById('dishPhotoFile');
const dishImageInput = document.getElementById('dishImage');
const dishPhotoPreview = document.getElementById('dishPhotoPreview');

function compressImageToDataURL(file, maxWidth = 720, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

if (dishImageInput && dishPhotoPreview) {
  dishImageInput.addEventListener('input', () => {
    if (dishImageInput.value.trim()) dishPhotoPreview.src = dishImageInput.value.trim();
  });
}

if (dishPhotoFile && dishImageInput && dishPhotoPreview) {
  dishPhotoFile.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataURL(file);
      dishImageInput.value = dataUrl;
      dishPhotoPreview.src = dataUrl;
      showToast('Photo uploaded & optimized!');
    } catch {
      showToast('Could not read image file.');
    }
  });
}

function resetDishForm() {
  dishForm.reset();
  editDishIndexInput.value = '-1';
  document.getElementById('dishImage').value = 'assets/images/hero-thali.jpg';
  if (dishPhotoPreview) dishPhotoPreview.src = 'assets/images/hero-thali.jpg';
  dishFormHeading.textContent = 'Add New Dish to Menu';
  saveDishBtn.textContent = 'Add Dish';
  cancelEditDishBtn.hidden = true;
}

if (cancelEditDishBtn) cancelEditDishBtn.addEventListener('click', resetDishForm);

if (dishForm) {
  dishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('dishName').value.trim();
    const price = Number(document.getElementById('dishPrice').value);
    const category = document.getElementById('dishCategory').value;
    const diet = document.getElementById('dishDiet').value;
    const image = document.getElementById('dishImage').value.trim();
    const description = document.getElementById('dishDesc').value.trim();

    if (!name || !price || !image || !description) {
      showToast('Please fill all dish fields.');
      return;
    }

    const dishObj = {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      category,
      diet,
      price,
      image,
      description
    };

    const editIdx = Number(editDishIndexInput.value);
    if (editIdx >= 0) {
      currentData.menuItems[editIdx] = dishObj;
      showToast('Dish updated!');
    } else {
      currentData.menuItems.push(dishObj);
      showToast('New dish added to menu!');
    }

    persistData();
    renderAdminDishes();
    resetDishForm();
  });
}

if (adminDishList) {
  adminDishList.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-dish]');
    const delBtn = e.target.closest('[data-del-dish]');
    if (editBtn) {
      const idx = Number(editBtn.dataset.editDish);
      const item = currentData.menuItems[idx];
      editDishIndexInput.value = String(idx);
      document.getElementById('dishName').value = item.name;
      document.getElementById('dishPrice').value = String(item.price);
      document.getElementById('dishCategory').value = item.category;
      document.getElementById('dishDiet').value = item.diet;
      document.getElementById('dishImage').value = item.image;
      if (dishPhotoPreview) dishPhotoPreview.src = item.image;
      document.getElementById('dishDesc').value = item.description;
      dishFormHeading.textContent = `Edit Dish: ${item.name}`;
      saveDishBtn.textContent = 'Update Dish';
      cancelEditDishBtn.hidden = false;
      dishForm.scrollIntoView({ behavior: 'smooth' });
    } else if (delBtn) {
      const idx = Number(delBtn.dataset.delDish);
      currentData.menuItems.splice(idx, 1);
      persistData();
      renderAdminDishes();
      showToast('Dish removed from menu.');
    }
  });
}

// 4. Subscription Plans Editor
const adminPlansContainer = document.getElementById('adminPlansContainer');
const plansForm = document.getElementById('plansForm');

function renderAdminPlans() {
  if (!adminPlansContainer) return;
  adminPlansContainer.innerHTML = currentData.subscriptionPlans
    .map(
      (plan, i) => `
      <div class="plan-edit-card">
        <h3>${plan.name} (${plan.unit})</h3>
        <div class="price-grid-6">
          <div class="form-group">
            <label>Veg Lunch (₹)</label>
            <input type="number" data-plan-idx="${i}" data-diet="veg" data-slot="lunch" value="${plan.prices.veg.lunch}" required />
          </div>
          <div class="form-group">
            <label>Veg Dinner (₹)</label>
            <input type="number" data-plan-idx="${i}" data-diet="veg" data-slot="dinner" value="${plan.prices.veg.dinner}" required />
          </div>
          <div class="form-group">
            <label>Veg Both (₹)</label>
            <input type="number" data-plan-idx="${i}" data-diet="veg" data-slot="both" value="${plan.prices.veg.both}" required />
          </div>
          <div class="form-group">
            <label>Non-Veg Lunch (₹)</label>
            <input type="number" data-plan-idx="${i}" data-diet="non-veg" data-slot="lunch" value="${plan.prices['non-veg'].lunch}" required />
          </div>
          <div class="form-group">
            <label>Non-Veg Dinner (₹)</label>
            <input type="number" data-plan-idx="${i}" data-diet="non-veg" data-slot="dinner" value="${plan.prices['non-veg'].dinner}" required />
          </div>
          <div class="form-group">
            <label>Non-Veg Both (₹)</label>
            <input type="number" data-plan-idx="${i}" data-diet="non-veg" data-slot="both" value="${plan.prices['non-veg'].both}" required />
          </div>
        </div>
      </div>`
    )
    .join('');
}

if (plansForm) {
  plansForm.addEventListener('submit', (e) => {
    e.preventDefault();
    adminPlansContainer.querySelectorAll('input[data-plan-idx]').forEach((input) => {
      const idx = Number(input.dataset.planIdx);
      const diet = input.dataset.diet;
      const slot = input.dataset.slot;
      currentData.subscriptionPlans[idx].prices[diet][slot] = Number(input.value);
    });
    persistData();
    showToast('Subscription plan prices updated!');
  });
}

// 5. Website Content & Contact Editor
const siteSettingsForm = document.getElementById('siteSettingsForm');

function populateSiteForm() {
  const sc = currentData.siteContent || {};
  document.getElementById('setWhatsapp').value = currentData.whatsappNumber || '';
  document.getElementById('setPhoneDisplay').value = currentData.businessPhoneDisplay || '';
  document.getElementById('setEmail').value = currentData.businessEmail || '';
  document.getElementById('setHours').value = currentData.workingHours || '';
  document.getElementById('setAddress').value = currentData.businessAddress || '';
  document.getElementById('setAnnouncement').value = sc.announcement || '';
  document.getElementById('setHeroKicker').value = sc.heroKicker || '';
  document.getElementById('setHeroSubtitle').value = sc.heroSubtitle || '';
  document.getElementById('setSpecialName').value = sc.specialName || '';
  document.getElementById('setSpecialPrice').value = sc.specialPrice || 120;
  document.getElementById('setSpecialDesc').value = sc.specialDesc || '';
  document.getElementById('setSpecialImage').value = sc.specialImage || 'assets/images/paneer-butter-masala.jpg';
  document.getElementById('setWeb3Forms').value = currentData.web3formsAccessKey || '';
}

const setSpecialPhotoFile = document.getElementById('setSpecialPhotoFile');
if (setSpecialPhotoFile) {
  setSpecialPhotoFile.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataURL(file);
      document.getElementById('setSpecialImage').value = dataUrl;
      showToast('Special dish photo uploaded!');
    } catch {
      showToast('Could not read image file.');
    }
  });
}

if (siteSettingsForm) {
  siteSettingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentData.whatsappNumber = document.getElementById('setWhatsapp').value.trim();
    currentData.businessPhoneDisplay = document.getElementById('setPhoneDisplay').value.trim();
    currentData.businessEmail = document.getElementById('setEmail').value.trim();
    currentData.workingHours = document.getElementById('setHours').value.trim();
    currentData.businessAddress = document.getElementById('setAddress').value.trim();
    currentData.web3formsAccessKey = document.getElementById('setWeb3Forms').value.trim();
    currentData.siteContent = {
      announcement: document.getElementById('setAnnouncement').value.trim(),
      heroKicker: document.getElementById('setHeroKicker').value.trim(),
      heroSubtitle: document.getElementById('setHeroSubtitle').value.trim(),
      specialName: document.getElementById('setSpecialName').value.trim(),
      specialPrice: Number(document.getElementById('setSpecialPrice').value),
      specialDesc: document.getElementById('setSpecialDesc').value.trim(),
      specialImage: document.getElementById('setSpecialImage').value.trim()
    };
    persistData();
    showToast('Website content & contact details saved!');
  });
}

// 6. Export data.js & Reset Defaults
const exportDataBtn = document.getElementById('exportDataBtn');
const resetDefaultsBtn = document.getElementById('resetDefaultsBtn');

if (exportDataBtn) {
  exportDataBtn.addEventListener('click', () => {
    const fileText = `/* =========================================================\n   TiffinFresh Editable Sample Data\n   ========================================================= */\n\nwindow.TIFFIN_DATA = ${JSON.stringify(currentData, null, 2)};\n`;
    const blob = new Blob([fileText], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.js';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded updated data.js');
  });
}

if (resetDefaultsBtn) {
  resetDefaultsBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    currentData = JSON.parse(JSON.stringify(baseData));
    renderAdminDishes();
    renderAdminPlans();
    populateSiteForm();
    showToast('Reset to default data.js values.');
  });
}
