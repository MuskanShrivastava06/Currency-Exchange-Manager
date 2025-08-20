// Controller for currency exchanges
const service = require('../services/exchangeService');



exports.addExchange = async (req, res) => {
    const { from, to, rate } = req.body;
    if (!from || !to || typeof rate !== 'number') {
        return res.status(400).json({ error: 'Invalid input' });
    }
    try {
        // Save both directions
        const result1 = await service.addExchange({ from, to, rate });
        const result2 = await service.addExchange({ from: to, to: from, rate: 1 / rate });
        res.json([result1, result2]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.editExchange = async (req, res) => {
    const { id } = req.params;
    const newData = req.body;
    try {
        const result = await service.editExchange(id, newData);
        if (!result) return res.status(404).json({ error: 'Exchange not found' });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.getExchanges = async (req, res) => {
    try {
        const result = await service.getExchanges();
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.convertCurrency = async (req, res) => {
    const { from, to, amount } = req.body;
    if (!from || !to || typeof amount !== 'number') {
        return res.status(400).json({ error: 'Invalid input' });
    }
    try {
        const result = await service.convertCurrency(from, to, amount);
        if (!result) return res.status(404).json({ error: 'Exchange rate not found' });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
