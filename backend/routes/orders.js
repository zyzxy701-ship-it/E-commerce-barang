const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, isAdmin } = require('../middleware/auth');

const prisma = new PrismaClient();

// Create order
router.post('/', authenticateToken, async (req, res) => {
  const { items, totalAmount, address } = req.body;
  const userId = req.user.userId;

  if (!address || typeof address !== 'string' || !address.trim()) {
    return res.status(400).json({ error: 'Alamat wajib diisi' });
  }

  try {
    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount,
        address: address.trim(),
        items: {
          create: items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    });
    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(400).json({ error: 'Failed to create order', details: error.message });
  }
});

// Get user orders
router.get('/my-orders', authenticateToken, async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.userId },
    include: { items: { include: { product: true } } }
  });
  res.json(orders);
});

// ADMIN: Get all orders for confirmation
router.get('/admin/all', authenticateToken, isAdmin, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { 
        user: { select: { name: true, email: true } },
        items: { include: { product: true } } 
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch all orders' });
  }
});

// ADMIN: Confirm order (Update status)
router.put('/admin/confirm/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    const order = await prisma.order.update({
      where: { id: parseInt(req.params.id) },
      data: { status: 'COMPLETED' }
    });
    res.json({ message: 'Order confirmed successfully', order });
  } catch (error) {
    res.status(400).json({ error: 'Failed to confirm order' });
  }
});

module.exports = router;
