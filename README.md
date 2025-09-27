# Stripe EJS App

This is a basic Node.js application that integrates Stripe for payment processing using EJS as the templating engine.

## Project Structure

```
stripe-ejs-app
├── src
│   ├── app.js                # Entry point of the application
│   ├── routes
│   │   └── index.js          # Route definitions
│   ├── controllers
│   │   └── stripeController.js # Controller for handling Stripe logic
│   └── views
│       ├── index.ejs         # Home page template
│       └── payment.ejs       # Payment confirmation template
├── package.json               # NPM configuration file
└── README.md                  # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd stripe-ejs-app
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up your Stripe account:**
   - Create a Stripe account at [Stripe](https://stripe.com).
   - Obtain your API keys from the Stripe dashboard.

4. **Configure environment variables:**
   - Create a `.env` file in the root directory and add your Stripe secret key:
     ```
     STRIPE_SECRET_KEY=your_secret_key
     ```

5. **Run the application:**
   ```
   npm start
   ```

6. **Access the application:**
   - Open your browser and navigate to `http://localhost:3000`.

## Usage

- The home page (`/`) allows users to initiate a payment.
- After submitting the payment form, users will be redirected to the payment confirmation page (`/payment`), which displays the result of the payment process.

## License

This project is licensed under the MIT License.