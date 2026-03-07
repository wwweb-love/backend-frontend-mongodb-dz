import styled from "styled-components"
import { TestHistory, ControlPanel } from "./components"
import { ModalTests } from "../../components"
import { useSelector } from "react-redux"
import { selectorModalShow } from "../../selectors"

const MainContainer = ({className}) => {

    const modalShow = useSelector(selectorModalShow)


    return (
        <div className={className}>
            <ControlPanel/>
            {sessionStorage.getItem("list_test_history") && <TestHistory />}

            {modalShow && <ModalTests />}
        </div>
    )

}

export const Main = styled(MainContainer)`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

`