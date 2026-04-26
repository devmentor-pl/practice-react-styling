import React, { useState } from "react";
import {
  StyledTabList,
  StyledTabItem,
  StyledTabButton,
  StyledTabContent,
} from "./Tabs.styled";

export const Tabs = ({ children, defaultActiveKey }) => {
  const [activeKey, setActiveKey] = useState(defaultActiveKey);

  const tabs = React.Children.toArray(children);
  const activeTab = tabs.find((tab) => tab.props.eventKey === activeKey);

  return (
    <div>
      <StyledTabList>
        {tabs.map((tab) => (
          <StyledTabItem key={tab.props.eventKey}>
            <StyledTabButton
              active={activeKey === tab.props.eventKey}
              disabled={tab.props.disabled}
              onClick={() =>
                !tab.props.disabled && setActiveKey(tab.props.eventKey)
              }
            >
              {tab.props.title}
            </StyledTabButton>
          </StyledTabItem>
        ))}
      </StyledTabList>
      <StyledTabContent>{activeTab?.props.children}</StyledTabContent>
    </div>
  );
};
