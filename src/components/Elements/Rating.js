export function Rating({ rating }) {
  const ratingArray = Array(5).fill(false);
  for (let i = 0; i < rating; i++) {
    ratingArray[i] = true;
  }
  return (
    <>
      {ratingArray.map((filled, index) => (
        <i key={index} className={`text-lg bi ${filled ? 'bi-star-fill' : 'bi-star'} text-yellow-500 mr-1`}></i>
      ))}
    </>
  );
}
