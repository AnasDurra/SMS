import * as actionTypes from './constants';

export const getTeachers = () => ({
    type: actionTypes.GET_TEACHERS
})

export const getTeachersSuccess = (payload) => ({
    type: actionTypes.GET_TEACHERS_SUCCESS,
    payload: payload
})

export const getTeachersFailed = (payload) => ({
    type: actionTypes.GET_TEACHERS_FAILED,
    payload: payload
})

export const addTeacher = (payload) => ({
    type: actionTypes.ADD_TEACHER,
    payload: payload
})

export const addTeacherSuccess = (payload) => ({
    type: actionTypes.ADD_TEACHER_SUCCESS,
    payload: payload
})

export const addTeacherFailed = (payload) => ({
    type: actionTypes.ADD_TEACHER_FAILED,
    payload: payload
})

export const deleteTeacher = (payload) => ({
    type: actionTypes.DELETE_TEACHER,
    payload: payload
})

export const deleteTeacherSuccess = (payload) => ({
    type: actionTypes.DELETE_TEACHER_SUCCESS,
    payload: payload
})

export const deleteTeacherFailed = (payload) => ({
    type: actionTypes.DELETE_TEACHER_FAILED,
    payload: payload
})

export const updateTeacher = (payload) => ({
    type: actionTypes.UPDATE_TEACHER,
    payload: payload
})

export const updateTeacherSuccess = (payload) => ({
    type: actionTypes.UPDATE_TEACHER_SUCCESS,
    payload: payload
})

export const updateTeacherFailed = (payload) => ({
    type: actionTypes.UPDATE_TEACHER_FAILED,
    payload: payload
})