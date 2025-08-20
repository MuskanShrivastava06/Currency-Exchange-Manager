const mongoose = require('mongoose');

const exchangeSchema = new mongoose.Schema({
    from: { type: String, required: true },
    to: { type: String, required: true },
    rate: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Exchange', exchangeSchema);
