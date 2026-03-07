const initialState = {
    server_true_answer_test: [],
    local_true_answer_test: []
}

export const reducerTrueAnswerTest = (state = initialState, action) => {
    switch(action.type) {
        // case 
        case "SET_LOCAL_TRUE_ANSWER_TEST": {
            return {
                ...state,
                local_true_answer_test: action.payload
            }
        }

        case "SET_SERVER_TRUE_ANSWER_TEST": {
            return {
                ...state,
                server_true_answer_test: action.payload
            }
        }
        default: return state
    }
}