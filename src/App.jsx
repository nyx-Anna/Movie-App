import { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";

function App() {

  // state to store movies
  const [movies, setMovies] = useState([]);

  // state for search input
  const [search, setSearch] = useState("");

  // API key from .env
  const API_KEY = import.meta.env.VITE_API_KEY;

  // useEffect runs once when component mounts
  useEffect(() => {

    // define function INSIDE useEffect (no ESLint warning )
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
        );

        const data = await res.json();

        // update state with movies
        setMovies(data.results);

      } catch (error) {
        console.log("Error fetching movies:", error);
      }
    };

    fetchMovies();

  }, [API_KEY]); // dependency

  // search function (outside useEffect is fine)
  const searchMovies = async () => {

    if (!search) return;

    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${search}`
      );

      const data = await res.json();

      setMovies(data.results);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container py-4">

      {/* TITLE */}
      <h1 className="text-center mb-4 title">🎬 Movie App</h1>

      {/* SEARCH BAR */}
      <div className="d-flex justify-content-center mb-5">
        <input
          type="text"
          className="form-control w-50 me-2"
          placeholder="Search movies..."
          value={search}

          // update state on typing
          onChange={(e) => setSearch(e.target.value)}

          // press Enter → search
          onKeyDown={(e) => {
            if (e.key === "Enter") searchMovies();
          }}
        />

        <button className="btn btn-danger" onClick={searchMovies}>
          Search
        </button>
      </div>

      {/* MOVIE GRID */}
      <div className="row g-4">
        {movies.map((movie) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={movie.id}>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;