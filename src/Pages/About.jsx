import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import Card from "react-bootstrap/Card";
import "./About.css";

function About() {
  return (
    <>
    {/* about home page */}
      <div className="page-tital">
        <div className="overlay"></div>

        <Container className="about-content text-center text-white ">
          <h1 className="about-tital">About</h1>

          <p className="about-text">
            Esse dolorum voluptatum ullam est sint nemo et est ipsa porro
            placeat quibusdam quia assumenda numquam molestias.
          </p>

          <div className="d-flex justify-content-center mt-5">
            <Breadcrumb className="fs-4 custom-breadcrumb">
              <Breadcrumb.Item href="/" >
                Home
              </Breadcrumb.Item>

              <Breadcrumb.Item active className="text-white ">
                About
              </Breadcrumb.Item>
            </Breadcrumb>
          </div>
        </Container>
      </div>

      {/* About Info Section */}

      <section className="about-section">
        <Container>
          <Row className="g-5 align-items-center">
            {/* Images */}
            <Col lg={5}>
              <Row className="g-3">
                <Col xs={6}>
                  <img
                    src="https://bootstrapmade.com/content/demo/Travely/assets/img/travel/showcase-7.webp"
                    alt=""
                    className="img-fluid about-img"
                  />
                </Col>

                <Col xs={6} className="img-top">
                  <img
                    src="https://bootstrapmade.com/content/demo/Travely/assets/img/travel/misc-5.webp"
                    alt=""
                    className="img-fluid about-img"
                  />
                </Col>
              </Row>
            </Col>

            {/* Text */}
            <Col lg={7}>
              <span className="about-subtitle">Who We Are</span>

              <h2 className="about-heading">
                Building Memorable Adventures Since 2015
              </h2>

              <p className="about-para">
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
                aut fugit, sed quia consequuntur magni dolores eos qui ratione
                voluptatem sequi nesciunt.
              </p>

              <p className="about-paraa">
                Ut enim ad minima veniam, quis nostrum exercitationem ullam
                corporis suscipit laboriosam, nisi ut aliquid ex ea commodi
                consequatur. Quis autem vel eum iure reprehenderit qui in ea
                voluptate velit esse quam nihil molestiae consequatur.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* state section */}
      <section className="stats-section">
        <Container>
          <Row className="stats-row text-center text-white">
            <Col md={3}>
              <div className="stat-box">
                <h2>420+</h2>
                <p>ADVENTURES LED</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="stat-box">
                <h2>30+</h2>
                <p>DESTINATIONS</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="stat-box">
                <h2>12K+</h2>
                <p>HAPPY EXPLORERS</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="stat-box">
                <h2>4.9</h2>
                <p>AVERAGE RATING</p>
              </div>
            </Col>
          </Row>

          {/* cards  section*/}

          <Row className="g-4 mt-5">
            {/* Card 1 */}
            <Col lg={4} md={6}>
              <Card className="travel-card border-0 h-100">
                <Card.Body className="travel-card-body">
                  <div className="travel-icon">
                    <i className="bi bi-award"></i>
                  </div>

                  <h3 className="travel-heading">Certified Travel Experts</h3>

                  <p className="travel-text">
                    Temporibus autem quibusdam et aut officiis debitis aut rerum
                    necessitatibus saepe eveniet
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col lg={4} md={6}>
              <Card className="travel-card border-0 h-100">
                <Card.Body className="travel-card-body">
                  <div className="travel-icon">
                    <i className="bi bi-headset"></i>
                  </div>

                  <h3 className="travel-heading">Round-the-Clock Assistance</h3>

                  <p className="travel-text">
                    Nam libero tempore cum soluta nobis est eligendi optio
                    cumque nihil impedit
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3 */}
            <Col lg={4} md={6}>
              <Card className="travel-card border-0 h-100">
                <Card.Body className="travel-card-body">
                  <div className="travel-icon">
                    <i className="bi bi-shield-check"></i>
                  </div>

                  <h3 className="travel-heading">Unbeatable Value Promise</h3>

                  <p className="travel-text">
                    Itaque earum rerum hic tenetur a sapiente delectus ut aut
                    reiciendis
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 4 */}
            <Col lg={4} md={6}>
              <Card className="travel-card border-0 h-100">
                <Card.Body className="travel-card-body">
                  <div className="travel-icon">
                    <i className="bi bi-geo-alt"></i>
                  </div>

                  <h3 className="travel-heading">Regional Insight</h3>

                  <p className="travel-text">
                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
                    odit
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 5 */}
            <Col lg={4} md={6}>
              <Card className="travel-card border-0 h-100">
                <Card.Body className="travel-card-body">
                  <div className="travel-icon">
                    <i className="bi bi-calendar-check"></i>
                  </div>

                  <h3 className="travel-heading">Adaptable Scheduling</h3>

                  <p className="travel-text">
                    Accusamus et iusto odio dignissimos ducimus qui blanditiis
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 6 */}
            <Col lg={4} md={6}>
              <Card className="travel-card border-0 h-100">
                <Card.Body className="travel-card-body">
                  <div className="travel-icon">
                    <i className="bi bi-leaf"></i>
                  </div>

                  <h3 className="travel-heading">Eco-Conscious Journeys</h3>

                  <p className="travel-text">
                    Quis autem vel eum iure reprehenderit qui in ea voluptate
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default About;
