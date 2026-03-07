import styled from "styled-components";
import { TestHistoryItem } from "./components";

const TestHistoryContainer = ({ className }) => {
    const listTestHistory = JSON.parse(
        sessionStorage.getItem("list_test_history"),
    );
    return (
        <div className={className}>
            <h2>История прохождений</h2>

            <ul className="list-test-history">
                {listTestHistory.map(
                    ({
                        id,
                        date_start_test,
                        count_all_question,
                        count_true_question,
                    }, index) => (
                        <TestHistoryItem
                            key={index}
                            id={index}
                            date_start_test={date_start_test}
                            count_all_question={count_all_question}
                            count_true_question={count_true_question}
                        />
                    ),
                )}
            </ul>
        </div>
    );
};

export const TestHistory = styled(TestHistoryContainer)`

    margin-top: 20px;

    & .list-test-history {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }
`;
