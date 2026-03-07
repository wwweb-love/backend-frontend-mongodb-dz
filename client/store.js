import { createStore, combineReducers, applyMiddleware } from "redux";
import { reducerTest, reducerTrueAnswerTest, reducerModal, reducerPage } from "./reducers";
// import { configureStore } from '@reduxjs/toolkit';

const reducer = combineReducers({
    test: reducerTest,
    true_answer_test: reducerTrueAnswerTest,
    modal: reducerModal,
    page: reducerPage
})

export const store = createStore(reducer)