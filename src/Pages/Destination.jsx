import { useState } from "react";
import Container from "react-bootstrap/Container";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import "./Destination.css";

function Destination() {
  const places = [
    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-3.webp",

      badge: "Highlight",

      location: "Barcelona, Spain",

      tours: "14 Tours",

      price: "$1,150",

      category: "europe",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-5.webp",

      badge: "Trending",

      location: "Kyoto, Japan",

      tours: "9 Tours",

      price: "$1,450",

      category: "asia",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-7.webp",

      badge: "Wilderness",

      location: "Serengeti, Tanzania",

      tours: "6 Tours",

      price: "$2,100",

      category: "africa",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-11.webp",

      badge: "Explorer",

      location: "Patagonia, Argentina",

      tours: "5 Tours",

      price: "$1,850",

      category: "america",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-15.webp",

      badge: "Premier",

      location: "Maldives",

      tours: "11 Tours",

      price: "$2,350",

      category: "asia",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-17.webp",

      badge: "Heritage",

      location: "Prague, Czech Republic",

      tours: "8 Tours",

      price: "$980",

      category: "europe",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-18.webp",

      badge: "Exotic",

      location: "Marrakech, Morocco",

      tours: "7 Tours",

      price: "$1,320",

      category: "africa",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-19.webp",

      badge: "Coastal",

      location: "Cancun, Mexico",

      tours: "10 Tours",

      price: "$890",

      category: "america",
    },

    {
      image:
        "https://bootstrapmade.com/content/demo/Travely/assets/img/travel/destination-20.webp",

      badge: "Spiritual",

      location: "Chiang Mai, Thailand",

      tours: "13 Tours",

      price: "$750",

      category: "asia",
    },
  ];

  const [filter, setFilter] = useState("all");

  const filteredPlaces =
    filter === "all"
      ? places
      : places.filter((place) => place.category === filter);


  return (
    <>
      <div className="page-tital">
        <div className="overlay"></div>

        <Container className="about-content text-center text-white ">
          <h1 className="about-tital">Destination</h1>

          <p className="about-text">
            Esse dolorum voluptatum ullam est sint nemo et est ipsa porro
            placeat quibusdam quia assumenda numquam molestias.
          </p>

          <div className="d-flex justify-content-center mt-5">
            <Breadcrumb className="fs-4 custom-breadcrumb">
              <Breadcrumb.Item href="/">Home</Breadcrumb.Item>

              <Breadcrumb.Item active className="text-white ">
                Destination
              </Breadcrumb.Item>
            </Breadcrumb>
          </div>
        </Container>
      </div>

      {/* destination section */}
      <section className="destination-section">
        <Container>
          <Row className="g-5 justify-content-center text-center">
            <Col lg={9}>
              <h2 className="dest-heading">Explore World-Class Getaways</h2>
              <p className="dest-para mb-5">
                Quisque velit nisi pretium ut lacinia in elementum id enim.
                Vivamus magna justo lacinia eget consectetur sed convallis at
                tellus. Curabitur arcu erat accumsan id imperdiet et porttitor
                at sem.
              </p>
            </Col>
          </Row>

          {/* Filter Buttons */}
          <div className="filter-buttons text-center mb-5">
            <button
              className={filter === "all" ? "active-btn" : ""}
              onClick={() => setFilter("all")}
            >
              All Regions
            </button>

            <button
              className={filter === "asia" ? "active-btn" : ""}
              onClick={() => setFilter("asia")}
            >
              Asia
            </button>

            <button
              className={filter === "europe" ? "active-btn" : ""}
              onClick={() => setFilter("europe")}
            >
              Europe
            </button>

            <button
              className={filter === "africa" ? "active-btn" : ""}
              onClick={() => setFilter("africa")}
            >
              Africa
            </button>

            <button
              className={filter === "america" ? "active-btn" : ""}
              onClick={() => setFilter("america")}
            >
              Americas
            </button>
          </div>
          {/* Cards */}
          <Row className="g-4">
            {filteredPlaces.map((place, index) => (
              <Col lg={4} md={6} key={index}>
                <Card className="place-card border-0 h-100">
                  <div className="card-img-wrapper">
                    <Card.Img variant="top" src={place.image} />

                    <span className="place-badge">{place.badge}</span>
                  </div>

                  <Card.Body>
                    <div className="location-box">
                      <i className="bi bi-geo-alt-fill"></i>

                      <span>{place.location}</span>
                    </div>

                    <p className="place-text">
                      Proin eget tortor risus nulla quis lorem ut libero
                      malesuada feugiat vivamus suscipit tortor eget.
                    </p>

                    <div className="place-meta">
                      <div>
                        <i className="bi bi-compass"></i> {place.tours}
                      </div>

                      <div className="price">From {place.price}</div>
                    </div>

                    <a href="/" className="discover-link">
                      Discover More
                      <i className="bi bi-chevron-right"></i>
                    </a>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Destination;
