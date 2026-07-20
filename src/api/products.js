const products = [
  { id: 1, name: 'Aspirin 100mg', category: 'Pain Relief', price: 5.99, stock: 120 },
  { id: 2, name: 'Ibuprofen 200mg', category: 'Pain Relief', price: 7.49, stock: 85 },
  { id: 3, name: 'Vitamin D3 1000IU', category: 'Vitamins & Supplements', price: 12.99, stock: 200 },
  { id: 4, name: 'Omega-3 Fish Oil', category: 'Vitamins & Supplements', price: 18.50, stock: 150 },
  { id: 5, name: 'Blood Pressure Monitor', category: 'Medical Equipment', price: 45.00, stock: 30 },
  { id: 6, name: 'Digital Thermometer', category: 'Medical Equipment', price: 15.75, stock: 60 },
  { id: 7, name: 'Paracetamol 500mg', category: 'Pain Relief', price: 4.25, stock: 300 },
  { id: 8, name: 'Cough Syrup', category: 'Respiratory', price: 9.99, stock: 45 },
  { id: 9, name: 'Multivitamin Complex', category: 'Vitamins & Supplements', price: 22.00, stock: 90 },
  { id: 10, name: 'Glucose Meter', category: 'Medical Equipment', price: 35.00, stock: 25 },
];

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProducts({ search = '', category = '' } = {}) {
  await delay(200);
  let result = [...products];
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(term));
  }
  if (category) {
    result = result.filter((p) => p.category === category);
  }
  return result;
}

export async function getProduct(id) {
  await delay(150);
  const product = products.find((p) => p.id === Number(id));
  if (!product) throw new Error('Product not found');
  return product;
}

export async function createProduct(data) {
  await delay(250);
  const newProduct = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    ...data,
    stock: Number(data.stock) || 0,
    price: Number(data.price) || 0,
  };
  products.push(newProduct);
  return newProduct;
}
