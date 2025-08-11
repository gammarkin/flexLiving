export const transformRatedValue = (rating) => {
  if (rating < 1) return 1;
  if (rating > 10) return 5;

  return Math.round((rating / 2) * 2) / 2;
};