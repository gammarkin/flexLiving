'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

import Header from '@/components/header/Header';
import TabReview from '@/components/Tabs/TabReview';
import TabAnalytics from '@/components/Tabs/TabAnalytics';

import { Tab, Box } from '@mui/material';
import { TabContext, TabList, TabPanel } from '@mui/lab';

import { sortByCategories } from '@/utils';

export default function Home() {
  const [items, setItems] = useState({ result: null });
  const [itemsCopy, setItemsCopy] = useState({ result: null });
  const [wantsGoogleReviews, setWantsGoogleReviews] = useState(false);
  const [isLoading, setLoading] = useState(true);

  const [value, setValue] = useState('1');
  const [allGoogleReviews, setAllGoogleReviews] = useState({})
  const [allHostawayReviews, setAllHostawayReviews] = useState({})

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    const getAllReviews = async () => {
      const googleReviews = await axios.get('http://localhost:3001/api/reviews/google');
      const hostawayReviews = await axios.get('http://localhost:3001/api/reviews/hostaway');

      setAllGoogleReviews(googleReviews)
      setAllHostawayReviews(hostawayReviews)
    }

    getAllReviews()
  }, [])

  useEffect(() => {
    const getItems = async () => {
      setLoading(true);

      try {
        if (allGoogleReviews.data || allHostawayReviews.data) {
          if (wantsGoogleReviews) {
            setItems({ ...allGoogleReviews.data, result: sortByCategories(allGoogleReviews.data.result, 'date') });
            setItemsCopy({ ...allGoogleReviews.data, result: sortByCategories(allGoogleReviews.data.result, 'date') });
          } else {

            setItems({ ...allHostawayReviews.data, result: sortByCategories(allHostawayReviews.data.result, 'date') });
            setItemsCopy({ ...allHostawayReviews.data, result: sortByCategories(allHostawayReviews.data.result, 'date') });
          }
        }
      } catch (error) {
        console.error('Error fetching reviews:', error);
        setItems({ result: [] });
        setItemsCopy({ result: [] });
      } finally {
        setLoading(false);
      }
    };

    getItems();
  }, [wantsGoogleReviews, allGoogleReviews, allHostawayReviews]);

  return (
    <div>
      <Header />

      <Box sx={{ width: '100%', typography: 'body1' }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <TabList
              style={{ color: 'white' }}
              textColor='inherit'
              className='bg-[#322107]'
              onChange={handleChange}
              aria-label="lab API tabs example">
              <Tab label="REVIEWS" value="1" />
              <Tab label="ANALYTICS" value="2" />
            </TabList>
          </Box>

          <TabPanel value="1">
            <TabReview
              itemsCopy={itemsCopy}
              items={items}
              setItems={setItems}
              isLoading={isLoading}
              setLoading={setLoading}
              wantsGoogleReviews={wantsGoogleReviews}
              setWantsGoogleReviews={setWantsGoogleReviews}
            />
          </TabPanel>

          <TabPanel value="2">
            <TabAnalytics
              hostawayReviews={allHostawayReviews}
              googleReviews={allGoogleReviews}
            />
          </TabPanel>
        </TabContext>
      </Box>
    </div>
  );
}
