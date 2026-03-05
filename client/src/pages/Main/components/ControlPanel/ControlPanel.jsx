import styled from "styled-components"
import { Button } from "../../../../components"
import { useDispatch } from "react-redux"
import { actionTests, actionModalAction, actionModalShow } from "../../../../action"

const ControlPanelContainer = ({ className }) => {
    const dispatch = useDispatch()

    const handleClickStartTest = () => {
        fetch("http://localhost:3000/tests")
            .then((loaded) => loaded.json())
            .then((loaded) => {
                dispatch(actionTests(loaded))
                dispatch(actionModalShow(true))
            })
    }

    const handleClickEditTest = () => {
        fetch("http://localhost:3000/tests")
            .then((loaded) => loaded.json())
            .then((loaded) => {
                dispatch(actionTests(loaded))
                dispatch(actionModalShow(true))
            })
    }

    return (
        <div className={className}>
            <Button onClick={handleClickStartTest}>Запустить тест</Button>
            <Button onClick={handleClickEditTest}>Редактировать тест</Button>
        </div>
    )
}

export const ControlPanel = styled(ControlPanelContainer)`
    display: flex;
    gap: 20px;
`