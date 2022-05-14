import * as actionTypes from './constants';

export const getStudents = () => ({
    type: actionTypes.GET_STUDENTS,
})

export const getStudentsSuccess = (payload) => ({
    type: actionTypes.GET_STUDENTS_SUCCESS,
    payload: payload
})

export const getStudentsFailed = (payload) => ({
    type: actionTypes.GET_STUDENTS_FAILED,
    payload: payload
})

export const addStudent = (payload) => ({
    type: actionTypes.ADD_STUDENT,
    payload: payload
})

export const addStudentSuccess = (payload) => ({
    type: actionTypes.ADD_STUDENT_SUCCESS,
    payload: payload
})

export const addStudentFailed = (payload) => ({
    type: actionTypes.ADD_STUDENT_FAILED,
    payload: payload
})

export const deleteStudent = (payload) => ({
    type: actionTypes.DELETE_STUDENT,
    payload: payload
})

export const deleteStudentSuccess = (payload) => ({
    type: actionTypes.DELETE_STUDENT_SUCCESS,
    payload: payload
})

export const deleteStudentFailed = (payload) => ({
    type: actionTypes.DELETE_STUDENT_FAILED,
    payload: payload
})

export const editStudent = (payload) => ({
    type: actionTypes.EDIT_STUDENT,
    payload: payload
})

export const editStudentSuccess = (payload) => ({
    type: actionTypes.EDIT_STUDENT_SUCCESS,
    payload: payload
})

export const editStudentFailed = (payload) => ({
    type: actionTypes.EDIT_STUDENT_FAILED,
    payload: payload
})