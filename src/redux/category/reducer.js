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


        case actionTypes.EDIT_CATEGORY:
            return { ...state, loading: true };
        case actionTypes.EDIT_CATEGORY_SUCCESS:
            const updatedCategory = action.payload.category
            return {
                ...state,
                loading: false,
                categories: state.categories.map(
                    c => c.id === updatedCategory.id ? updatedCategory : c
                )
            };
        case actionTypes.EDIT_CATEGORY_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_CATEGORY:
            return { ...state, loading: true };
        case actionTypes.DELETE_CATEGORY_SUCCESS:
            const deletedCategory = action.payload.category
            return {
                ...state,
                loading: false,
                categories: state.categories.filter(
                    c => c.id !== deletedCategory.id
                )
            };
        case actionTypes.DELETE_CATEGORY_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default categoriesReducer;