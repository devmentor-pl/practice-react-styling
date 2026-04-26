import React from "react";

import { Row, Col, Button as RBButton } from "react-bootstrap";
import Button from "./../src/components/Button";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme";

const Task02 = () => {
  return (
    <Row>
      <Col>
        <h5>Bootstrap Button</h5>
        <RBButton variant="primary" size="lg">
          Large primary
        </RBButton>
        <RBButton variant="secondary" size="lg">
          Large secondary
        </RBButton>
        <br />
        <br />

        <RBButton variant="primary">Default primary</RBButton>
        <RBButton variant="secondary">Default secondary</RBButton>
        <br />
        <br />

        <RBButton variant="primary" size="sm">
          Small primary
        </RBButton>
        <RBButton variant="secondary" size="sm">
          Small secondary
        </RBButton>
        <br />
        <br />

        <RBButton variant="primary" active>
          Active
        </RBButton>
        <RBButton variant="secondary" disabled>
          Disabled
        </RBButton>
        <br />
        <br />
      </Col>
      <Col>
        <h5>Moje komponenty</h5>
        <Button variant="primary" size="lg">
          Large primary
        </Button>
        <Button variant="secondary" size="lg">
          Large secondary
        </Button>
        <br />
        <br />

        <Button variant="primary">Default primary</Button>
        <Button variant="secondary">Default secondary</Button>
        <br />
        <br />

        <Button variant="primary" size="sm">
          Small primary
        </Button>
        <Button variant="secondary" size="sm">
          Small secondary
        </Button>
        <br />
        <br />

        <Button variant="primary" active>
          Active primary
        </Button>
        <Button variant="primary" disabled>
          Disabled primary
        </Button>
        <br />
        <br />

        <ThemeProvider theme={theme}>
          <Button variant="primary">Theme primary</Button>
          <Button variant="secondary">Theme secondary</Button>
          <br />
          <br />
        </ThemeProvider>
      </Col>
    </Row>
  );
};

export default Task02;
