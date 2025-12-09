class Product {
  constructor({ id, title, price, createdAt = new Date(), updatedAt = new Date() }) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = Product;
