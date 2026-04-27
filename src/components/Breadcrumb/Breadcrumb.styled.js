import styled from "styled-components";

export const StyledBreadcrumb = styled.ol`
  display: flex;
  list-style: none;
  margin-bottom: 1rem;
  padding: 0.75rem 1rem;
  background-color: #e9ecef;
  border-radius: 0.25rem;
`;

export const StyledBreadcrumbItem = styled.li`
  color: ${(props) => (props.active ? "#6c757d" : "inherit")};
  margin-right: 0.5rem;
  & + &::before {
    content: "/ ";
    padding: 0 0.5rem;
    color: #6c757d;
  }
`;

export const StyledBreadcrumbLink = styled.a`
  text-decoration: none;
  color: #0d6efd;

  &:hover {
    text-decoration: underline;
  }
`;
