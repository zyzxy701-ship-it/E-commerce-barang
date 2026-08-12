const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, isAdmin } = require('../middleware/auth');

const prisma = new PrismaClient();

// Get all products
router.get('/', async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
});

// Get single product
router.get('/:id', async (req, res) => {
  const product = await prisma.product.findUnique({ where: { id: parseInt(req.params.id) } });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Create product (Admin only)
router.post('/', authenticateToken, isAdmin, async (req, res) => {
  const { name, description, price, imageUrl, stock } = req.body;
  try {
    const product = await prisma.product.create({
      data: { name, description, price: parseFloat(price), imageUrl, stock: parseInt(stock) }
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create product' });
  }
});

// Update product (Admin only)
router.put('/:id', authenticateToken, isAdmin, async (req, res) => {
  const { name, description, price, imageUrl, stock } = req.body;
  try {
    const product = await prisma.product.update({
      where: { id: parseInt(req.params.id) },
      data: { name, description, price: parseFloat(price), imageUrl, stock: parseInt(stock) }
    });
    res.json(product);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update product' });
  }
});

// Delete product (Admin only)
router.delete('/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
