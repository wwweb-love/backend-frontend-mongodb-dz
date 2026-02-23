import styled from "styled-components"
import { TestHistory, ControlPanel } from "./components"
const MainContainer = ({className}) => {

    return (
        <div className={className}>
            <ControlPanel />
            <TestHistory />
        </div>
    )

}

export const Main = styled(MainContainer)`

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

`