import styled from "styled-components";

const defaultColors = {
  primary: {
    background: "#cfe2ff",
    border: "#9ec5fe",
    color: "#084298",
  },
  secondary: {
    background: "#e2e3e5",
    border: "#c4c8cb",
    color: "#41464b",
  },
};

const getColors = (props) => {
  const variant = props.variant || "primary";
  return props.theme?.colors?.[variant] || defaultColors[variant];
};

export const StyledAlert = styled.div`
  ${({ theme, variant }) => {
    const colors = getColors({ theme, variant });
    return `
      background-color: ${colors.background};
      color: ${colors.color};
      border: 1px solid ${colors.border};
      padding: 0.75rem 1.6rem;
      border-radius: 0.25rem;
      margin-bottom: 1rem;
    `;
  }}
`;
