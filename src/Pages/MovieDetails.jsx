<div className="details-container">
  <img src={movie.Poster} alt={movie.Title} />

  <div className="details-info">
    <h1>{movie.Title}</h1>
    <p>{movie.Plot}</p>
    <p><strong>IMDB:</strong> {movie.imdbRating}</p>
    <p><strong>Released:</strong> {movie.Released}</p>
  </div>
</div>
