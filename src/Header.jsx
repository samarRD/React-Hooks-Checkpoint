import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";

const Header = ({ setSearch, setRating }) => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Movies</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link href="#action1">Home</Nav.Link>
          </Nav>

          <Form className="d-flex align-items-center">
            {/* 🔍 Search by title */}
            <Form.Control
              type="search"
              placeholder="Search by title"
              className="me-2"
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* ⭐ Filter by rating */}
            <Form.Select
              className="me-2"
              style={{ width: "160px" }}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value="0">All ratings</option>
              <option value="1">⭐ 1+</option>
              <option value="2">⭐ 2+</option>
              <option value="3">⭐ 3+</option>
              <option value="4">⭐ 4+</option>
              <option value="5">⭐ 5</option>
            </Form.Select>

            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
