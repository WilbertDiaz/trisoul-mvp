const giftService = require('../services/giftService');

exports.submitForm = async (req, res) => {
    try {
        const { customer, quiz_raw } = req.body;

        if (!customer || !quiz_raw) {
            return res.status(400).json({ error: "Missing required 'customer' or 'quiz_raw' data." });
        }

        const resultPayload = await giftService.processFormSubmission(customer, quiz_raw);

        res.status(200).json({
            success: true,
            data: resultPayload.assigned_gift
        });
    } catch (error) {
        console.error("Error processing form submission:", error.message);
        res.status(500).json({ error: "Internal server error calculating your gift." });
    }
};
