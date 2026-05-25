import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import"./Footer.css"

function Footer() {
  return (
    <footer className="footer-dark">
      <Container>
        <Row className="gy-4 footer-top">
          {/* Address */}
          <Col lg={3} md={6}>
            <div className="footer-box">
              <i className="bi bi-geo-alt footer-icon"></i>
              <h5>Address</h5>
              <p>A108 Adam Street</p>
              <p>New York, NY 535022</p>
            </div>
          </Col>

          {/* Contact */}
          <Col lg={3} md={6}>
            <div className="footer-box">
              <i className="bi bi-telephone footer-icon"></i>
              <h5>Contact</h5>
              <p>
                <b>Phone:</b> +1 5589 55488 55
              </p>
              <p>
                <b>Email:</b> info@example.com
              </p>
            </div>
          </Col>

          {/* Hours */}
          <Col lg={3} md={6}>
            <div className="footer-box">
              <i className="bi bi-clock footer-icon"></i>
              <h5>Opening Hours</h5>
              <p>
                <b>Mon-Sat:</b> 11AM - 23PM
              </p>
              <p>
                <b>Sunday:</b> Closed
              </p>
            </div>
          </Col>

          {/* Social */}
          <Col lg={3} md={6}>
            <div className="footer-box">
              <h5>Follow Us</h5>

              <div className="social-icons">
                <a href="#">
                  <i className="bi bi-twitter-x"></i>
                </a>
                <a href="#">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#">
                  <i className="bi bi-linkedin"></i>
                </a>
              </div>
            </div>
          </Col>
        </Row>

        {/* Divider */}
        <div className="footer-line"></div>

        {/* Bottom */}
        <div className="footer-bottom text-center">
          <p>
            © Copyright <b>Travely</b> All Rights Reserved
          </p>
          <small>
            Designed by <span>BootstrapMade</span>
          </small>
        </div>
      </Container>

      {/* Scroll Top Button */}
      <a href="#top" className="scroll-top">
        <i className="bi bi-arrow-up"></i>
      </a>
    </footer>
  );
}

export default Footer;
