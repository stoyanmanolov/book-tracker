import React from "react";

function BookCard({ book, onSave, onDelete, isSearchResult }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="row g-0">
        {book.thumbnail && (
          <div className="col-md-3">
            <img src={book.thumbnail} alt={book.title} className="img-fluid rounded-start" />
          </div>
        )}
        <div className="col-md-9">
          <div className="card-body">
            <h5 className="card-title">{book.title}</h5>
            <p className="card-text text-muted">{book.authors}</p>
            <p className="card-text small">{book.description?.slice(0, 100)}...</p>
            {isSearchResult ? (
              <button className="btn btn-sm btn-primary" onClick={() => onSave(book)}>
                Save Book
              </button>
            ) : (
              <button className="btn btn-sm btn-danger" onClick={() => onDelete(book.id)}>
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;