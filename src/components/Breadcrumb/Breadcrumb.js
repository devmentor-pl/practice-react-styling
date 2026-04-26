import React from "react";
import { StyledBreadcrumb } from "./Breadcrumb.styled";

export const Breadcrumb = ({ children, ...props }) => {
  return (
    <nav aria-label="breadcrumb" {...props}>
      <StyledBreadcrumb>{children}</StyledBreadcrumb>
    </nav>
  );
};
