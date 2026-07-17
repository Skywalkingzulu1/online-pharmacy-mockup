let orders = [];
let nextId = 1;

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getOrders() {
  await delay(200);
  return [...orders].sort((a, b) => b.id - a.id);
}

export async function placeOrder({ customer, productId, quantity }) {
  await delay(350);
  if (!customer || !productId || !quantity || Number(quantity) <= 0) {
    throw new Error('Invalid order data');
  }

  const product = await import('./products.js').then((m) => m.getProduct(productId));
  const total = product.price * Number(quantity);

  const order = {
    id: nextId++,
    customer,
    product: product.name,
    productId: product.id,
    quantity: Number(quantity),
    total,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  return order;
}

export async function updateOrderStatus(id, status) {
  await delay(200);
  const order = orders.find((o) => o.id === Number(id));
  if (!order) throw new Error('Order not found');
  order.status = status;
  return order;
}
