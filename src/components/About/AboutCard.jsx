import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
<p style={{ textAlign: "justify", fontSize: "1.1rem", lineHeight: "1.8" }}>
    Hi Everyone, I am <span className="purple">Zon Mee Mee Kyaw</span>, 
    originally from Myanmar, bringing a global perspective to mobile engineering.
    With a <strong>Bachelor's degree in Information Technology</strong> and 8 years 
    in the industry, I’ve evolved from a Software Engineer into a 
    <span className="purple"> Senior Mobile Architect</span>. My journey includes 
    pivotal work at <strong>Royal Express</strong>, where I mastered the art of 
    shipping high-stakes applications.
    I am deeply passionate about <strong>UI/UX Design</strong>. I believe that 
    the best mobile apps aren't just powerful under the hood—they must be 
    intuitive, accessible, and visually captivating. I bridge the gap between 
    design prototypes and production-ready code.
    <br /><br />
    Apart from coding and designing, some other activities that I love to do!
  </p>
  
            <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Making Personal  Blogs
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
            <li className="about-activity">
              <ImPointRight /> Watching Movies
            </li>
          </ul>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
