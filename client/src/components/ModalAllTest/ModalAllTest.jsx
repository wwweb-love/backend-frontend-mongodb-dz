import { useSelector } from "react-redux"
import styled from "styled-components"
import { selectorTest } from "../../selectors/selector-tests"
import { Button } from "../Button/Button"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { actionTest, actionTrueAnswerTest } from "../../action"

const ModalAllTestContainer = ({ className, modalData, setModalData, action, setIndexTrueAnswerTest }) => {
    const navigate = useNavigate()
    const test_list = useSelector(selectorTest)
    const dispatch = useDispatch()

    const clickRunTest = (id) => {
        fetch("http://localhost:3000/tests")
            .then((loaded) => loaded.json())
            .then((loaded) => {
                dispatch(actionTest(loaded))
                navigate(`/test/${id}`)

            })
    }

    const clickEditTest = (id) => {
        fetch("http://localhost:3000/tests")
            .then((loaded) => loaded.json())
            .then((loaded) => {
                dispatch(actionTest(loaded))
                // setModalData({show: true, action: "edit"})
            })

        fetch("http://localhost:3000/true_answer_test")
            .then((loaded) => loaded.json())
            .then((loaded) => {
                dispatch(actionTrueAnswerTest(loaded))
                navigate(`test/${id}/edit`)

            })
    }

    const closeModal = () => {
        setModalData({ ...modalData, show: false })
    }


    const clickTest = (el, index) => {
        setIndexTrueAnswerTest(index)

        if (modalData.action == "start") {
            clickRunTest(el._id)
        }
        else {
            clickEditTest(el._id)
        }


    }

    return (
        <div className={className}>
            <div className="btn-group">
                <Button onClick={closeModal}>x</Button>
            </div>
            <div className="list-test-group">
                <h2>Список тестов</h2>

                {test_list.map((el, index) => {
                    return (
                        <div key={index} onClick={() => clickTest(el, index)} className="list-test-group-item">Test - {el._id}</div>
                    )
                })}
            </div>
        </div>
    )
}

export const ModalAllTest = styled(ModalAllTestContainer)`
box-sizing: boreder-box;
    position: absolute;
    top: 50%,
    left: 50%;
    width: 80%;
    height: 80%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: rgba(255, 255, 255, 0.9);
    color: black;
    z-index: 10;
    border: 1px solid black;
    padding: 50px;

    font-size: 20px;

    & .btn-group {
    position: absolute;
        top: 0;
        right: 0;
        display: flex;
        justify-content: end;
        align-items: end;
    }

    & .list-test-group {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    & .list-test-group-item {
        font-size: 22px;
        border: 1px solid black;
        margin: 0 350px;
        padding: 20px;
        background-color: rgb(255, 255, 255);
        cursor: pointer;
    }

    & .list-test-group-item:hover {
        background-color: rgb(221, 205, 205);
    }

`