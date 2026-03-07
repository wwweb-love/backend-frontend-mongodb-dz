import styled from "styled-components"
import { useDispatch, useSelector } from "react-redux";
import { selectorLocalTrueAnswerTest, selectorServerTrueAnswerTest, selectorTest } from "../../selectors";
import { useNavigate, useParams } from "react-router";
import { Button, Input, Loaded } from "../../components";
import { useEffect, useRef, useState } from "react";
import { actionModalShow, actionServerTrueAnswerTest, actionTest } from "../../action";
import { fetchSaveTest } from "../../api";

const TestEditContainer = ({ className }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { id } = useParams()

    const test = useSelector(selectorTest)
    const server_true_answer_test = useSelector(selectorServerTrueAnswerTest)

    const [testState, setTestState] = useState(test)
    const [serverTrueAnswertTestState, setServerTrueAnswerTest] = useState(server_true_answer_test)
    const [indexShowAnswer, setIndexShowIndexAnswer] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleClickEditQuestion = (index) => setIndexShowIndexAnswer(index)

    const handleClickRemoveQuestion = (index) => {
        const updateTestQuestion = testState.test
        updateTestQuestion.splice(index, 1)

        const updateTest = {
            ...testState,
            test: updateTestQuestion
        }

        setTestState(updateTest)
        setIndexShowIndexAnswer(null)
    }
    const handleClickAddAnswer = () => {
        const updateTestQuestion = testState.test

        updateTestQuestion[indexShowAnswer].list_answer.push("Введите значение...")

        const updateTest = {
            ...testState,
            test: updateTestQuestion
        }

        setTestState(updateTest)
    }
    const onChangeInputTitleQuestion = (value, indexQuestion) => {
        const updateTestQuestion = testState.test

        updateTestQuestion[indexQuestion].title_question = value

        const updateTest = {
            ...testState,
            test: updateTestQuestion
        }

        setTestState(updateTest)
    }
    const onChangeInputAnswer = (value, indexQuestion, indexAnswer) => {
        const updateTestQuestion = testState.test
        updateTestQuestion[indexQuestion].list_answer[indexAnswer] = value

        const updateTest = {
            ...testState,
            test: updateTestQuestion
        }

        setTestState(updateTest)
    }
    const handleClickEditServerTrueAnswerTest = (indexQuestion, value) => {
        const updateServerTrueAnswerTest = { ...serverTrueAnswertTestState }

        updateServerTrueAnswerTest.true_answer[indexQuestion] = value
        setServerTrueAnswerTest(updateServerTrueAnswerTest)
    }
    const handleClickRemoveAnswer = (indexAnswer) => {
        const updateTestQuestion = testState.test
        updateTestQuestion[indexShowAnswer].list_answer.splice(indexAnswer, 1)

        const updateTest = {
            ...testState,
            test: updateTestQuestion
        }

        setTestState(updateTest)
    }
    const addQuestionOnTest = () => {
        const updateTestQuestion = testState.test

        const newQuestionOnTest = {
            title_question: "Введите вопрос...",
            list_answer: ["Введите варианты ответов..."]
        }

        updateTestQuestion.push(newQuestionOnTest)

        const updateTest = {
            ...testState,
            test: updateTestQuestion
        }

        setTestState(updateTest)
    }
    const handleClickFetchSaveTest = async () => {
        setIsLoading(true)
        dispatch(actionTest(testState))
        dispatch(actionServerTrueAnswerTest(serverTrueAnswertTestState))

        await fetchSaveTest.fetchPutTest(id, testState)
        await fetchSaveTest.fetchPutServerTrueAnswerTest(id, serverTrueAnswertTestState).then(loaded => {
        
            setIsLoading(false)
            dispatch(actionModalShow(false))
            navigate("/")
        })
    }

    return (
        <div className={className}>
            <Button onClick={() => navigate(-1)}>Назад</Button>
            <h2 className="test-id">Test - {testState._id}</h2>

            <div className="test-questions">
                {testState.test.map((element, index) => {
                    return (
                        <div key={index}>
                            <div className="block-show">
                                {index == indexShowAnswer ? <span className="span-input">
                                    <Input value={element.title_question} onChange={({ target }) => onChangeInputTitleQuestion(target.value, index)} />
                                </span> : <h3>{index + 1}. {element.title_question}</h3>}
                                <div className="btn-group-edit">
                                    <Button onClick={() => handleClickEditQuestion(index)}>Изменить</Button>
                                    <Button onClick={() => handleClickRemoveQuestion(index)}>Удалить</Button>
                                </div>
                            </div>

                            {indexShowAnswer == index && <div className="block-hidden">
                                <Button onClick={handleClickAddAnswer}>Добавить вариант ответа</Button>
                                {element.list_answer.map((elem, ind) => {
                                    return (
                                        <div className="block-input-item" key={ind}>
                                            <Input isTrueAnswer={serverTrueAnswertTestState.true_answer[index] == elem} value={elem} onChange={({ target }) => onChangeInputAnswer(target.value, index, ind)} />
                                            <Button onClick={() => handleClickEditServerTrueAnswerTest(index, elem)}>Выбрать как верный ответ</Button>
                                            <Button onClick={() => handleClickRemoveAnswer(ind)}>Удалить</Button>
                                        </div>
                                    )
                                })}
                            </div>}
                        </div>
                    )
                })}

                <Button onClick={addQuestionOnTest}>Добавить вопрос</Button>
            </div>

            <div className="btn-group">
                <Button onClick={handleClickFetchSaveTest}>Сохранить</Button>
            </div>
            {isLoading && <Loaded />}
        </div>
    )

}

export const TestEdit = styled(TestEditContainer)`

    display: flex;
    flex-direction: column;
    gap: 20px;

    & .btn-group-edit {
        display: flex;
        gap: 10px;
    }

    & .block-show {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    & .block-hidden {
        box-sizing: border-box;
        width: 100%;
        display: flex;
        flex-direction: column;
        padding: 20px 0px;
        text-align: start;
        gap: 20px;
    }

    & .test-item-text {
        padding: 5px 20px;
        font-size: 18px;

    }

    & .btn-group {
        width: 100%;
        
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    & .block-input-item {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    }

    & .test-questions {
        display: flex;
        flex-direction: column;
    }   

    & .span-input {
        margin-right: 20px;
    }
`