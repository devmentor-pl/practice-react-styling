import React from "react";

import { Row, Col, Tabs as RBTabs, Tab as RBTab } from "react-bootstrap";
import Tabs from "./../src/components/Tabs";

const Task04 = () => {
  return (
    <Row>
      <Col>
        <h5>Bootstrap Tabs</h5>
        <RBTabs defaultActiveKey="profile" id="uncontrolled-tab-example">
          <RBTab eventKey="home" title="Home">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
              condimentum lacus nec ligula faucibus rhoncus. Vestibulum ante
              ipsum primis in faucibus orci luctus et ultrices posuere cubilia
              Curae;{" "}
            </p>
          </RBTab>
          <RBTab eventKey="profile" title="Profile">
            <p>
              Donec dignissim ultricies felis, eu dictum eros congue in. In
              gravida lobortis libero nec tempus. Cras rutrum nisl ut leo
              volutpat rhoncus. Nulla massa nulla, viverra hendrerit laoreet at,
              tincidunt eu lacus.
            </p>
          </RBTab>
          <RBTab eventKey="contact" title="Contact" disabled>
            <p>
              Vivamus metus nulla, fermentum eget placerat vitae, mollis
              interdum elit. Pellentesque arcu augue, vulputate ut porttitor ut,
              suscipit non orci. Integer justo odio, suscipit eget tortor nec,
              molestie lobortis eros. Nullam commodo elit sit amet lacus blandit
              aliquet. Mauris at nibh eget nisl pulvinar dignissim.
            </p>
          </RBTab>
        </RBTabs>
      </Col>
      <Col>
        <h5>Moje komponenty</h5>
        <Tabs defaultActiveKey="profile">
          <Tabs.Tab eventKey="home" title="Home">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
              laboriosam fugiat ducimus odio excepturi placeat.
            </p>
          </Tabs.Tab>
          <Tabs.Tab eventKey="profile" title="Profile">
            <p>
              A ullam omnis neque eos, quas, debitis cupiditate vitae amet eaque
              aperiam illum accusamus aut ipsum quod repellat error cumque?
            </p>
          </Tabs.Tab>
          <Tabs.Tab eventKey="contact" title="Contact" disabled>
            <p>
              Recusandae cumque iste modi ab nulla culpa nam alias hic beatae
              dolores. Dolore reiciendis obcaecati animi praesentium.
            </p>
          </Tabs.Tab>
        </Tabs>
      </Col>
    </Row>
  );
};

export default Task04;
