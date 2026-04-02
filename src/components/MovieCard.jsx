function MovieCard({ movie }) {

  const IMG_URL = "https://image.tmdb.org/t/p/w500";

  // rating color logic 
  const getRatingColor = (rating) => {
    if (rating >= 7) return "green";
    if (rating >= 5) return "orange";
    return "red";
  };

  return (
    <div className="movie-card">

      {/* poster */}
      <img
        src={IMG_URL + movie.poster_path}
        alt={movie.title}
      />

      {/* overlay */}
      <div className="overlay">
        <h5>{movie.title}</h5>

        {/* colored rating */}
        <p style={{ color: getRatingColor(movie.vote_average) }}>
          ⭐ {movie.vote_average}
        </p>

        {/* small overview */}
        <small>
          {movie.overview?.slice(0, 80)}...
        </small>
      </div>

    </div>
  );
}

export default MovieCard;