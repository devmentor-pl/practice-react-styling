import React from "react";

import { Row, Col, Card as RBCard, Button as RBButton } from "react-bootstrap";
import Card from "./../src/components/Card";
import Button from "./../src/components/Button";

const Task05 = () => {
  return (
    <Row>
      <Col>
        <h5>Bootstrap Card</h5>
        <RBCard style={{ width: "18rem" }}>
          <RBCard.Img variant="top" src="https://picsum.photos/100/80" />
          <RBCard.Body>
            <RBCard.Title>Card Title</RBCard.Title>
            <RBCard.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </RBCard.Text>
            <RBButton variant="primary">Go somewhere</RBButton>
          </RBCard.Body>
        </RBCard>
      </Col>
      <Col>
        <h5>Mój komponent Card</h5>
        <Card style={{ width: "18rem" }}>
          <Card.Img src="https://picsum.photos/100/80" alt="card image" />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Necessitatibus quisquam distinctio, architecto magnam voluptate
              vitae laborum illo unde nam quia.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Task05;
