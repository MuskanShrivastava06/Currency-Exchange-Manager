
const Exchange = require('../models/Exchange');

async function addExchange(data) {
    const exchange = new Exchange(data);
    await exchange.save();
    return exchange;
}

async function editExchange(id, newData) {
    const exchange = await Exchange.findByIdAndUpdate(id, newData, { new: true });
    return exchange;
}

async function getExchanges() {
    return await Exchange.find();
}



async function convertCurrency(from, to, amount) {
    // Try direct rate
    const direct = await Exchange.findOne({ from, to });
    if (direct) {
        return { from, to, amount, converted: amount * direct.rate };
    }
    // Try reverse rate
    const reverse = await Exchange.findOne({ from: to, to: from });
    if (reverse) {
        return { from, to, amount, converted: amount / reverse.rate };
    }
    return null;
}

module.exports = { addExchange, editExchange, getExchanges, convertCurrency };
