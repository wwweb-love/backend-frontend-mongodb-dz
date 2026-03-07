import styled from "styled-components";
import { Button, Loaded } from "../../components";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { selectorLocalTrueAnswerTest, selectorTest } from "../../selectors";
import { actionLocalTrueAnswerTest, actionModalShow } from "../../action";
import { fetchLocalTrueAnswerTest } from "../../api";
import { addResultTestOnLocalStorage } from "../../hooks"

const TestContainer = ({ className }) => {
    const navigate = useNavigate()
    const dispath = useDispatch()

    const test = useSelector(selectorTest)
    const localTrueAnswerTest = useSelector(selectorLocalTrueAnswerTest)

    const { id } = useParams();
    const [indexQuestionTest, setIndexQuestionTest] = useState(0)
    const [indexAnswerTest, setIndexAnswerTest] = useState(null)
    const [selectAnswer, setSelectAnswer] = useState(null)
    const [isLoaded, setIsLoaded] = useState(false)


    useEffect(() => { }, [indexAnswerTest])


    const handleClickPreviousQuestion = () => {
        indexQuestionTest != 0 && setIndexQuestionTest(indexQuestionTest - 1)
        setIndexAnswerTest(null)
        setIndexAnswerTest(null)

        const updatedLocalTrueAnswerTest = localTrueAnswerTest
        updatedLocalTrueAnswerTest.pop()
        dispath(actionLocalTrueAnswerTest(updatedLocalTrueAnswerTest))
    };

    const handleClickNextQuestion = () => {
        const updatedLocalTrueAnswerTest = [...localTrueAnswerTest, selectAnswer]

        dispath(actionLocalTrueAnswerTest(updatedLocalTrueAnswerTest))

        setSelectAnswer(null)
        setIndexAnswerTest(null)

        if (indexQuestionTest + 1 == test.test.length) {
            setIsLoaded(true)
            setIndexQuestionTest(0);

            fetchLocalTrueAnswerTest(id, updatedLocalTrueAnswerTest)
                .then(loaded => {
                    addResultTestOnLocalStorage(loaded)
                    setIsLoaded(false)
                    navigate("/")
                    dispath(actionModalShow(false))
                    dispath(actionLocalTrueAnswerTest([]))
                })
        } else {
            setIndexQuestionTest(indexQuestionTest + 1);
        }

    };

    const onChangeInput = (index) => {
        setIndexAnswerTest(index)
        setSelectAnswer(test.test[indexQuestionTest].list_answer[index])
    }

    return <div className={className}>
        <Button onClick={() => navigate(-1)}>Назад</Button>

        <div className="test-page">
            <div className="info-pages-number">{indexQuestionTest + 1} / {test.test.length}</div>
            <div className="quetions-title-test-item">{test.test[indexQuestionTest].title_question}</div>

            <ul className="list-answer-test">
                {test.test[indexQuestionTest].list_answer.map((element, index) => <div key={index} className="list-answer-test-item">
                    <input onChange={(e) => onChangeInput(index)} checked={index == indexAnswerTest ? true : false} className="inp-checkbox" type="checkbox"></input>
                    <li>{element}</li>
                </div>)}
            </ul>
        </div>
        <div className="btn-group">
            <Button disabled={indexQuestionTest == 0 && "disabled"} onClick={handleClickPreviousQuestion}>Предыдущий вопрос</Button>
            <Button disabled={indexAnswerTest == null && "disabled"} onClick={handleClickNextQuestion}>{indexQuestionTest + 1 == test.test.length ? "Завершить тест" : "Следующий вопрос"}</Button>
        </div>
        {isLoaded && <Loaded />}
    </div>

};

export const Test = styled(TestContainer)`
    display: flex;
    flex-direction: column;
    gap: 50px;

    .btn-group {
        display: flex;
        justify-content: center;
        gap: 20px;
    }

    & .test-page {
        display: flex;
        flex-direction: column;
        gap: 20px; 
    }

    & li {
        list-style: none;
    }

    & .list-answer-test {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    & .list-answer-test-item {
        display: flex;

    }

    & .inp-checkbox {
        width: 20px;
        margin-right: 20px;
    } 
`;
