import styled from "styled-components"
import { Button } from "../../../../components"
import { useDispatch } from "react-redux"
import { actionTests, actionModalShow, actionModalAction } from "../../../../action"
import { fetchTests } from "../../../../api"


const ControlPanelContainer = ({ className }) => {
    const dispatch = useDispatch()

    const handleClickStartTest = () => {
        fetchTests()
            .then((loaded) => {
                dispatch(actionTests(loaded))
                dispatch(actionModalShow(true))
                dispatch(actionModalAction("start"))
            })
    }

    const handleClickEditTest = () => {
        fetchTests()
            .then((loaded) => {
                dispatch(actionTests(loaded))
                dispatch(actionModalShow(true))
                dispatch(actionModalAction("edit"))
            })
    }

    return (
        <div className={className}>
            <Button onClick={() => handleClickStartTest()}>Запустить тест</Button>
            <Button onClick={() => handleClickEditTest()}>Редактировать тест</Button>
        </div>
    )
}

export const ControlPanel = styled(ControlPanelContainer)`
    display: flex;
    gap: 20px;
`