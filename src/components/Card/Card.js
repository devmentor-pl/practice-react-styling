import React from "react";
import { StyledCard } from "./Card.styled";

export const Card = ({ children, style }) => (
  <StyledCard style={style}>{children}</StyledCard>
);
