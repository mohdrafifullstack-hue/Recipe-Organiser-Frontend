import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router";
const Header = () => {
  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/" className="text-dark">
          Recipe Organiser
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/listing" className="text-primary">Recipes</Nav.Link>
            <Nav.Link as={Link} to="/addRecipe" className="text-primary">Add Recipe</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
