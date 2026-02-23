import styled from "styled-components";
import { Button } from "../../components";
import { TestPage } from "./components";
import { useSelector } from "react-redux";
import { selectorTest } from "../../selectors";
import { useState } from "react";

const TestContainer = ({ className }) => {
    const [pageNumber, setPageNumber] = useState(1);
    const [inputCheckIndex, setInputCheckIndex] = useState(null)
    console.log("inputCheckIndex", inputCheckIndex)
    const test = useSelector(selectorTest);

    const handleClickPreviousPage = () => {
        if (pageNumber == 1) {
            return;
        }

        setPageNumber(pageNumber - 1);
    };

    const handleClickNextPage = () => {
        if (pageNumber == test.length) {
            return;
        }

        setPageNumber(pageNumber + 1);
    };

    return (
        <div className={className}>
            <TestPage test={test} pageNumber={pageNumber} setInputCheckIndex={setInputCheckIndex} />

            <div className="btn-group">
                <Button onClick={handleClickPreviousPage}>
                    Предыдущий вопрос
                </Button>
                <Button onClick={handleClickNextPage}>Следующий вопрос</Button>
            </div>
        </div>
    );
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
`;
