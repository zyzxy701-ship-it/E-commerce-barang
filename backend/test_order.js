const fetch = global.fetch || require('node-fetch');
const base = 'http://localhost:5000';

async function run() {
  try {
    // Register (ignore error if exists)
    await fetch(base + '/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@local', password: 'password', name: 'Test User' })
    }).catch(()=>{});

    // Login
    const loginRes = await fetch(base + '/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@local', password: 'password' })
    });
    const loginJson = await loginRes.json();
    if (!loginJson.token) {
      console.error('Login failed:', loginJson);
      process.exit(1);
    }
    console.log('Got token');

    const token = loginJson.token;

    // Create order
    const orderRes = await fetch(base + '/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({
        items: [{ productId: 1, quantity: 1, price: 100 }],
        totalAmount: 100,
        address: 'Jl. Test No.1'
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
