import { useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const AddMovie = ({ addMovie }) => {
  const [show, setShow] = useState(false);

  const [movie, setMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
  });

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    addMovie({ ...movie, rating: Number(movie.rating) });
    setShow(false);
    setMovie({ title: "", description: "", posterURL: "", rating: "" });
  };

  return (
    <>
      <Button className="m-3" onClick={() => setShow(true)}>
        ➕ Add Movie
      </Button>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Movie</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Control
              className="mb-2"
              name="title"
              placeholder="Title"
              onChange={handleChange}
            />
            <Form.Control
              className="mb-2"
              name="description"
              placeholder="Description"
              onChange={handleChange}
            />
            <Form.Control
              className="mb-2"
              name="posterURL"
              placeholder="Image URL"
              onChange={handleChange}
            />
            <Form.Control
              className="mb-2"
              name="rating"
              type="number"
              placeholder="Rating (1-5)"
              onChange={handleChange}
            />
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddMovie;
