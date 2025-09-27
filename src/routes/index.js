const express = require('express');
const router = express.Router();
const StripeController = require('../controllers/stripeController');
const stripeController = new StripeController();

router.get('/', stripeController.renderIndex);
router.post('/payment', stripeController.processPayment);

module.exports = router;