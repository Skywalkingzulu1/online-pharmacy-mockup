import { getProducts, createProduct } from './api/products.js';
import { getOrders, placeOrder } from './api/orders.js';
import { validatePrescriptionRequest, getPrescriptions } from './api/prescriptions.js';

const productListEl = document.getElementById('product-list');
const productSearchEl = document.getElementById('product-search');
const productCategoryEl = document.getElementById('product-category');
const productEmptyEl = document.getElementById('product-empty');
const orderProductEl = document.getElementById('order-product');
const orderTableBody = document.querySelector('#order-table tbody');
const orderEmptyEl = document.getElementById('order-empty');
const toastEl = document.getElementById('toast');

const categoryIcons = {
  Medicine: '+',
  Supplement: '+',
  Equipment: '+',
};

const categoryDescriptions = {
  Medicine: 'Prescription and over-the-counter medications',
  Supplement: 'Vitamins and nutritional supplements',
  Equipment: 'Medical devices and monitoring equipment',
};

let toastTimeout;

function showToast(message, type = 'info') {
  toastEl.textContent = message;
  toastEl.className = 'toast';
  if (type === 'success') toastEl.classList.add('success');
  if (type === 'error') toastEl.classList.add('error');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 3000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

async function renderProducts() {
  const search = productSearchEl.value;
  const category = productCategoryEl.value;
  const products = await getProducts({ search, category });

  if (products.length === 0) {
    productListEl.innerHTML = '';
    productEmptyEl.classList.remove('hidden');
  } else {
    productEmptyEl.classList.add('hidden');
    productListEl.innerHTML = products
      .map(
        (p) => `
        <div class="card">
          <div class="card-header">
            <div class="card-icon">${categoryIcons[p.category] || '+'}</div>
            <span class="card-category">${escapeHtml(p.category)}</span>
          </div>
          <h3>${escapeHtml(p.name)}</h3>
          <p class="description">${escapeHtml(categoryDescriptions[p.category] || 'Healthcare product')}</p>
          <div class="card-footer">
            <span class="price">$${p.price.toFixed(2)}</span>
            <span class="stock ${p.stock < 30 ? 'low' : ''}">${p.stock < 30 ? 'Low Stock' : 'In Stock'}: ${p.stock}</span>
          </div>
        </div>
      `
      )
      .join('');
  }

  await populateOrderProductSelect(products);
}

async function populateOrderProductSelect(products) {
  const currentVal = orderProductEl.value;
  orderProductEl.innerHTML =
    '<option value="">Select a product</option>' +
    products
      .map(
        (p) =>
          `<option value="${p.id}">${escapeHtml(p.name)} - $${p.price.toFixed(2)}</option>`
      )
      .join('');
  if (currentVal) orderProductEl.value = currentVal;
}

async function renderOrders() {
  const orders = await getOrders();
  if (orders.length === 0) {
    orderTableBody.innerHTML = '';
    orderEmptyEl.classList.remove('hidden');
  } else {
    orderEmptyEl.classList.add('hidden');
    orderTableBody.innerHTML = orders
      .map(
        (o) => `
        <tr>
          <td>#${o.id}</td>
          <td>${escapeHtml(o.customer)}</td>
          <td>${escapeHtml(o.product)}</td>
          <td>${o.quantity}</td>
          <td>$${o.total.toFixed(2)}</td>
          <td><span class="badge ${o.status.toLowerCase()}">${o.status}</span></td>
        </tr>
      `
      )
      .join('');
  }
}

async function handlePlaceOrder() {
  const customer = document.getElementById('order-customer').value.trim();
  const productId = orderProductEl.value;
  const quantity = document.getElementById('order-quantity').value;

  if (!customer) {
    showToast('Please enter a customer name', 'error');
    return;
  }
  if (!productId) {
    showToast('Please select a product', 'error');
    return;
  }
  if (!quantity || Number(quantity) <= 0) {
    showToast('Please enter a valid quantity', 'error');
    return;
  }

  try {
    await placeOrder({ customer, productId, quantity });
    showToast('Order placed successfully!', 'success');
    document.getElementById('order-customer').value = '';
    document.getElementById('order-quantity').value = '1';
    orderProductEl.value = '';
    await renderOrders();
  } catch (err) {
    showToast(err.message || 'Failed to place order', 'error');
  }
}

async function handleValidatePrescription() {
  const data = {
    patient: document.getElementById('rx-patient').value.trim(),
    doctor: document.getElementById('rx-doctor').value.trim(),
    medication: document.getElementById('rx-medication').value.trim(),
    dosage: document.getElementById('rx-dosage').value.trim(),
    refills: document.getElementById('rx-refills').value,
  };

  const resultEl = document.getElementById('rx-result');

  if (!data.patient || !data.doctor || !data.medication || !data.dosage) {
    showToast('Please fill in all prescription fields', 'error');
    return;
  }

  try {
    const result = await validatePrescriptionRequest(data);

    if (result.isApproved) {
      resultEl.innerHTML = `
        <div class="rx-approved">
          <h3>+ Prescription Approved</h3>
          <p><strong>Patient:</strong> ${escapeHtml(result.patient)}</p>
          <p><strong>Doctor:</strong> ${escapeHtml(result.doctor)}</p>
          <p><strong>Medication:</strong> ${escapeHtml(result.medication)} (${escapeHtml(result.dosage)})</p>
          <p><strong>Refills:</strong> ${result.refills}</p>
        </div>
      `;
      showToast('Prescription validated successfully', 'success');
    } else {
      resultEl.innerHTML = `
        <div class="rx-rejected">
          <h3>+ Prescription Rejected</h3>
          <ul>
            ${result.errors.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
          </ul>
        </div>
      `;
      showToast('Prescription validation failed', 'error');
    }
  } catch (err) {
    resultEl.innerHTML = `
      <div class="rx-rejected">
        <h3>+ Error</h3>
        <p>${escapeHtml(err.message || 'Something went wrong')}</p>
      </div>
    `;
    showToast('Prescription validation failed', 'error');
  }
}

function initTabs() {
  const buttons = document.querySelectorAll('nav button');
  const sections = document.querySelectorAll('.tab-content');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      buttons.forEach((b) => b.classList.remove('active'));
      sections.forEach((s) => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${tab}`).classList.add('active');
    });
  });
}

function init() {
  initTabs();
  renderProducts();
  renderOrders();

  productSearchEl.addEventListener('input', renderProducts);
  productCategoryEl.addEventListener('change', renderProducts);
  document.getElementById('order-submit').addEventListener('click', handlePlaceOrder);
  document.getElementById('rx-submit').addEventListener('click', handleValidatePrescription);
}

init();
