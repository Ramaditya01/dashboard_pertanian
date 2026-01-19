const express = require('express');
const app = express();
const produksiRoutes = require('./routes/produksi');

app.use(express.static('public'));
app.set('view engine', 'ejs');

app.use('/api', produksiRoutes);

app.get('/', (req, res) => {
    res.render('index');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
