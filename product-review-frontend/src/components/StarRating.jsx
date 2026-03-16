import { useState } from "react";

function StarRating({ rating, setRating }) {

  const [hover, setHover] = useState(null);

  return (
    <div className="flex space-x-1">

      {[1,2,3,4,5].map((star) => (

        <span
          key={star}
          className={`cursor-pointer text-2xl ${
            star <= (hover || rating)
              ? "text-yellow-400"
              : "text-gray-300"
          }`}
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(null)}
        >
          ★
        </span>

      ))}

    </div>
  );
}

export default StarRating;