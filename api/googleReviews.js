import axios from 'axios';
import express from 'express';

import { googleReviewsMock } from './mock/google.js';

function formatSerpapiReviews(data) {
  if (!data || !Array.isArray(data.reviews)) return [];

  return data.reviews.map((review, index) => {
    const guestName = review.user?.name || "Unknown Guest";
    const submittedAt = review.iso_date || null;
    const publicReview = review.extracted_snippet?.original || review.snippet || "No review text provided";
    const rating = review.rating || null;

    let formattedSubmittedAt = submittedAt;
    if (submittedAt) {
      const dateObj = new Date(submittedAt);
      const pad = n => n.toString().padStart(2, '0');
      formattedSubmittedAt = `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())} ${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}:${pad(dateObj.getSeconds())}`;
    }

    return {
      id: index,
      type: "guest-to-host",
      status: "published",
      rating: rating,
      publicReview: publicReview,
      reviewCategory: [
        { category: "cleanliness", rating: review },
        { category: "communication", rating: review },
        { category: "respect_house_rules", rating: review }
      ],
      submittedAt: formattedSubmittedAt,
      guestName: guestName,
      listingName: `${data.place_info?.title} company` || "Unknown Listing company",
      originalData: review
    };
  });
}
async function fetchGoogleReviews(placeId) {
  const apiKey = process.env.SERP_API_KEY;
  const url = `https://serpapi.com/search.json?engine=google_maps_reviews&data_id=${placeId}&hl=en&api_key=${apiKey}&async=true`;

  try {
    const response = await axios.get(url);
    return { ...response.data, result: formatSerpapiReviews(response.data) };
  } catch (error) {
    console.error("Error fetching Google reviews:", error);
    return [];
  }
}

const router = express.Router();

router.get('/api/reviews/google', async (_req, res) => {
  const dataId = process.env.GOOGLE_DATA_ID

  try {
    const reviews = await fetchGoogleReviews(dataId);

    if (reviews.length === 0) {
      return res.status(200).json({
        status: 'success',
        result: formatSerpapiReviews(googleReviewsMock),
        count: googleReviewsMock.reviews.length, mock: true
      });
    }

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ status: false, message: "Failed to fetch Google reviews" });
  }
});

export default router;