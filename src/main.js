import { getProducts, createProduct } from './api/products.js';
import { getOrders, placeOrder } from './api/orders.js';
import { validatePrescriptionRequest, getPrescriptions } from './api/prescriptions.js';

const productListEl = document.getElementById('product-list');
const productSearchEl = document.getElementById('product-search');
const productCategoryEl = document.getElementById('product-category');
const orderProductEl = document.getElementById('order-product');
const orderTableBody = document.querySelector('#order-table tbody');
const toastEl = document.getElementById('toast');

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  setTimeout(() => toastEl.classList.add('hidden'), 3000);
}

async function renderProducts() {
  const search = productSearchEl.value;
  const category = productCategoryEl.value;
  const products = await getProducts({ search, category });

  productListEl.innerHTML = products
    .map(
      (p) => `
      <div class="card">
        <h3>${escapeHtml(p.name)}</h3>
        <p class="category">${escapeHtml(p.category)}</p>
        <p class="price">$${p.price.toFixed(2)}</p>
        <p class="stock ${p.stock < 30 ? 'low' : ''}">Stock: ${p.stock}</p>
      </div>
    `
    )
    .join('');

  await populateOrderProductSelect(products);
}

async function populateOrderProductSelect(products) {
  const currentVal = orderProductEl.value;
  orderProductEl.innerHTML =
    '<option value=\"\">Select a product</option>' +
    products
      .map(
        (p) =>
          `<option value=\"${p.id}\">${escapeHtml(p.name)} - $${p.price.toFixed(2)}</option>`
      )
      .join('');
  if (currentVal) orderProductEl.value = currentVal;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

async function renderOrders() {
  const orders = await getOrders();
  orderTableBody.innerHTML = orders
    .map(
      (o) => `
      <tr>
        <td>${o.id}</td>
        <td>${escapeHtml(o.customer)}</td>
        <td>${escapeHtml(o.product)}</td>
        <td>${o.quantity}</td>
        <td>$${o.total.toFixed(2)}</td>
        <td><span class=\"badge ${o.status.toLowerCase()}\">${o.status}</span></td>
      </tr>
    `
    )
    .join('');
}

async function handlePlaceOrder() {
  const customer = document.getElementById('order-customer').value.trim();
  const productId = orderProductEl.value;
  const quantity = document.getElementById('order-quantity').value;

  if (!customer || !productId || !quantity) {
    showToast('Please fill in all order fields');
    return;
  }

  try {
    await placeOrder({ customer, productId, quantity });
    showToast('Order placed successfully!');
    document.getElementById('order-customer').value = '';
    document.getElementById('order-quantity').value = '1';
    await renderOrders();
  } catch (err) {
    showToast(err.message || 'Failed to place order');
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

  const result = await validatePrescriptionRequest(data);
  const resultEl = document.getElementById('rx-result');

  if (result.isApproved) {
    resultEl.innerHTML = `
      <div class=\"rx-approved\">
        <h3>Prescription Approved</h3>
        <p>Patient: ${escapeHtml(result.patient)}</p>
        <p>Doctor: ${escapeHtml(result.doctor)}</p>
        <p>Medication: ${escapeHtml(result.medication)} (${escapeHtml(result.dosage)})</p>
        <p>Refills: ${result.refills}</p>
      </div>
    `;
    showToast('Prescription validated successfully');
  } else {
    resultEl.innerHTML = `
      <div class=\"rx-rejected\">
        <h3>Prescription Rejected</h3>
        <ul>
          ${result.errors.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
        </ul>
      </div>
    `;
    showToast('Prescription validation failed');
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
