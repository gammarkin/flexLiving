import { useEffect, useState } from 'react'
import axios from 'axios';

import { BarChart } from '@mui/x-charts/BarChart';

export default function TabAnalytics({ googleReviews, hostawayReviews }) {
  const [chartData, setChartData] = useState({
    xAxis: [{ data: ['Google', 'Hostaway', 'Total'] }],
    series: []
  });

  const [reviewChartData, setReviewChartData] = useState({
    xAxis: [{ data: [] }],
    series: []
  })

  useEffect(() => {
    const getAllItemsAndFormat = async () => {
      if (!googleReviews.data) return
      if (!hostawayReviews.data) return

      const googleData = googleReviews.data.result;
      const hostawayData = hostawayReviews.data.result;

      const googleGuestToHost = googleData.filter(r => r.type === 'guest-to-host').length;
      const hostawayHostToGuest = hostawayData.filter(r => r.type === 'host-to-guest').length;

      const totalGoogle = googleData.length;
      const totalHostaway = hostawayData.length;

      setChartData({
        xAxis: [{ data: ['Google', 'Hostaway', 'Total'] }],
        series: [
          {
            label: 'Guest to Host',
            data: [googleGuestToHost, 0, googleGuestToHost]
          },
          {
            label: 'Host to Guest',
            data: [0, hostawayHostToGuest, hostawayHostToGuest]
          },
          {
            label: 'All Reviews',
            data: [totalGoogle, totalHostaway, totalGoogle + totalHostaway]
          }
        ]
      });
    };

    const getAllReviewsAndFormat = async () => {
      const googleData = googleReviews.data.result;
      const hostawayData = hostawayReviews.data.result;

      const listings = [];
      const serviceData = [];
      const foodData = [];
      const atmosphereData = [];

      const cleanlinessData = [];
      const communicationData = [];
      const rulesData = [];

      googleData.forEach((review) => {
        const name = review.originalData?.place_info?.title || "Unknown Google";
        const d = review.originalData?.details;

        if (d) {
          listings.push(name);
          serviceData.push(d.service ?? 0);
          foodData.push(d.food ?? 0);
          atmosphereData.push(d.atmosphere ?? 0);
        }
      });

      hostawayData.forEach((review) => {
        const name = review.listingName || "Unknown Hostaway";
        listings.push(name);

        const getRating = (cat) =>
          review.reviewCategory.find((c) => c.category === cat)?.rating ?? 0;

        cleanlinessData.push(getRating("cleanliness"));
        communicationData.push(getRating("communication"));
        rulesData.push(getRating("respect_house_rules"));
      });

      setReviewChartData({
        xAxis: [{ data: listings }],
        series: [
          {
            label: "Service",
            data: serviceData
          },
          {
            label: "Food",
            data: foodData
          },
          {
            label: "Atmosphere",
            data: atmosphereData
          },
          {
            label: "Cleanliness",
            data: cleanlinessData
          },
          {
            label: "Communication",
            data: communicationData
          },
          {
            label: "House Rules",
            data: rulesData
          }
        ]
      });
    };



    getAllItemsAndFormat();
    getAllReviewsAndFormat();
  }, [googleReviews, hostawayReviews])

  return (
    <div>
      <h1 className='my-2 text-4xl text-center'>Quantity of reviews by channel</h1>
      <BarChart
        xAxis={chartData.xAxis}
        series={chartData.series}
        height={300}
        className='mb-12'
      />

      <h1 className='my-2 text-4xl text-center'>Review by location</h1>
      <BarChart
        xAxis={reviewChartData.xAxis}
        series={reviewChartData.series}
        height={400}
      />
    </div>
  )
}
