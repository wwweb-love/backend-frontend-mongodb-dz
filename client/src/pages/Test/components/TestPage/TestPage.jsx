import { useState } from "react";
import styled from "styled-components";

const TestPageContainer = ({ className, test, pageNumber, setInputCheckIndex }) => {

    const [inputCheck, setInputCheck] = useState(false) 

    const testItem = test[pageNumber]
    const pageNumberAll = test.length

    const onChangeInput = (e, index) => {
        setInputCheck(!inputCheck)

        setInputCheckIndex(index + 1)
    }


    return (
        <div className={className}>
            <div className="info-pages-number">{pageNumber} / {pageNumberAll}</div>
            <div className="quetions-title-test-item">{testItem.question}</div>

            <ul className="list-answer-test">
                {testItem.answer_options.map((el, index) => <div key={index} className="list-answer-test-item">
                    <input onChange={(e) => onChangeInput(e, index)} value={inputCheck} className="inp-checkbox" type="checkbox"></input>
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