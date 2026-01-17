const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const CASHFREE_URL =
	process.env.CASHFREE_ENV === 'PROD'
		? 'https://api.cashfree.com/pg'
		: 'https://sandbox.cashfree.com/pg';

const headers = {
	'x-client-id': process.env.CASHFREE_APP_ID,
	'x-client-secret': process.env.CASHFREE_SECRET_KEY,
	'x-api-version': process.env.CASHFREE_API_VERSION || '2022-09-01',
	'Content-Type': 'application/json',
};

const createOrder = async (req, res) => {
	try {
		const {
			orderPrice,
			customerId,
			customerPhone,
			customerName,
			customerEmail,
		} = req.body;

		const orderId = 'ORDER_' + Date.now();

		const payload = {
			order_id: orderId,
			order_amount: parseFloat(orderPrice),
			order_currency: 'INR',
			customer_details: {
				customer_id: customerId || 'guest_' + Date.now(),
				customer_phone: customerPhone || '9999999999',
				customer_name: customerName || 'Guest User',
				customer_email: customerEmail || 'guest@example.com',
			},
			order_meta: {
				return_url:
					'http://localhost:5173/cart?order_id={order_id}&status=success',
			},
		};

		const response = await axios.post(`${CASHFREE_URL}/orders`, payload, {
			headers,
		});
		res.json(response.data);
	} catch (error) {
		console.error(
			'Error creating order:',
			error.response?.data || error.message,
		);
		res.status(500).json({
			error: 'Payment initialization failed',
			details: error.response?.data || error.message,
		});
	}
};

const verifyPayment = async (req, res) => {
	try {
		const { orderId } = req.body;
		const response = await axios.get(`${CASHFREE_URL}/orders/${orderId}`, {
			headers,
		});
		res.json(response.data);
	} catch (error) {
		console.error(
			'Error verifying payment:',
			error.response?.data || error.message,
		);
		res.status(500).json({ error: 'Verification failed' });
	}
};

module.exports = { createOrder, verifyPayment };
