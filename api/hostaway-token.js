import express from 'express';
import axios from 'axios';
import mockData from './mock/data.js';

const router = express.Router();

const HOSTAWAY_CLIENT_ID = process.env.HOSTAWAY_CLIENT_ID;
const HOSTAWAY_CLIENT_SECRET = process.env.HOSTAWAY_CLIENT_SECRET;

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
	}
};

router.get('/api/reviews/hostaway', async (req, res) => {
	const { access_token, token_type } = await auth();

	if (!HOSTAWAY_CLIENT_SECRET || HOSTAWAY_CLIENT_ID) {
		return res.status(200).json({ status: 'sucess', result: mockData, count: mockData.length, mock: true });
	}

	try {
		const response = await axios.get('https://api.hostaway.com/v1/reviews', {
			headers: {
				'Authorization': `${token_type} ${access_token}`,
			},
		});

		if (!response.data || !response.data.result.length) {
			// return mock data for now for display purposes

			return res.status(200).json({ status: 'sucess', result: mockData, count: mockData.length, mock: true });
		}

		res.status(200).json(response.data);
	} catch (error) {
		console.error('Reviews fetch error:', error);
		res.status(500).json({ error: 'Failed to fetch reviews' });
	}
});

export default router;
