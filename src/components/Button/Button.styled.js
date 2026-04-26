import styled, { css } from "styled-components";

const defaultColors = {
  primary: {
    background: "#5fa8ff",
    border: "#339cff",
    color: "#fff",
    hoverBackground: "#388ee7",
    hoverBorder: "#2676c9",
  },
  secondary: {
    background: "#b0b6bb",
    border: "#8d9399",
    color: "#222",
    hoverBackground: "#8d9399",
    hoverBorder: "#6c757d",
  },
};

const sizes = {
  sm: css`
    padding: 0.25rem 0.5rem;
    font-size: 0.85rem;
    border-radius: 0.2rem;
  `,
  lg: css`
    padding: 0.5rem 1rem;
    font-size: 1.25rem;
    border-radius: 0.3rem;
  `,
  default: css`
    padding: 0.35rem 0.75;
    font-size: 1rem;
    border-radius: 0.25rem;
  `,
};

const getVariant = (props) => {
  const variant = props.variant || "primary";
  return props.theme?.variants?.[variant] || defaultColors[variant];
};

const getSize = (props) => sizes[props.size] || sizes.default;

export const StyledButton = styled.button`
  display: inline-block;
  font-weight: 400;
  line-height: 1.5;
  text-align: center;
  text-decoration: none;
  vertical-align: middle;
  cursor: pointer;
  border: 1px solid transparent;
  transition:
    color,
    background-color,
    border-color 0.15s;

  ${(props) => getSize(props)}

  background-color: ${(props) => getVariant(props).background};
  border-color: ${(props) => getVariant(props).border};
  color: ${(props) => getVariant(props).color};

  &:hover {
    background-color: ${(props) => getVariant(props).hoverBackground};
    border-color: ${(props) => getVariant(props).hoverBorder};
  }

  ${(props) =>
    props.active &&
    css`
      background-color: ${getVariant(props).hoverBackground};
      border-color: ${getVariant(props).hoverBorder};
    `};

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }
`;
