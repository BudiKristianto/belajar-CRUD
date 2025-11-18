const express =  require('express');
const cors = require('cors');
const {sequelize} = require('./models');
const app = express();
const PORT = 3000;
const CategoryRoutes = require('./routes/category.route');
const product = require('./models/product');
const productRoutes = require('./routes/product.route');

app.use(cors());
app.use(express.json());

sequelize.sync()
    .then(() => {
        console.log("mysql db connected")
    })
    .catch(err => {
        console.error("mysql ddb connect failed:", err.message);
    });

app.use ('/category', CategoryRoutes);
app.use('/product', productRoutes);

app.listen(PORT, () => {
    console.log(`server berjalan di http://localhost:${PORT}`);
});