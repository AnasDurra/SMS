import * as actionTypes from './constants';

export const getLastYearClasses = () => ({
    type: actionTypes.GET_LAST_YEAR_CLASSES,
});

export const getLastYearClassesSuccess = (payload) => ({
    type: actionTypes.GET_LAST_YEAR_CLASSES_SUCCESS,
    payload: payload
});

export const getLastYearClassesFailed = (payload) => ({
    type: actionTypes.GET_LAST_YEAR_CLASSES_FAILED,
    payload: payload
});


export const getClassStudents = (payload) => ({
    type: actionTypes.GET_CLASS_STUDENTS,
    payload: payload,
});

export const getClassStudentsSuccess = (payload) => ({
    type: actionTypes.GET_CLASS_STUDENTS_SUCCESS,
    payload: payload
});

export const getClassStudentsFailed = (payload) => ({
    type: actionTypes.GET_CLASS_STUDENTS_FAILED,
    payload: payload
});

export const importStudents = (payload) => ({
    type: actionTypes.IMPORT_STUDENTS,
    payload: payload,
});

export const importStudentsSuccess = (payload) => ({
    type: actionTypes.IMPORT_STUDENTS_SUCCESS,
    payload: payload
});

export const importStudentsFailed = (payload) => ({
    type: actionTypes.IMPORT_STUDENTS_FAILED,
    payload: payload
});