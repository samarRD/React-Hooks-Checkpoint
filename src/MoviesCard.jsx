import React from "react";
import Card from "react-bootstrap/Card";

const MoviesCard = ({ title, description, posterURL, rating }) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={posterURL} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text>{rating}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default MoviesCard;
