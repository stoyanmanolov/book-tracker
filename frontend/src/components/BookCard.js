import React, { useState } from "react";

function BookCard({
  book,
  isSaved,
  onSave,
  onRemove,
  rating = 0,
  onRating,
  totalRatings,
  isRated = false,
}) {
  const [hoverRating, setHoverRating] = useState(0);

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const activeRating = hoverRating || rating;
      let starStyle = { fontSize: "1.2rem", cursor: isRated ? "default" : "pointer" };
      let starChar = "★";
      let color = "#e4e5e9"; // empty star

      if (activeRating >= i) {
        color = "#ffc107"; // full star
      } else if (activeRating >= i - 0.5) {
        color = "#ffc107"; // half star (can use ☆ if you want a half-star visual)
        starChar = "☆";
      }

      stars.push(
        <span
          key={i}
          style={{ ...starStyle, color }}
          onClick={() => !isRated && onRating(book.id, i)}
          onMouseEnter={() => !isRated && setHoverRating(i)}
          onMouseLeave={() => !isRated && setHoverRating(0)}
        >
          {starChar}
        </span>
      );
    }
    return stars;
  };

  const displayedRating = hoverRating || rating;

  return (
    <div className="card mb-3 shadow-sm">
      <div className="row g-0">
        {book.thumbnail && (
          <div className="col-md-3">
            <img
              src={book.thumbnail}
              alt={book.title}
              className="img-fluid rounded-start"
            />
          </div>
        )}
        <div className="col-md-9">
          <div className="card-body">
            <h5 className="card-title">{book.title}</h5>
            <p className="card-text text-muted">{book.authors}</p>
            <p className="card-text small">
              {book.description?.slice(0, 100)}...
            </p>

            <div className="mb-2">
              {renderStars()}
              <span className="ms-2 text-muted">
                {displayedRating.toFixed(1)}/5 ({totalRatings})
              </span>
            </div>

            {!isSaved ? (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => onSave(book)}
              >
                Save Book
              </button>
            ) : (
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onRemove(book.id)}
              >
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
