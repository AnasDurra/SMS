import * as actionTypes from './constants';

export const getParents = () => ({
    type: actionTypes.GET_PARENTS
})

export const getParentsSuccess = (payload) => ({
    type: actionTypes.GET_PARENTS_SUCCESS,
    payload: payload
})

export const getParentsFailed = (payload) => ({
    type: actionTypes.GET_PARENTS_FAILED,
    payload: payload
})

export const updateParent = (payload) => ({
    type: actionTypes.UPDATE_PARENT,
    payload: payload
})

export const updateParentSuccess = (payload) => ({
    type: actionTypes.UPDATE_PARENT_SUCCESS,
    payload: payload
})

export const updateParentFailed = (payload) => ({
    type: actionTypes.UPDATE_PARENT_FAILED,
    payload: payload
})

export const getMarks = (payload) => ({
    type: actionTypes.GET_MARKS,
    payload: payload
})

export const getMarksSuccess = (payload) => ({
    type: actionTypes.GET_MARKS_SUCCESS,
    payload: payload
})

export const getMarksFailed = (payload) => ({
    type: actionTypes.GET_MARKS_FAILED,
    payload: payload
})