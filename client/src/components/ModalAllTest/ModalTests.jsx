import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import styled from "styled-components"
import { Button } from "../Button/Button"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { actionModalShow, actionServerTrueAnswerTest, actionTest } from "../../action"
import { selectorModalAction, selectorTests, selectorTest } from "../../selectors"
import { fetchServerTrueAnswerTest } from "../../api"
import { Loaded } from "../Loaded/Loaded"

const ModalTestsContainer = ({ className }) => {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const tests = useSelector(selectorTests)
    const modalAction = useSelector(selectorModalAction)

    const [stateTest, setStateTest] = useState(false)

    useEffect(() => {
        setStateTest(!stateTest)
    }, [tests])

    const handleClickAddTest = async () => {
        setIsLoading(true)

        await fetch(`http://localhost:3000/test/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json;charset=utf-8" },
            body: JSON.stringify({
                test: [{
                    title_question: "Введите вопрос...",
                    list_answer: ["Варинаты ответа..."]
                }]
            })
        }).then(loaded => loaded.json())
            .then(loaded => {
                dispatch(actionTest(loaded[loaded.length - 1]))
                fetch(`http://localhost:3000/answer_test/add`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json;charset=utf-8" },
                    body: JSON.stringify({
                        id_test: loaded[loaded.length - 1]._id,
                        true_answer: ["Варианты ответа..."]
                    })
                }).then(loaded => loaded.json())
                    .then(loaded => {
                        dispatch(actionServerTrueAnswerTest(loaded))
                        navigate(`/test/${loaded.id_test}/edit`)
                    })
            })

    }

    const handleClickRemoveTest = (test_id) => {
        fetch(`http://localhost:3000/remove_test/${test_id}`, {
            method: "DELETE"
        }).then(laoded => dispatch(actionModalShow(false)))
    }

    const [isLoading, setIsLoading] = useState(false)

    const closeModal = () => {
        dispatch(actionModalShow(false))
    }

    const runTest = (test) => navigate(`/test/${test._id}`)

    const editTest = (test) => {
        setIsLoading(true)

        fetchServerTrueAnswerTest(test._id)
            .then(loaded => {
                dispatch(actionServerTrueAnswerTest(loaded))
                navigate(`/test/${test._id}/edit`)
                setIsLoading(false)
            })
    }

    const selectTest = (test) => {
        dispatch(actionTest(test))
        modalAction == "start" ? runTest(test) : editTest(test)
    }

    return (
        <div className={className}>
            <div className="btn-group">
                <Button onClick={closeModal}>x</Button>
            </div>
            <div className="list-test-group">
                <div className="title-and-add-test">
                    <h2>Список тестов</h2>

                    {modalAction == "edit" && <Button onClick={handleClickAddTest}>Добавить тест</Button>}
                </div>
                {tests.map((test, index) => <div key={index} className="list-test-group-item">
                    <p className="test-text" onClick={() => selectTest(test)}>Test - {test._id}</p>
                    {modalAction == "edit" && <Button onClick={() => handleClickRemoveTest(test._id)}>Удалить тест</Button>}

                </div>)}
                {isLoading && <Loaded />}
            </div>
        </div>
    )
}

export const ModalTests = styled(ModalTestsContainer)`
display: flex;
flex-direction: column;
width: 100%;
justify-content: center;
gap: 20px;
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
    // border: 1px solid black;
    padding: 50px;  

    font-size: 20px;
    & .title-and-add-test {
        display: flex;
        justify-content: center;
align-items: center;

        gap: 50px;
        padding: 20px;
    }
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
    }

    & .list-test-group-item {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
        font-size: 22px;
        background-color: rgb(255, 255, 255);
        cursor: pointer;
    }

    & .test-text {
        padding: 15px 25px; 
    }

    & .test-text:hover {
        background-color: rgb(221, 205, 205);
    }
`