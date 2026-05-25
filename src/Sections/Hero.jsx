import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { NavLink } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <div className="hero-section">
      {/* Overlay */}
      <div className="overlay"></div>

      {/* Content */}
      <Container className="hero-content text-center text-white">
        <div className="tag-line">YOUR ADVENTURE AWAITS</div>

        <h1 className="hero-title">
          Journey Beyond <br />
          the Ordinary
        </h1>

        <p className="hero-text">
          Explore breathtaking destinations and unforgettable travel experiences
          around the world.
        </p>

        <div className="mt-4">
          <NavLink to="/destination">
            <Button variant="success" className="me-3 px-4 py-3 rounded-pill">
              Begin Your Trip
            </Button>
          </NavLink>

          <NavLink to="/gallery">
            <Button variant="outline-light" className="px-4 py-3 rounded-pill">
              Browse Packages
            </Button>
          </NavLink>
        </div>
      </Container>
    </div>
  );
}

export default Hero;
