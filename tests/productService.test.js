const productService = require('../service/productService');

describe('Product Service', () => {

  test('успішне створення продукту', () => {
    const product = productService.create({
      title: 'Phone',
      price: 500
    });

    expect(product.title).toBe('Phone');
    expect(product.price).toBe(500);
    expect(product.id).toBeDefined();
  });

  test('помилка валідації при відсутньому title', () => {
    try {
      productService.create({
        price: 100
      });
    } catch (err) {
      expect(err.name).toBe('ValidationError');
      expect(err.code).toBe('TITLE_REQUIRED');
    }
  });

});
