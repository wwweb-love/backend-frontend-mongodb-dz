import styled from "styled-components"
import { TestHistory, ControlPanel } from "./components"
import { ModalAllTest } from "../../components"


const MainContainer = ({className}) => {
    return (
        <div className={className}>
            <ControlPanel/>
            {sessionStorage.getItem("list_test_history") && <TestHistory />}

            {/* {modalData.show && <ModalAllTest setIndexTrueAnswerTest={setIndexTrueAnswerTest} modalData={modalData} setModalData={setModalData}/>} */}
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