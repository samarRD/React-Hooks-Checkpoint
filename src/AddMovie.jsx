import React, { useState } from "react";

const AddMovie = ({ movies, setMovies }) => {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 1,
    trailerURL: "",
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMovie.title.trim() === "") return;
    setMovies([...movies, newMovie]);
    setNewMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: 1,
      trailerURL: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ margin: "20px", textAlign: "center" }}
    >
      <input
        type="text"
        name="title"
        placeholder="Titre"
        value={newMovie.title}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={newMovie.description}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="posterURL"
        placeholder="URL de l'affiche"
        value={newMovie.posterURL}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="rating"
        min="1"
        max="5"
        value={newMovie.rating}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="trailerURL"
        placeholder="URL bande-annonce (embed)"
        value={newMovie.trailerURL}
        onChange={handleChange}
        required
      />
      <button type="submit">Ajouter Film</button>
    </form>
  );
};

export default AddMovie;
