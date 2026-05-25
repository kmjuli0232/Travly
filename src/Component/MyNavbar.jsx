import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import "./MyNavbar.css";

function MyNavbar() {
  return (
    <Navbar expand="lg" className="custom-navbar fixed-top">
      <Container>
        {/* Logo */}
        <Navbar.Brand as={NavLink} to="/" className="logo">
          Travly
        </Navbar.Brand>

        {/* Toggle */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          {/* Links */}
          <Nav className="mx-auto nav-links">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>

            <Nav.Link as={NavLink} to="/destination">
              Destination
            </Nav.Link>

            <Nav.Link as={NavLink} to="/gallery">
              Gallery
            </Nav.Link>

            <Nav.Link as={NavLink} to="/contact">
              Contact
            </Nav.Link>
          </Nav>

          {/* 🔥 Login Button */}
          <NavLink to="/login" className="login-link">
            <button className="start-btn">Login</button>
          </NavLink>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
