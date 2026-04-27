import React from "react";
import { ThemeProvider } from "styled-components";
import { theme } from "./theme";

import Alert from "./../src/components/Alert";
import { Row, Col, Alert as RBAlert } from "react-bootstrap";

const Task01 = () => {
  return (
    <>
      <Row>
        <Col>
          <h5>Bootstrap orginał</h5>
          <RBAlert variant="primary">
            Uwaga! <em>Styled Components</em> nadchodzi! (1.1)
          </RBAlert>
          <RBAlert variant="secondary">
            Uwaga! <em>Styled Components</em> nadchodzi! (1.2)
          </RBAlert>
        </Col>

        <Col>
          <h5>Moje komponenty</h5>
          <Alert variant="primary">
            Uwaga! <em>Styled Components</em> nadchodzi! (1.3)
          </Alert>
          <Alert variant="secondary">
            Uwaga! <em>Styled Components</em> nadchodzi! (1.4)
          </Alert>

          <ThemeProvider theme={theme}>
            <Alert variant="primary">
              Uwaga! <em>Styled Components</em> nadchodzi! (1.5)
            </Alert>
            <Alert variant="secondary">
              Uwaga! <em>Styled Components</em> nadchodzi! (1.6)
            </Alert>
          </ThemeProvider>
        </Col>
      </Row>
    </>
  );
};

export default Task01;

// <Row>
//   <Col>
//     <RBAlert variant="primary">
//       Uwaga! <em>Styled Components</em> nadchodzi!
//     </RBAlert>
//   </Col>
//   <Col>
//     <Alert>
//       Uwaga! <em>Styled Components</em> nadchodzi!
//     </Alert>
//   </Col>
// </Row>
