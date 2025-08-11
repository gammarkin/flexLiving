import axios from 'axios';

import { useState, useEffect } from 'react';
import { Box, Rating, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { DatePicker, Select } from 'antd';
import { transformRatedValue } from '@/utils';

const { RangePicker } = DatePicker;

const FIELD_WIDTH = 300;

export default function FilterBar({
  isGoogleReviews, setWantsGoogleReviews,
  isLoading, setLoading,
  reviews, setReviews,
  copy,
}) {
  const [filters, setFilters] = useState({
    rating: 0,
    dateRange: null,
    alignment: 'hostaway',
    detailRating: {
      cleanliness: 0,
      communication: 0,
      respect_house_rules: 0
    },
    sortBy: 'date'
  });

  useEffect(() => {
    const getItems = async () => {
      setLoading(true)

      const res = await axios.get('http://localhost:3001/api/reviews/hostaway');

      setReviews(res.data);
      setLoading(false)
    };

    getItems();
  }, [setReviews]);

  useEffect(() => {
    if (!reviews.result) {
      setReviews(copy);
    }
  }, [reviews, copy, setReviews]);

  const handleFiltersChange = (newFilters) => {
    let filteredItems = copy.result;

    if (newFilters.rating > 0) {
      if (isGoogleReviews && newFilters) {
        filteredItems = filteredItems.filter((item) => {
          return item.rating >= newFilters.rating
        })
      }

      else if (!newFilters && isGoogleReviews) {
        filteredItems = copy
      }

      else {
        filteredItems = filteredItems.filter(item => {
          const overallRating = item.reviewCategory.reduce(
            (acc, category) => acc + transformRatedValue(category.rating), 0
          ) / item.reviewCategory.length;
          return overallRating >= newFilters.rating;
        });
      }
    }

    if (newFilters.detailRating.cleanliness > 0 || newFilters.detailRating.communication > 0 || newFilters.detailRating.respect_house_rules > 0) {
      filteredItems = filteredItems.filter(item => {
        return Object.entries(newFilters.detailRating).every(([cat, val]) => {
          if (!val) return true;
          const category = item.reviewCategory.find(c => c.category === cat);
          if (category) {
            return transformRatedValue(category.rating) >= val;
          }
          return false;
        });
      });
    }

    if (newFilters.sortBy === 'date') {
      filteredItems.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    } else {
      filteredItems.sort((a, b) => {
        const aRating = a.reviewCategory.find(cat => cat.category === newFilters.sortBy);
        const bRating = b.reviewCategory.find(cat => cat.category === newFilters.sortBy);

        if (!aRating || !bRating) return 0;

        return transformRatedValue(bRating.rating) - transformRatedValue(aRating.rating);
      });
    }

    if (newFilters.dateRange) {
      const [start, end] = newFilters.dateRange;

      filteredItems = filteredItems.filter(item => {
        const submittedDate = new Date(item.submittedAt);

        return submittedDate > new Date(start) && submittedDate < new Date(end);
      });
    }

    setReviews({ ...reviews, result: filteredItems || [] });
  };

  return (
    <Box
      component="form"
      sx={{
        border: '1px solid #fff',
        borderRadius: 'var(--radius-2xl)',
        p: 2,
        margin: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        alignContent: 'stretch',
        gap: 2
      }}
    >
      <Box className='flex items-center'>
        <Box sx={{ width: FIELD_WIDTH }}>
          <p className='mb-2 text-xs'>Minimum overall rate:</p>
          <Rating
            value={filters.rating}
            onChange={(_event, newValue) => {
              setFilters({ ...filters, rating: newValue });
              handleFiltersChange({ ...filters, rating: newValue });
            }}
            precision={0.5}
            size="large"
          />
        </Box>

        {!isGoogleReviews && <Box className='flex items-center justify-around'>
          <Box className='mx-3 flex flex-col'>
            <p className='mb-2 px-2 text-xs'>Min Cleanliness</p>
            <Rating
              name="hover-feedback"
              value={filters.detailRating.cleanliness}
              onChange={(_event, newValue) => {
                setFilters({ ...filters, detailRating: { ...filters.detailRating, cleanliness: newValue } });
                handleFiltersChange({ ...filters, detailRating: { ...filters.detailRating, cleanliness: newValue } });
              }}
              precision={0.5}
              size="large"
            />
          </Box>

          <Box className='mx-3 flex flex-col'>
            <p className='mb-2 px-2 text-xs'>Min Communication</p>
            <Rating
              name="hover-feedback"
              value={filters.detailRating.communication}
              onChange={(_event, newValue) => {
                setFilters({ ...filters, detailRating: { ...filters.detailRating, communication: newValue } });
                handleFiltersChange({ ...filters, detailRating: { ...filters.detailRating, communication: newValue } });
              }}
              precision={0.5}
              size="large"
            />
          </Box>

          <Box className='mx-3 flex flex-col'>
            <p className='mb-2 px-2 text-xs'>Min Respect House Rules:</p>
            <Rating
              name="hover-feedback"
              value={filters.detailRating.respect_house_rules}
              onChange={(_event, newValue) => {
                setFilters({ ...filters, detailRating: { ...filters.detailRating, respect_house_rules: newValue } });
                handleFiltersChange({ ...filters, detailRating: { ...filters.detailRating, respect_house_rules: newValue } });
              }}
              precision={0.5}
              size="large"
            />
          </Box>
        </Box>}
      </Box>

      <Box className='flex items-center gap-2'>
        {!isGoogleReviews && <Box sx={{ width: FIELD_WIDTH }}>
          <p className='mb-2 text-xs'>Sort by:</p>
          <Select
            style={{ width: '100%' }}
            value={filters.sortBy}
            onChange={(value) => {
              setFilters({ ...filters, sortBy: value });

              handleFiltersChange({ ...filters, sortBy: value });
            }}
            options={[
              { value: 'date', label: 'Date' },
              { value: 'cleanliness', label: 'Cleanliness' },
              { value: 'communication', label: 'Communication' },
              { value: 'respect_house_rules', label: 'Respect House Rules' },
            ]}
          />
        </Box>}

        <Box sx={{ width: FIELD_WIDTH }}>
          <p className='mb-2 text-xs'>Select Date Range:</p>
          <RangePicker
            style={{ width: '100%' }}
            value={filters.dateRange}
            onChange={(newValue) => {
              setFilters({ ...filters, dateRange: newValue });
              handleFiltersChange({ ...filters, dateRange: newValue });
            }}
            color='secondary'
          />
        </Box>

        <Box sx={{ width: FIELD_WIDTH }}>
          <p className=' mb-2 text-xs'>Channel Reviews:</p>
          <ToggleButtonGroup
            disabled={isLoading}
            className='bg-white h-8'
            value={filters.alignment}
            exclusive
            onChange={(_event, newAlignment) => {
              if (!newAlignment || newAlignment === filters.alignment) return;
              setFilters({ ...filters, alignment: newAlignment });
              handleFiltersChange({ ...filters, alignment: newAlignment });
              setWantsGoogleReviews((prev) => !prev);
            }}
            aria-label="Platform"
            sx={{ width: '100%' }}
          >
            <ToggleButton value="hostaway" sx={{ flex: 1 }}>Hostaway</ToggleButton>
            <ToggleButton value="google" sx={{ flex: 1 }}>Google</ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>
    </Box>
  );
}
