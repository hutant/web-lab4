const express = require('express');
const productsRouter = require('./api/products.routes');

const app = express();

app.use(express.json());

// health
app.get('/health', (req, res) => {
  res.send('ok');
});

// всі ендпоїнти з openapi.yaml
app.use('/products', productsRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
