import * as actionTypes from './constants';

export const getTypes = () => ({
    type: actionTypes.GET_TYPES
})

export const getTypesSuccess = (payload) => ({
    type: actionTypes.GET_TYPES_SUCCESS,
    payload: payload
})

export const getTypesFailed = (payload) => ({
    type: actionTypes.GET_TYPES_FAILED,
    payload: payload
})

export const setMarks = (payload) => ({
    type: actionTypes.SET_MARKS,
    payload: payload
})

export const setMarksSuccess = (payload) => ({
    type: actionTypes.SET_MARKS_SUCCESS,
    payload: payload
})

export const setMarksFailed = (payload) => ({
    type: actionTypes.SET_MARKS_FAILED,
    payload: payload
})

export const editMarks = (payload) => ({
    type: actionTypes.EDIT_MARKS,
    payload: payload
})

export const editMarksSuccess = (payload) => ({
    type: actionTypes.EDIT_MARKS_SUCCESS,
    payload: payload
})

export const editMarksFailed = (payload) => ({
    type: actionTypes.EDIT_MARKS_FAILED,
    payload: payload
})

export const getSubjectMarks = (payload) => ({
    type: actionTypes.GET_SUBJECT_MARKS,
    payload: payload
})

export const getSubjectMarksSuccess = (payload) => ({
    type: actionTypes.GET_SUBJECT_MARKS_SUCCESS,
    payload: payload
})

export const getSubjectMarksFailed = (payload) => ({
    type: actionTypes.GET_SUBJECT_MARKS_FAILED,
    payload: payload
})