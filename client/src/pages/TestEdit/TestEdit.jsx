import styled from "styled-components"
import { useDispatch, useSelector } from "react-redux";
import { selectorTest, selectTrueAnswerTest } from "../../selectors";
import { useNavigate, useParams } from "react-router";
import { Button, Input } from "../../components";
import { useEffect, useRef, useState } from "react";
import { actionTrueAnswerTest } from "../../action/action-true-answer-test";

const TestEditContainer = ({ className, indexTrueAnswerTest }) => {
    const navgate = useNavigate()
    const { id } = useParams()
    const list_test = useSelector(selectorTest);
    const true_answer_test = useSelector(selectTrueAnswerTest)
    let test = null
    list_test.forEach((element, index) => {
        if (element._id == id) {
            test = element
        }
    });

    const dispatch = useDispatch()


    const [stateTest, setStateTest] = useState(test)
    const [showIndex, setShowIndex] = useState(null)
    const [isEditing, setIsEditing] = useState(false)

    const handleClickEditTest = (index) => {
        setShowIndex(index)
        setIsEditing(!isEditing)
    }

    const onChangeInput = (index, value, key, indexInput = 0) => {
        const test = stateTest.test
        if (key != "list_answer") {
            test[index][key] = value
        } else {
            test[index][key][indexInput] = value
        }
        setStateTest({
            ...stateTest,
            test: [
                ...test,
            ]
        })
    }

    const fetchSaveTest = () => {
        console.log("trueAnswer", true_answer_test)

        fetch(`http://localhost:3000/test/${id}/edit`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json;charset=utf-8"
            },
            body: JSON.stringify(stateTest)
        })


        fetch(`http://localhost:3000/test/${id}/edit/true-answer`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json;charset=utf-8"
            },
            body: JSON.stringify({
                id_test: id,
                true_answer_test: true_answer_test
            })
        }).then(load => navgate("/"))
    }

    const addQuestionTest = (index) => {
        const test = stateTest.test
        test[index]["list_answer"].push("Введите вариант ответа")

        setStateTest({
            ...stateTest,
            test: [
                ...test,
            ]
        })
    }

    const handleClickRemoveItemTest = (indexQuestion, indexAnswer) => {
        const test = stateTest.test
        test[indexQuestion]["list_answer"].splice(indexAnswer, 1)

        setStateTest({
            ...stateTest,
            test: [
                ...test,
            ]
        })
    }

    const addQuestionOnTest = () => {
        const test = stateTest.test
        test.push({
            title_question: "Введите вопрос...",
            list_answer: ["Введите вариант ответа..."]
        })

        setStateTest({
            ...stateTest,
            test: [
                ...test,
            ]
        })
    }

    const removeQuestionOnTest = (index) => {
        const test = stateTest.test

        test.splice(index, 1)

        setStateTest({
            ...stateTest,
            test: [
                ...test,
            ]
        })
    }

    const handleClickSelectTrueAnswerTest = (indexQuestion, elem) => {
        const state = true_answer_test
        state[indexTrueAnswerTest].true_answer[indexQuestion] = elem
        dispatch(actionTrueAnswerTest(true_answer_test))
        // setTrueAnswerTest(tes)

    }

    // const isTrueAnswer = (indexQuestion, elem) => {
    //     if (true_answer_test[indexTrueAnswerTest]['true_answer'][indexQuestion] == elem) return true
    //     else false
    // }

    return (
        <div className={className}>
            <h2 className="test-id">Test - {stateTest._id}</h2>



            <div className="test-questions">
                {stateTest.test.map((el, index) => {
                    return (
                        <div key={index}>
                            <div className="block-show">
                                {index == showIndex ? <span className="span-input">
                                    <Input value={el.title_question} onChange={({ target }) => onChangeInput(index, target.value, "title_question")} />
                                </span> : <h3>{index + 1}. {el.title_question}</h3>}
                                <div className="btn-group-edit">
                                    <Button onClick={() => handleClickEditTest(index)}>Изменить</Button>
                                    <Button onClick={() => removeQuestionOnTest(index)}>Удалить</Button>
                                </div>
                            </div>


                            {showIndex == index && <div className="block-hidden">
                                <Button onClick={() => addQuestionTest(index)}>Добавить вариант ответа</Button>
                                {el.list_answer.map((elem, ind) => {
                                    return (
                                        <div className="block-input-item" key={ind}>
                                            <Input isTrueAnswer={true} value={elem} onChange={({ target }) => onChangeInput(index, target.value, "list_answer", ind)} />
                                            <Button onClick={() => handleClickSelectTrueAnswerTest(index, elem)}>Выбрать как верный ответ</Button>
                                            <Button onClick={() => handleClickRemoveItemTest(index, ind)}>Удалить</Button>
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
                <Button onClick={fetchSaveTest}>Сохранить</Button>
            </div>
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