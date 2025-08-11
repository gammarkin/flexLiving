import { transformRatedValue } from './transformRatedValue';

export function sortByCategories(items, category) {
  if (category === 'date') {
    return items.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  }

  return items.sort((a, b) => {
    const aRating = a.reviewCategory.find(cat => cat.category === category);
    const bRating = b.reviewCategory.find(cat => cat.category === category);

    if (!aRating || !bRating) return 0; // If either item doesn't have the category, keep original order

    return transformRatedValue(bRating.rating) - transformRatedValue(aRating.rating);
  });
}
