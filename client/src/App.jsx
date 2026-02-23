import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Main, Test, TestEdit } from "./pages";

function App() {

sessionStorage.setItem('list_test_history', JSON.stringify([
        {
            id: 1,
            date_start_test: "01.10.2023",  
            count_all_question: 10,
            count_true_question: 2
        },
        {
            id: 2,
            date_start_test: "12.05.2024",
            count_all_question: 10,
            count_true_question: 5
        },
        {
            id: 3,
            date_start_test: "31.12.2023",
            count_all_question: 10,
            count_true_question: 9
        }
    ]))

    return (
        <>
            <Routes>
                <Route path="/" element={<Main />}></Route>
                <Route path="/test/" element={<Test />}></Route>
                <Route path="/test/edit" element={<TestEdit />}></Route>
            </Routes>
        </>
    );
}

export default App;
