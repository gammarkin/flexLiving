import express from 'express';
import axios from 'axios';
import mockData from './mock/data.js';

const router = express.Router();

const HOSTAWAY_CLIENT_ID = process.env.HOSTAWAY_CLIENT_ID;
const HOSTAWAY_CLIENT_SECRET = process.env.HOSTAWAY_CLIENT_SECRET;

const mockResponse = () => ({ status: 'success', result: mockData, count: mockData.length, mock: true });

const auth = async () => {
	try {
		const params = new URLSearchParams();
		params.append('grant_type', 'client_credentials');
		params.append('client_id', HOSTAWAY_CLIENT_ID);
		params.append('client_secret', HOSTAWAY_CLIENT_SECRET);
		params.append('scope', 'general');

		const response = await axios.post('https://api.hostaway.com/v1/accessTokens', params.toString(), {
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
				'Cache-Control': 'no-cache',
			},
		});

		return response.data;
	} catch (error) {
		console.error('Token fetch error:', error.response?.data || error.message);
		return null;
	}
};

router.get('/api/reviews/hostaway', async (req, res) => {
	// Without credentials there is nothing to call: serve the mock data
	if (!HOSTAWAY_CLIENT_ID || !HOSTAWAY_CLIENT_SECRET) {
		return res.status(200).json(mockResponse());
	}

	const token = await auth();

	// Keep the dashboard usable when the token request fails (the error is logged above)
	if (!token?.access_token) {
		return res.status(200).json(mockResponse());
	}

	try {
		const response = await axios.get('https://api.hostaway.com/v1/reviews', {
			headers: {
				'Authorization': `${token.token_type} ${token.access_token}`,
			},
		});

		// The sandbox returns no reviews, so fall back to the mock data for display purposes
		if (!response.data?.result?.length) {
			return res.status(200).json(mockResponse());
		}

		res.status(200).json(response.data);
	} catch (error) {
		console.error('Reviews fetch error:', error.response?.data || error.message);
		res.status(500).json({ error: 'Failed to fetch reviews' });
	}
});

export default router;
