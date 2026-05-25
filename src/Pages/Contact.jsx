
import { Container, Row, Col, Form, Button,Breadcrumb } from "react-bootstrap";
import {
  GeoAlt,
  EnvelopeAt,
  Phone,
  CalendarCheck,
  Facebook,
  TwitterX,
  Instagram,
  Linkedin,
  Youtube,
  ArrowRightCircleFill,
} from "react-bootstrap-icons";
import"./Contact.css"

function Contact(){
    return (
      <>
        <div className="page-tital">
          <div className="overlay"></div>

          <Container className="about-content text-center text-white ">
            <h1 className="about-tital">Contact</h1>

            <p className="about-text">
              Esse dolorum voluptatum ullam est sint nemo et est ipsa porro
              placeat quibusdam quia assumenda numquam molestias.
            </p>

            <div className="d-flex justify-content-center mt-5">
              <Breadcrumb className="fs-4 custom-breadcrumb">
                <Breadcrumb.Item href="/">Home</Breadcrumb.Item>

                <Breadcrumb.Item active className="text-white ">
                  Contact
                </Breadcrumb.Item>
              </Breadcrumb>
            </div>
          </Container>
        </div>
        <section className="contact-section py-5">
          <Container>
            {/* Top Info Cards */}
            <Row className="g-4 mb-5">
              <Col lg={3} md={6}>
                <div className="info-tile">
                  <div className="tile-icon">
                    <GeoAlt />
                  </div>
                  <h4>Visit Us</h4>
                  <p>2718 Maple Avenue, Portland, OR 97205</p>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="info-tile">
                  <div className="tile-icon">
                    <EnvelopeAt />
                  </div>
                  <h4>Write to Us</h4>
                  <p>hello@example.com</p>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="info-tile">
                  <div className="tile-icon">
                    <Phone />
                  </div>
                  <h4>Ring Us</h4>
                  <p>+1 (555) 876-5432</p>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="info-tile">
                  <div className="tile-icon">
                    <CalendarCheck />
                  </div>
                  <h4>Availability</h4>
                  <p>Mon - Fri: 8AM - 6PM</p>
                </div>
              </Col>
            </Row>

            {/* Contact part */}
            <Row className="g-4">
              {/* map Side */}
              <Col lg={5}>
                <div className="map-wrapper">
                  <iframe
                    title="map"
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d48389.78314118045!2d-74.006138!3d40.710059!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1676961268712!5m2!1sen!2sus"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>

                {/* icon Bar */}
                <div className="connect-bar">
                  <span className="connect-label">Stay Connected</span>

                  <div className="connect-icons">
                    <a href="/">
                      <Facebook />
                    </a>

                    <a href="/">
                      <TwitterX />
                    </a>

                    <a href="/">
                      <Instagram />
                    </a>

                    <a href="/">
                      <Linkedin />
                    </a>

                    <a href="/">
                      <Youtube />
                    </a>
                  </div>
                </div>
              </Col>

              {/* form Side */}
              <Col lg={7}>
                <div className="form-card">
                  <div className="form-header">
                    <h3>Drop Us a Line</h3>

                    <p>
                      Proin gravida nibh vel velit auctor aliquet. Aenean
                      sollicitudin lorem quis bibendum auctor nisi elit
                      consequat.
                    </p>
                  </div>

                  <Form>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-bold">Your Name</Form.Label>

                          <Form.Control type="text" placeholder="Name" />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-bold">
                            Email Address
                          </Form.Label>

                          <Form.Control
                            type="email"
                            placeholder="jane@example.com"
                          />
                        </Form.Group>
                      </Col>

                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label className="fw-bold">
                            Subject Line
                          </Form.Label>

                          <Form.Control
                            type="text"
                            placeholder="How can we help?"
                          />
                        </Form.Group>
                      </Col>

                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label className="fw-bold ">
                            Your Message
                          </Form.Label>

                          <Form.Control
                            as="textarea"
                            rows={5}
                            placeholder="Tell us what's on your mind..."
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Button className="btn-dispatch mt-4">
                      <span>Dispatch Message</span>
                      <ArrowRightCircleFill className="ms-2" />
                    </Button>
                  </Form>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      </>
    );
};

export default Contact;