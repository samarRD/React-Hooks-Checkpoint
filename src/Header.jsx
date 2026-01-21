import React from "react";
import { Link } from "react-router-dom";

const Header = ({ setSearch, rating, setRating }) => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#333",
        color: "#fff",
      }}
    >
      {/* Logo ou titre */}
      <div>
        <Link
          to="/"
          style={{ color: "#fff", textDecoration: "none", fontSize: "20px" }}
        >
          MovieApp
        </Link>
      </div>

      {/* Liens de navigation */}
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Accueil
        </Link>
        {/* Tu peux ajouter d'autres liens ici si nécessaire */}
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Films
        </Link>
      </div>

      {/* Recherche et filtre */}
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Rechercher un film..."
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "5px", borderRadius: "4px", border: "none" }}
        />
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          style={{ padding: "5px", borderRadius: "4px", border: "none" }}
        >
          <option value={0}>Tous</option>
          <option value={1}>1 étoile et plus</option>
          <option value={2}>2 étoiles et plus</option>
          <option value={3}>3 étoiles et plus</option>
          <option value={4}>4 étoiles et plus</option>
          <option value={5}>5 étoiles</option>
        </select>
      </div>
    </nav>
  );
};

export default Header;
