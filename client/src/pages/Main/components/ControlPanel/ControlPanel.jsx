import styled from "styled-components"
import { Button } from "../../../../components"
import {useNavigate} from "react-router-dom"
import { useDispatch } from "react-redux"
import { actionTest } from "../../../../action"

const ControlPanelContainer = ({className}) => {    
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleClickStartTest = () => {    
        fetch("http://localhost:3000")
        .then((loaded) => loaded.json())
        .then((loaded) => {
            dispatch(actionTest(loaded))

            navigate("/test")
        })
    }

    const handleClickEditTest = () => {}

    return (
        <div className={className}>
            <Button onClick={handleClickStartTest} >Запустить тест</Button>
            <Button>Редактировать тест</Button>
        </div>
    )
}

export const ControlPanel = styled(ControlPanelContainer)`
    display: flex;
    gap: 20px;
`