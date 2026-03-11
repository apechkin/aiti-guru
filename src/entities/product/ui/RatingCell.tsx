interface RatingCellProps {
  rating: number
}

export function RatingCell({ rating }: RatingCellProps) {
  return (
    <div>
      <span
        className={`font-open-sans text-base leading-normal font-normal ${rating < 3 ? 'text-rating-bad' : 'text-black'}`}
      >
        {rating.toFixed(1)}
      </span>
      <span className="font-open-sans text-base leading-normal font-normal text-black">/5</span>
    </div>
  )
}
