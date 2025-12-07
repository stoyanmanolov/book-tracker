import React, { useState } from "react";
import { BookStatusOptions } from "utils/constants";

function BookCard({
  book,
  isSaved,
  onSave,
  onRemove,
  onRating,
  onStatusChange,
}) {
  const [hoverRating, setHoverRating] = useState(0);
  const [status, setStatus] = useState(book.status || BookStatusOptions[0]);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    onStatusChange(book.id, newStatus);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const activeRating = hoverRating || book.rating?.averageRating || 0;
      let starStyle = {
        fontSize: "1.2rem",
        cursor: book.rating?.currentUserRating ? "default" : "pointer",
      };
      let starChar = "★";
      let color = "#e4e5e9";

      if (activeRating >= i) color = "#ffc107";
      else if (activeRating >= i - 0.5) {
        color = "#ffc107";
        starChar = "☆";
      }

      stars.push(
        <span
          key={i}
          style={{ ...starStyle, color }}
          onClick={() =>
            !book.rating?.currentUserRating && onRating(book.id, i)
          }
          onMouseEnter={() =>
            !book.rating?.currentUserRating && setHoverRating(i)
          }
          onMouseLeave={() =>
            !book.rating?.currentUserRating && setHoverRating(0)
          }
        >
          {starChar}
        </span>
      );
    }
    return stars;
  };

  const displayedRating = hoverRating || book.rating?.averageRating || 0;

  return (
    <div className="card mb-3 shadow-sm">
      <div className="row g-0">
        {book.thumbnail && (
          <div className="col-md-3 d-flex align-items-center justify-content-center">
            <img
              src={book.thumbnail}
              alt={book.title}
              className="img-fluid rounded-start"
              style={{
                maxHeight: "100%",
                width: "auto",
                objectFit: "contain",
              }}
            />
          </div>
        )}
        <div className="col-md-9">
          <div className="card-body">
            <h5 className="card-title">{book.title}</h5>
            <p className="card-text text-muted">{book.authors}</p>
            {book.publishedDate && (
              <p className="card-text text-muted small">
                Published: {book.publishedDate}
              </p>
            )}
            <p className="card-text small" title={book.description}>
              {book.description?.slice(0, 100)}...
            </p>

            {onRating && (
              <div className="mb-2">
                {renderStars()}
                <span className="ms-2 text-muted">
                  {displayedRating.toFixed(1)}/5{" "}
                  {book.rating?.totalRatings
                    ? `(${book.rating?.totalRatings})`
                    : ""}
                </span>
              </div>
            )}

            {isSaved && onStatusChange && (
              <div className="mb-2">
                <label className="me-2">Status:</label>
                <select
                  value={status}
                  onChange={handleStatusChange}
                  className="form-select form-select-sm d-inline-block w-auto"
                >
                  {BookStatusOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            )}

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
