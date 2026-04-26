import styled from "styled-components";

export const StyledTabList = styled.ul`
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0 0 -1px 0;
  border-bottom: 1px solid #dee2e6;
`;

export const StyledTabItem = styled.li`
  margin-bottom: -1px;
`;

export const StyledTabButton = styled.button`
  padding: 0.5rem 1rem;
  border: 1px solid transparent;
  border-radius: 0.25rem 0.25rem 0 0;
  background: none;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  color: ${(props) =>
    props.disabled ? "#6c757d" : props.active ? "#495057" : "#0d6efd"};
  opacity: ${(props) => (props.disabled ? "0.6" : "1")};
  border-color: ${(props) =>
    props.active ? "#dee2e6 #dee2e6 #fff" : "transparent"};
`;

export const StyledTabContent = styled.div`
  padding: 0.15rem;
`;
