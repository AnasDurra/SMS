import * as actionTypes from './constants';

const initialState = {
    categories: [],
    loading: false,
    error: null
}

const categoriesReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_CATEGORIES:
            return { ...state, loading: true };
        case actionTypes.GET_CATEGORIES_SUCCESS:
            return { ...state, loading: false, categories: action.payload.categories };
        case actionTypes.GET_CATEGORIES_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.ADD_CATEGORY:
            return { ...state, loading: true };
        case actionTypes.ADD_CATEGORY_SUCCESS:
            const newCategory = action.payload.category
            return { 
                ...state, 
                loading: false, 
                categories: state.categories.concat(newCategory) 
            };
        case actionTypes.ADD_CATEGORY_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default categoriesReducer;