import Container from "react-bootstrap/Container";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";


import "./gallery.css"

function Gallery(){
    const galleryImages = [
      {
        id: 1,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-5.webp",
        wide: false,
      },
      {
        id: 2,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-2.webp",
        wide: false,
      },
      {
        id: 3,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-8.webp",
        wide: false,
      },
      {
        id: 4,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-1.webp",
        wide: true,
      },
      {
        id: 5,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-6.webp",
        wide: true,
      },
      {
        id: 6,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-4.webp",
        wide: false,
      },
      {
        id: 7,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-7.webp",
        wide: false,
      },
      {
        id: 8,
        image:
          "https://bootstrapmade.com/content/demo/Travely/assets/img/gallery/gallery-3.webp",
        wide: false,
      },
    ];

    return (
      <>
        <div className="page-tital">
          <div className="overlay"></div>

          <Container className="about-content text-center text-white ">
            <h1 className="about-tital">Gallery</h1>

            <p className="about-text">
              Esse dolorum voluptatum ullam est sint nemo et est ipsa porro
              placeat quibusdam quia assumenda numquam molestias.
            </p>

            <div className="d-flex justify-content-center mt-5">
              <Breadcrumb className="fs-4 custom-breadcrumb">
                <Breadcrumb.Item href="/">Home</Breadcrumb.Item>

                <Breadcrumb.Item active className="text-white ">
                  Gallery
                </Breadcrumb.Item>
              </Breadcrumb>
            </div>
          </Container>
        </div>


{/* imagr section */}
        <Row className="g-4 mt-4">
          {galleryImages.map((item) => (
            <Col key={item.id} lg={item.wide ? 6 : 4} md={6}>
              <div className={`photo-card ${item.wide ? "wide" : ""}`}>
                <img src={item.image} alt="gallery" className="img-fluid" />

                <div className="card-hover">
                  <span className="expand-btn">
                    <i className="bi bi-arrows-fullscreen"></i>
                  </span>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </>
    );
};

export default Gallery;