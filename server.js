

const express = require('express');
const mongoose = require('mongoose');
const app = express();
const logger = require('./middlewares/logger');
const exchangeController = require('./controllers/exchangeController');
require('dotenv').config();

app.use(express.json());
app.use(logger);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('MongoDB connection error:', err);
});

// Currency exchange routes
app.post('/exchange', exchangeController.addExchange);
app.put('/exchange/:id', exchangeController.editExchange);
app.get('/exchange', exchangeController.getExchanges);
app.post('/exchange/convert', exchangeController.convertCurrency);

app.get('/test', (req, res) => {
    res.send('Test endpoint');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Currency Exchange Manager running on port ${PORT}`);
});
