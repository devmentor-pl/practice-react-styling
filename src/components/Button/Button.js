import React from "react";
import { StyledButton } from "./Button.styled";

export const Button = ({
  variant,
  size,
  active,
  disabled,
  children,
  onClick,
}) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      active={active}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </StyledButton>
  );
};
