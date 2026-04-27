import styled from "styled-components";

export const StyledCard = styled.div`
  border: 1px solid #dee2e6;
  border-radius: 0.25rem;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 8px rgba(33, 37, 41, 0.05);
`;

export const StyledCardImg = styled.img`
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
`;

export const StyledCardBody = styled.div`
  padding: 1rem;
`;

export const StyledCardTitle = styled.h5`
  font-size: 1.25rem;
  font-weight: 500;
`;

export const StyledCardText = styled.p`
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;
