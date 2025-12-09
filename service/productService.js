const Product = require('../domain/product');

let products = [];
let nextId = 1;

function validateCreate(data) {
  const errors = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push({ field: 'title', message: 'Title is required' });
  }

  if (data.price == null || typeof data.price !== 'number') {
    errors.push({ field: 'price', message: 'Price must be a number' });
  }

  return errors;
}

function makeError(name, code, details) {
  const err = new Error(code);
  err.name = name;
  err.code = code;
  err.details = details || [];
  return err;
}

function createProduct(dto) {
  const errors = validateCreate(dto);

  if (errors.length) {
    // якщо є помилка по title — віддаємо спеціальний код
    const hasTitleError = errors.some(e => e.field === 'title');
    const code = hasTitleError ? 'TITLE_REQUIRED' : 'VALIDATION_FAILED';

    throw makeError('ValidationError', code, errors);
  }

  const now = new Date();
  const product = new Product({
    id: String(nextId++),
    title: dto.title,
    price: dto.price,
    createdAt: now,
    updatedAt: now,
  });

  products.push(product);
  return product;
}

function getAllProducts() {
  return products;
}

function getProductById(id) {
  const product = products.find(p => p.id === String(id));
  if (!product) {
    throw makeError('NotFoundError', 'PRODUCT_NOT_FOUND', []);
  }
  return product;
}

function updateProduct(id, dto) {
  const index = products.findIndex(p => p.id === String(id));
  if (index === -1) {
    throw makeError('NotFoundError', 'PRODUCT_NOT_FOUND', []);
  }

  if (
    dto.title !== undefined &&
    (typeof dto.title !== 'string' || dto.title.trim() === '')
  ) {
    throw makeError('ValidationError', 'VALIDATION_FAILED', [
      { field: 'title', message: 'Title must be non-empty string' },
    ]);
  }

  if (dto.price !== undefined && typeof dto.price !== 'number') {
    throw makeError('ValidationError', 'VALIDATION_FAILED', [
      { field: 'price', message: 'Price must be a number' },
    ]);
  }

  const product = products[index];
  if (dto.title !== undefined) product.title = dto.title;
  if (dto.price !== undefined) product.price = dto.price;
  product.updatedAt = new Date();

  return product;
}

function deleteProduct(id) {
  const index = products.findIndex(p => p.id === String(id));
  if (index === -1) {
    throw makeError('NotFoundError', 'PRODUCT_NOT_FOUND', []);
  }
  products.splice(index, 1);
}

// для тестів
function _clearAll() {
  products = [];
  nextId = 1;
}

module.exports = {
  create: createProduct,
  getAll: getAllProducts,
  getById: getProductById,
  update: updateProduct,
  remove: deleteProduct,
  _clearAll,
};
