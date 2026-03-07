import styled, { keyframes } from "styled-components";

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const LoadedContainer = ({className}) => {
    return (
        <div className={className}>
            <div className="loaded"></div>
        </div>
    )
}

export const Loaded = styled(LoadedContainer)`
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.8);
    z-index: 30;
    display: flex;
    justify-content: center;
    align-items: center;

    & .loaded {
        width: 50px;
        height: 50px;
        border: 5px solid #f3f3f3;
        border-top: 5px solid #3498db;
        border-radius: 50%;
        animation: ${rotate} 1s linear infinite;
    }`