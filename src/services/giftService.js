const axios = require('axios');
const recommendations = require('../data/recommendations.json');

class GiftService {
    async processFormSubmission(customer, quiz_raw) {
        const calculatedCode = `${quiz_raw.q1}-${quiz_raw.q2}-${quiz_raw.q3}`;
        const assigned_gift = this.findRecommendation(calculatedCode);

        const payload = {
            customer,
            quiz_raw,
            decision_logic: { calculatedCode },
            assigned_gift
        };

        if (process.env.N8N_WEBHOOK_URL) {
            try {
                await axios.post(process.env.N8N_WEBHOOK_URL, payload);
                console.log("Successfully triggered n8n webhook");
            } catch (error) {
                console.error("Failed to trigger n8n webhook:", error.message);
                // Do not throw; gracefully fallback for frontend experience
            }
        } else {
            console.log("No N8N_WEBHOOK_URL specified. Skipping webhook trigger.");
        }

        return payload;
    }

    findRecommendation(code) {
        const vParts = code.split('-');

        for (const rec of recommendations) {
            const pParts = rec.decisionPattern.split('-');
            let isMatch = true;
            for (let i = 0; i < 3; i++) {
                if (pParts[i] !== '*' && pParts[i] !== vParts[i]) {
                    isMatch = false;
                    break;
                }
            }

            if (isMatch) {
                return {
                    label: rec.recommendationLabel,
                    category: rec.recommendationCategory,
                    text: rec.recommendationText,
                    imageUrls: rec.imageUrls
                };
            }
        }

        // Ultimate fallback if no pattern matched
        return {
            label: "TriSoul Signature Experience",
            category: "Experience",
            text: "A beautiful curated experience for your special person.",
            imageUrls: ["/images/default.jpg"]
        };
    }
}

module.exports = new GiftService();
