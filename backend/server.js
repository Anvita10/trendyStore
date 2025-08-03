const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('./middleware/corsConfig');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors)
app.use('/uploads', express.static('uploads'));
;

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send('hello');
});

app.listen(5000, () => console.log('Backend running on port 5000'));
