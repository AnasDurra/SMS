import * as actionTypes from './constants';

export const getTeacherTutorials = (payload) => ({
    type: actionTypes.GET_TEACHER_TUTORIALS,
    payload: payload
})

export const getTeacherTutorialsSuccess = (payload) => ({
    type: actionTypes.GET_TEACHER_TUTORIALS_SUCCESS,
    payload: payload
})

export const getTeacherTutorialsFailed = (payload) => ({
    type: actionTypes.GET_TEACHER_TUTORIALS_FAILED,
    payload: payload
})

export const addTutorial = (payload) => ({
    type: actionTypes.ADD_TUTORIAL,
    payload: payload
})

export const addTutorialSuccess = (payload) => ({
    type: actionTypes.ADD_TUTORIAL_SUCCESS,
    payload: payload
})

export const addTutorialFailed = (payload) => ({
    type: actionTypes.ADD_TUTORIAL_FAILED,
    payload: payload
})

export const deleteTutorial = (payload) => ({
    type: actionTypes.DELETE_TUTORIAL,
    payload: payload
})

export const deleteTutorialSuccess = (payload) => ({
    type: actionTypes.DELETE_TUTORIAL_SUCCESS,
    payload: payload
})

export const deleteTutorialFailed = (payload) => ({
    type: actionTypes.DELETE_TUTORIAL_FAILED,
    payload: payload
})

export const getSubjectTutorials = (payload) => ({
    type: actionTypes.GET_SUBJECT_TUTORIALS,
    payload: payload
})

export const getSubjectTutorialsSuccess = (payload) => ({
    type: actionTypes.GET_SUBJECT_TUTORIALS_SUCCESS,
    payload: payload
})

export const getSubjectTutorialsFailed = (payload) => ({
    type: actionTypes.GET_SUBJECT_TUTORIALS_FAILED,
    payload: payload
})

export const viewTutorial = (payload) => ({
    type: actionTypes.VIEW_TUTORIAL,
    payload: payload
})

export const viewTutorialSuccess = (payload) => ({
    type: actionTypes.VIEW_TUTORIAL_SUCCESS,
    payload: payload
})

export const viewTutorialFailed = (payload) => ({
    type: actionTypes.VIEW_TUTORIAL_FAILED,
    payload: payload
})

export const editTutorial = (payload) => ({
    type: actionTypes.EDIT_TUTORIAL,
    payload: payload
})

export const editTutorialSuccess = (payload) => ({
    type: actionTypes.EDIT_TUTORIAL_SUCCESS,
    payload: payload
})

export const editTutorialFailed = (payload) => ({
    type: actionTypes.EDIT_TUTORIAL_FAILED,
    payload: payload
})

export const getClassTutorials = (payload) => ({
    type: actionTypes.GET_CLASS_TUTORIALS,
    payload: payload
})

export const getClassTutorialsSuccess = (payload) => ({
    type: actionTypes.GET_CLASS_TUTORIALS_SUCCESS,
    payload: payload
})

export const getClassTutorialsFailed = (payload) => ({
    type: actionTypes.GET_CLASS_TUTORIALS_FAILED,
    payload: payload
})