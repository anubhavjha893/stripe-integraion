require('dotenv').config();

class StripeController {
    renderIndex(req, res) {
        res.render('index');
    }

    async processPayment(req, res) {
        const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
        console.log(req.body, "body");
        
        const { amount, currency, source } = req.body;

        try {
            const charge = await stripe.charges.create({
                amount,
                currency,
                source,
            });
            res.render('payment', { transactionId: charge.id });
        } catch (error) {
            res.status(500).send(error);
        }
    }
}

module.exports = StripeController;