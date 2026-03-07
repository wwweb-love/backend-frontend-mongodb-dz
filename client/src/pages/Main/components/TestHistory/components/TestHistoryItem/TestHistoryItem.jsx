import styled from "styled-components";

const TestHistoryItemContainer = ({
    className,
    id,
    date_start_test,
    count_all_question,
    count_true_question,
}) => {
    return (
        <li key={id} className={className}>
            <div className="date-start">{date_start_test}</div>
            <div className="line-answer">
                <div className="line-answer-true"></div>
            </div>
            <div className="result_test">
                Верно: {count_true_question} из {count_all_question}
            </div>
        </li>
    );
};

export const TestHistoryItem = styled(TestHistoryItemContainer)`
    list-style: none;
    border: 1px solid rgba(255, 255, 255, 0.3);
    padding: 10px 40px;
    display: flex;
    justify-content: space-between;
    gap: 40px;
    align-items: center;

    & .line-answer {
        width: 100px;
        height: 20px;
        padding: 0;
        margin: 0;
        border: 1px solid green;


        & .line-answer-true {
            width: ${({count_true_question, count_all_question}) => (100 / count_all_question) * count_true_question}%;
            height: 100%;
            background-color: green;
        }
    }
`;
