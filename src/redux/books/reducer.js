import * as actionTypes from './constants';

const initialState = {
    books: [],
    loading: false,
    error: null
}

const booksReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_BOOKS:
            return { ...state, loading: true };
        case actionTypes.GET_BOOKS_SUCCESS:
            return { ...state, loading: false, books: action.payload.books };
        case actionTypes.GET_BOOKS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.ADD_BOOK:
            return { ...state, loading: true };
        case actionTypes.ADD_BOOK_SUCCESS:
            return { ...state, loading: false };
        case actionTypes.ADD_BOOK_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_BOOK:
            return { ...state, loading: true };
        case actionTypes.DELETE_BOOK_SUCCESS:
            const deletedBook = action.payload.book;
            return {
                ...state,
                loading: false,
                books: state.books.filter(b => b.id !== deletedBook.id)
            };
        case actionTypes.DELETE_BOOK_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.EDIT_BOOK:
            return { ...state, loading: true };
        case actionTypes.EDIT_BOOK_SUCCESS:
            const updatedBook = action.payload.book;
            return {
                ...state,
                loading: false,
                books: state.books.map(b => b.id === updatedBook.id ? updatedBook : b)
            };
        case actionTypes.EDIT_BOOK_FAILED:
            return { ...state, loading: false, error: action.payload.error };


        default:
            return state;

    }
}

export default booksReducer;