import MoviesList from "./MoviesList";

const MoviesFilter = ({ movies, search, rating }) => {
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase()) &&
      movie.rating >= Number(rating),
  );

  return <MoviesList movies={filteredMovies} />;
};

export default MoviesFilter;
