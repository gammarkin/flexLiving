import { transformRatedValue } from "./transformRatedValue";

export const handleDetailRatingChange = (categoryName, reviews, setReviews, newValue, copy, prev) => {
  let arr = reviews.result || [];
  if (!arr.length) {
    arr = copy.result || [];
  }

  const updatedPrev = { ...prev, [categoryName]: newValue };

  if (newValue === null && Object.values(updatedPrev).every(val => val === null || val === 0)) {
    return setReviews({ ...reviews, result: copy.result });
  }

  const filteredItems = arr.filter(item => {
    return Object.entries(updatedPrev).every(([cat, val]) => {
      if (!val) return true;
      const category = item.reviewCategory.find(c => c.category === cat);
      if (category) {
        return transformRatedValue(category.rating) >= val;
      }
      return false;
    });
  });

  setReviews({ ...reviews, result: filteredItems });
};
