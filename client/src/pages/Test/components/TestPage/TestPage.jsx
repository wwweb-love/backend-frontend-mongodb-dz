import { useState } from "react";
import styled from "styled-components";

const TestPageContainer = ({ className, test, pageNumber, inputCheckIndex, setInputCheckIndex }) => {

    const [inputCheck, setInputCheck] = useState(false) 

    const testItem = test.test[pageNumber - 1]

    const pageNumberAll = test.test.length

    const onChangeInput = (e, index) => {
        setInputCheck(!inputCheck)

        setInputCheckIndex(index)
    }


    return (
        <div className={className}>
            <div className="info-pages-number">{pageNumber} / {pageNumberAll}</div>
            <div className="quetions-title-test-item">{testItem.title_question}</div>

            <ul className="list-answer-test">
                {testItem.list_answer.map((el, index) => <div key={index} className="list-answer-test-item">
                    <input onChange={(e) => onChangeInput(e, index)} checked={index == inputCheckIndex ? true : false} className="inp-checkbox" type="checkbox"></input>
                    <li>{el}</li>
                </div>)}
            </ul>
        </div>
    )
}

export const TestPage = styled(TestPageContainer)`

    display: flex;
    flex-direction: column;
    gap: 20px;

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
`