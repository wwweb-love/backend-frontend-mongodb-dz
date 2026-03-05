import styled from "styled-components";
import { Button } from "../../components";
import { TestPage } from "./components";
import { useDispatch, useSelector } from "react-redux";
import { selectorTest } from "../../selectors";
import { useState } from "react";
import { useParams } from "react-router";
import { selectorAnswerTest } from "../../selectors";
import { actionAnswerTest } from "../../action";
import { useNavigate } from "react-router";


const TestContainer = ({ className }) => {
    const navigate = useNavigate()
    const dispath = useDispatch()
    const answerTest = useSelector(selectorAnswerTest)
    const { id } = useParams();

    const list_test = useSelector(selectorTest);
    let test = null
    list_test.forEach((element, index) => {
        if (element._id == id) {
            test = element
        }
    });


    const [pageNumber, setPageNumber] = useState(1);
    const [inputCheckIndex, setInputCheckIndex] = useState(null)


    const handleClickPreviousPage = () => {
        setInputCheckIndex(null)
        if (pageNumber == 1) {
            return;
        }

        setPageNumber(pageNumber - 1);
    };

    const handleClickNextPage = () => {
        dispath(actionAnswerTest(pageNumber - 1, test.test[pageNumber - 1].list_answer[inputCheckIndex], answerTest))
        setInputCheckIndex(null)
        if (pageNumber == test.test.length) {
            fetch("http://localhost:3000/answer_test", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json;charset=utf-8"
                },
                body: JSON.stringify({
                    id_test: id,
                    answer_test: answerTest
                })

            })
                .then((load) => load.json())
                .then(load => {

                    const listTestHistory = JSON.parse(
                        sessionStorage.getItem("list_test_history"),
                    ) || [];
                    sessionStorage.setItem('list_test_history', JSON.stringify([
                        ...listTestHistory,
                        {
                            test_id: load.test_id,
                            date_start_test: load.date,
                            count_all_question: load.countTrue + load.countFalse,
                            count_true_question: load.countTrue
                        }]))

                    navigate("/")
                })

            return;
        }
        setPageNumber(pageNumber + 1);
    };


    return (
        <div className={className}>
            <TestPage test={test} pageNumber={pageNumber} inputCheckIndex={inputCheckIndex} setInputCheckIndex={setInputCheckIndex} />

            <div className="btn-group">
                <Button onClick={handleClickPreviousPage}>
                    Предыдущий вопрос
                </Button>
                <Button onClick={handleClickNextPage}>{pageNumber == test.test.length ? "Завершить" : "Следующая"}</Button>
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
