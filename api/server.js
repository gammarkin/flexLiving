import { json } from 'express';
import express from 'express';
import cors from 'cors';

import 'dotenv/config';

import hostawayAuthPost from './hostaway-token.js';
import googleReviews from './googleReviews.js';

const app = express();

app.use(cors());
app.use(json());
app.use(hostawayAuthPost);
app.use(googleReviews);

app.get('/hi', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:3001');
});

export default app;