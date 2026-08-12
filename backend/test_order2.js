const fetch = global.fetch || require('node-fetch');
const base = 'http://localhost:5000';

async function run() {
  try {
    // Register (ignore error if exists)
    await fetch(base + '/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test2@local', password: 'password', name: 'Test User 2' })
    }).catch(()=>{});

    // Login
    const loginRes = await fetch(base + '/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test2@local', password: 'password' })
    });
    const loginJson = await loginRes.json();
    if (!loginJson.token) {
      console.error('Login failed:', loginJson);
      process.exit(1);
    }
    const token = loginJson.token;

    // Fetch products
    const productsRes = await fetch(base + '/api/products');
    const products = await productsRes.json();
    if (!products || products.length === 0) {
      console.error('No products available');
      process.exit(1);
    }
    const product = products[0];
    console.log('Using product id', product.id, product.name);

    // Create order with real product id
    const orderRes = await fetch(base + '/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({
        items: [{ productId: product.id, quantity: 1, price: product.price }],
        totalAmount: product.price,
        address: 'Jl. Test No.2'
      })
    });
    const orderJson = await orderRes.json();
    console.log('Order response status:', orderRes.status);
    console.log(orderJson);
  } catch (err) {
    console.error('Error running test:', err);
  }
}

run();
