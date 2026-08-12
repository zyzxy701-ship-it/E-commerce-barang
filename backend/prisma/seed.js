const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const products = [
    // Elektronik
    { name: 'Laptop Gaming ASUS ROG', description: 'RTX 4060, Intel i7 Gen 13, 16GB RAM', price: 18500000, category: 'Elektronik', imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45', stock: 10 },
    { name: 'iPhone 15 Pro Max', description: '256GB, Titanium Blue, Kamera 48MP', price: 22000000, category: 'Elektronik', imageUrl: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba3f21', stock: 15 },
    { name: 'Monitor LG 24 Inch', description: '75Hz, IPS Panel, Full HD', price: 1250000, category: 'Elektronik', imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf', stock: 30 },
    
    // Fashion
    { name: 'Jaket Hoodie Green Tokopedia', description: 'Bahan katun tebal, warna hijau asli', price: 150000, category: 'Fashion', imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', stock: 50 },
    { name: 'Sepatu Sneakers Putih', description: 'Gaya casual, ringan dan empuk', price: 450000, category: 'Fashion', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff', stock: 40 },
    { name: 'Kacamata Hitam Anti UV', description: 'Frame besi, lensa polarized', price: 85000, category: 'Fashion', imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f', stock: 100 },
    
    // Rumah Tangga
    { name: 'Air Fryer 4L', description: 'Masak tanpa minyak, hemat listrik', price: 750000, category: 'Rumah Tangga', imageUrl: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707', stock: 25 },
    { name: 'Lampu Meja LED', description: '3 mode warna, touch sensor', price: 120000, category: 'Rumah Tangga', imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c', stock: 60 },
    
    // Gaming
    { name: 'Keyboard Mechanical RGB', description: 'Blue switch, anti-ghosting', price: 350000, category: 'Gaming', imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae', stock: 20 },
    { name: 'Mouse Gaming Wireless', description: '10000 DPI, sensor optik akurat', price: 250000, category: 'Gaming', imageUrl: 'https://images.unsplash.com/photo-1527814732934-719533224401', stock: 45 },
    { name: 'PlayStation 5 Slim', description: '1TB SSD, DualSense Controller', price: 8900000, category: 'Gaming', imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3', stock: 8 },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log('Database Tokopedia berhasil diisi!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
