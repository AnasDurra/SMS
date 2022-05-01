import * as actionTypes from './constants';

const initialState = {
    parents: [],
    loading: false,
    error: null
}

const parentsReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_PARENTS:
            return {...state, loading: true};
        case actionTypes.GET_PARENTS_SUCCESS:
            return {...state, loading: false, parents: action.payload.parents};
        case actionTypes.GET_PARENTS_FAILED:
            return {...state, loading: false, error: action.payload.error};

        case actionTypes.UPDATE_PARENT:
            return {...state, loading: true};
        case actionTypes.UPDATE_PARENT_SUCCESS:
            const updatedParent = action.payload.parent;
            return {
                ...state, 
                loading: false, 
                parents: state.parents.map(
                    p => (
                        p.id === updatedParent.id ? 
                        updatedParent
                        : p )
                    )
            };
        case actionTypes.UPDATE_PARENT_FAILED:
            return {...state, loading: false, error: action.payload.error};
        
        default:
            return state;

    }
}

export default parentsReducer;