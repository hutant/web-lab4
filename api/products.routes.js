const express = require('express');
const router = express.Router();
const productService = require('../service/productService');

function toResponse(product) {
  return {
    id: product.id,
    title: product.title,
    price: product.price,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

function mapError(err) {
  return {
    error: err.name || 'Error',
    code: err.code || 'UNKNOWN',
    details: err.details || [],
  };
}

// POST /products
router.post('/', (req, res) => {
  try {
    const product = productService.createProduct(req.body);
    res.status(201).json(toResponse(product));
  } catch (err) {
    if (err.name === 'ValidationError') {
      res.status(400).json(mapError(err));
    } else {
      console.error(err);
      res.status(500).json(mapError(err));
    }
  }
});

// GET /products
router.get('/', (req, res) => {
  const products = productService.getAllProducts().map(toResponse);
  res.json(products);
});

// GET /products/:id
router.get('/:id', (req, res) => {
  try {
    const product = productService.getProductById(req.params.id);
    res.json(toResponse(product));
  } catch (err) {
    if (err.name === 'NotFoundError') {
      res.status(404).json(mapError(err));
    } else {
      console.error(err);
      res.status(500).json(mapError(err));
    }
  }
});

// PUT /products/:id
router.put('/:id', (req, res) => {
  try {
    const product = productService.updateProduct(req.params.id, req.body);
    res.json(toResponse(product));
  } catch (err) {
    if (err.name === 'ValidationError') {
      res.status(400).json(mapError(err));
    } else if (err.name === 'NotFoundError') {
      res.status(404).json(mapError(err));
    } else {
      console.error(err);
      res.status(500).json(mapError(err));
    }
  }
});

// DELETE /products/:id
router.delete('/:id', (req, res) => {
  try {
    productService.deleteProduct(req.params.id);
    res.status(204).send();
  } catch (err) {
    if (err.name === 'NotFoundError') {
      res.status(404).json(mapError(err));
    } else {
      console.error(err);
      res.status(500).json(mapError(err));
    }
  }
});

module.exports = router;
