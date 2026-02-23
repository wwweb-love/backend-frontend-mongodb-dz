const initialState = {
    test: [],
};

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        // ...cases

        case "SET_TEST": {
            return {

                ...state,
                test: action.payload
            }
        }

        default:
            return state;
    }
};
