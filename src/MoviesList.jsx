import MoviesCard from "./MoviesCard";
import "./style.css";

const MoviesList = ({ movies }) => {
  return (
    <div className="movies-list">
      {movies.map((movie, index) => (
        <MoviesCard key={index} {...movie} />
      ))}
    </div>
  );
};

export default MoviesList;
