import { transformRatedValue } from "./transformRatedValue";

export const searchMinimumRating = (items, minRating, reviews, setReviews) => {
  const filteredItems = items.filter(item => {
    const overallRating = item.reviewCategory.reduce(
      (acc, category) => acc + transformRatedValue(category.rating), 0) / item.reviewCategory.length;
    return overallRating >= minRating;
  });


  setReviews({ ...reviews, result: filteredItems });
};
