import React from "react";
import { Link } from "react-router-dom";

const MoviesFilter = ({ movies, search, rating }) => {
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase()) &&
      movie.rating >= rating,
  );

  return (
    <div
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
    >
      {filteredMovies.map((movie) => (
        <Link
          key={movie.title}
          to={`/movies/${movie.title}`}
          style={{ textDecoration: "none", color: "black", margin: "10px" }}
        >
          <div
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "200px",
              borderRadius: "5px",
              boxShadow: "2px 2px 5px rgba(0,0,0,0.2)",
              textAlign: "center",
            }}
          >
            <img src={movie.posterURL} alt={movie.title} width="180" />
            <h3>{movie.title}</h3>
            <p>Rating: {movie.rating}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default MoviesFilter;
