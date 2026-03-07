const initialState = {
    modalShow: false,
    modalAction: null
}

export const reducerModal = (state = initialState, action) => {
    switch(action.type) {
        // case 
        case "SET_MODAL_SHOW": {
            return {
                ...state,
                modalShow: action.payload
            }
        }

        case "SET_MODAL_ACTION": {
            return {
                ...state,
                modalAction: action.payload
            }

        }
        default: return state
    }
}