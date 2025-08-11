import React from 'react'
import Reviews from '@/components/reviews/Reviews';
import FilterBar from '@/components/filterBar/FilterBar';

export default function TabReview({
  itemsCopy,
  items,
  setItems,
  isLoading,
  setLoading,
  wantsGoogleReviews,
  setWantsGoogleReviews,
}) {
  return (
    <>
      <FilterBar
        copy={itemsCopy}
        reviews={items}
        setReviews={setItems}
        isLoading={isLoading}
        setLoading={setLoading}
        isGoogleReviews={wantsGoogleReviews}
        setWantsGoogleReviews={setWantsGoogleReviews}
      />

      <Reviews items={items} loading={isLoading} isGoogleReviews={wantsGoogleReviews} />
    </>
  )
}
