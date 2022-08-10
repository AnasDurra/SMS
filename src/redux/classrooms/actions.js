import * as actionTypes from './constants';

export const getCalssrooms = () => ({
    type: actionTypes.GET_CLASSROOMS
})

export const getCalssroomsSuccess = (payload) => ({
    type: actionTypes.GET_CLASSROOMS_SUCCESS,
    payload: payload
})

export const getCalssroomsFailed = (payload) => ({
    type: actionTypes.GET_CLASSROOMS_FAILED,
    payload: payload
})

export const deleteClassroom = (payload) => ({
    type: actionTypes.DELETE_CLASSROOM,
    payload: payload
})

export const deleteClassroomSuccess = (payload) => ({
    type: actionTypes.DELETE_CLASSROOM_SUCCESS,
    payload: payload
})

export const deleteClassroomFailed = (payload) => ({
    type: actionTypes.DELETE_CLASSROOM_FAILED,
    payload: payload
})

export const addClassroom = (payload) => ({
    type: actionTypes.ADD_CLASSROOM,
    payload: payload
})

export const addClassroomSuccess = (payload) => ({
    type: actionTypes.ADD_CLASSROOM_SUCCESS,
    payload: payload
})

export const addClassroomFailed = (payload) => ({
    type: actionTypes.ADD_CLASSROOM_FAILED,
    payload: payload
})

export const updateClassroom = (payload) => ({
    type: actionTypes.UPDATE_CLASSROOM,
    payload: payload
})

export const updateClassroomSuccess = (payload) => ({
    type: actionTypes.UPDATE_CLASSROOM_SUCCESS,
    payload: payload
})

export const updateClassroomFailed = (payload) => ({
    type: actionTypes.UPDATE_CLASSROOM_FAILED,
    payload: payload
})

export const downloadResults = (payload) => ({
    type: actionTypes.DOWNLOAD_RESULTS,
    payload: payload
})

export const downloadResultsSuccess = (payload) => ({
    type: actionTypes.DOWNLOAD_RESULTS_SUCCESS,
    payload: payload
})

export const downloadResultsFailed = (payload) => ({
    type: actionTypes.DOWNLOAD_RESULTS_FAILED,
    payload: payload
})