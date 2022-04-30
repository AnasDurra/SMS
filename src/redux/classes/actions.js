import * as actionTypes from './constants';

export const getClasses = () => ({
    type: actionTypes.GET_CLASSES
});

export const getClassesSuccess = (payload) => ({
    type: actionTypes.GET_CLASSES_SUCCESS,
    payload: payload
});

export const getClassesFailed = (payload) => ({
    type: actionTypes.GET_CLASSES_FAILED,
    payload: payload
});

export const deleteClass = (payload) => ({
    type: actionTypes.DELETE_CLASS,
    payload: payload
});

export const deleteClassSuccess = (payload) => ({
    type: actionTypes.DELETE_CLASS_SUCCESS,
    payload: payload
});

export const deleteClassFailed = (payload) => ({
    type: actionTypes.DELETE_CLASS_FAILED,
    payload: payload
});

export const addClass = (payload) => ({
    type: actionTypes.ADD_CLASS,
    payload: payload
});

export const addClassSuccess = (payload) => ({
    type: actionTypes.ADD_CLASS_SUCCESS,
    payload: payload
});

export const addClassFailed = (payload) => ({
    type: actionTypes.ADD_CLASS_FAILED,
    payload: payload
});

export const updateClassName = (payload) => ({
    type: actionTypes.UPDATE_CLASS_NAME,
    payload: payload
});

export const updateClassNameSuccess = (payload) => ({
    type: actionTypes.UPDATE_CLASS_NAME_SUCCESS,
    payload: payload
});

export const updateClassNameFailed = (payload) => ({
    type: actionTypes.UPDATE_CLASS_NAME_FAILED,
    payload: payload
});

export const addSubjectsToClass = (payload) => ({
    type: actionTypes.ADD_SUBJECTS_TO_CLASS,
    payload: payload
})

export const addSubjectsToClassSuccess = (payload) => ({
    type: actionTypes.ADD_SUBJECTS_TO_CLASS_SUCCESS,
    payload: payload
})

export const addSubjectsToClassFailed = (payload) => ({
    type: actionTypes.ADD_SUBJECTS_TO_CLASS_FAILED,
    payload: payload
})

export const deleteClassSubject = (payload) => ({
    type: actionTypes.DELETE_CLASS_SUBJECT,
    payload: payload
})

export const deleteClassSubjectSuccess = (payload) => ({
    type: actionTypes.DELETE_CLASS_SUBJECT_SUCCESS,
    payload: payload
})

export const deleteClassSubjectFailed = (payload) => ({
    type: actionTypes.DELETE_CLASS_SUBJECT_FAILED,
    payload: payload
})