import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Main, Test, TestEdit } from "./pages";
function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Main />}></Route>
                <Route path="/test/:id" element={<Test />}></Route>
                <Route path="/test/:id/edit" element={<TestEdit />}></Route>
            </Routes>
        </>
    );
}

export default App;
