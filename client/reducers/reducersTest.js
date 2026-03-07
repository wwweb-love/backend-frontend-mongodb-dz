const initialState = {
    test: {},
    tests: []
}

export const reducerTest = (state = initialState, action) => {
    switch(action.type) {
        // case 
        case "SET_TESTS": {
            return {
                ...state,
                tests: action.payload
            }
        }

        case "SET_TEST": {
            return {
                ...state,
                test: action.payload
            }
        }
        default: return state
    }
}