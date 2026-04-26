import React from "react";
import {
  StyledBreadcrumbItem,
  StyledBreadcrumbLink,
} from "./Breadcrumb.styled";

export const BreadcrumbItem = ({ href, active, children, ...props }) => {
  if (active) {
    return (
      <StyledBreadcrumbItem aria-current="page" active {...props}>
        {children}
      </StyledBreadcrumbItem>
    );
  }

  return (
    <StyledBreadcrumbItem {...props}>
      <StyledBreadcrumbLink href={href}>{children}</StyledBreadcrumbLink>
    </StyledBreadcrumbItem>
  );
};
