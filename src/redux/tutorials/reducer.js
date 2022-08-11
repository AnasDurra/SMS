import * as actionTypes from './constants';

const initialState = {
    tutorials: [],
    classTutorials: [],
    loading: false,
    error: null
}

const tutorialsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_TEACHER_TUTORIALS:
            return { ...state, loading: true };
        case actionTypes.GET_TEACHER_TUTORIALS_SUCCESS:
            return { ...state, loading: false, tutorials: action.payload.tutorials };
        case actionTypes.GET_TEACHER_TUTORIALS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_TUTORIAL:
            return { ...state, loading: true };
        case actionTypes.DELETE_TUTORIAL_SUCCESS:
            const deleteTutorial = action.payload.tutorial;
            console.log(state.tutorials);
            return {
                ...state,
                loading: false,
                tutorials: state.tutorials.filter(t => t.id !== deleteTutorial.id),
                classTutorials: state.classTutorials.filter(t => t.id !== deleteTutorial.id)
            };
        case actionTypes.DELETE_TUTORIAL_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_SUBJECT_TUTORIALS:
            return { ...state, loading: true };
        case actionTypes.GET_SUBJECT_TUTORIALS_SUCCESS:
            return { ...state, loading: false, tutorials: action.payload.tutorials };
        case actionTypes.GET_SUBJECT_TUTORIALS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.VIEW_TUTORIAL:
            return { ...state, loading: true };
        case actionTypes.VIEW_TUTORIAL_SUCCESS:
            return { ...state, loading: false };
        case actionTypes.VIEW_TUTORIAL_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.EDIT_TUTORIAL:
            return { ...state, loading: true };
        case actionTypes.EDIT_TUTORIAL_SUCCESS:
            const updatedTutorial = action.payload.tutorial;
            return {
                ...state,
                loading: false,
                tutorials: state.tutorials.map(t => t.id === updatedTutorial.id ? updatedTutorial : t)
            };
        case actionTypes.EDIT_TUTORIAL_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.GET_CLASS_TUTORIALS:
            return { ...state, loading: true };
        case actionTypes.GET_CLASS_TUTORIALS_SUCCESS:
            return { ...state, loading: false, classTutorials: action.payload.classTutorials };
        case actionTypes.GET_CLASS_TUTORIALS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default tutorialsReducer;