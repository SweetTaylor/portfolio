import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import img from "../../Assets/sweet.jpeg";
import SocialMedia from "../SocialMedia";
import TypeWriter from "./TypeWriter";

function Home() {
  return (
    <section className="home-wrapper">
      <Container className="d-flex align-items-center min-vh-100">
        <Row className="home-card align-items-center">
          {/* Text Content */}
          <Col md={7} className="text-start">
            <h1 className="display-4 fw-bold">
              Hi There! <span className="wave">👋🏻</span>
            </h1>
            <h2 className="my-3">
              I'M <span className="text-primary">Zon Mee Mee Kyaw</span>
            </h2>
<div>
    <h4 className="display-12 fw-bold">
      Senior Mobile Developer
    </h4>
  </div>
  
   <p className="lead opacity-75" style={{ fontSize: "1.3rem", lineHeight: "1.7", fontWeight: "400" }}>
  Senior Mobile Developer specializing in <strong>React Native</strong> with over 8 years of experience. 
  I manage the <strong>complete production pipeline</strong>—from initial architecture to 
  navigating complex <strong>App Store and Play Store requirements</strong>—to deliver 
  seamless, ready-to-use applications.
</p>
            <div className="mt-5">
              <SocialMedia />
            </div>
          </Col>

          {/* Image Content */}
          <Col md={5} className="text-center">
            <img 
              src={img} 
              alt="Sunil" 
              className="img-fluid profile-pic shadow-lg" 
              style={{ maxWidth: '300px' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default Home;
