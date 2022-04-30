import * as actionTypes from './constants';

export const getStudents = () => ({
    type: actionTypes.GET_STUDENTS
})

export const getStudentsSuccess = (payload) => ({
    type: actionTypes.GET_STUDENTS_SUCCESS,
    payload: payload
})

export const getStudentsFailed = (payload) => ({
    type: actionTypes.GET_STUDENTS_FAILED,
    payload: payload
})