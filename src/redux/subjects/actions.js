import * as actionTypes from './constants';

export const addSubject = (payload) => ({
    type: actionTypes.ADD_SUBJECT,
    payload: payload
});

export const addSubjectSuccess = (payload) => ({
    type: actionTypes.ADD_SUBJECT_SUCCESS,
    payload: payload
});

export const addSubjectFailed = (payload) => ({
    type: actionTypes.ADD_SUBJECT_FAILED,
    payload: payload
});

export const getSubjects = () => ({
    type: actionTypes.GET_SUBJECTS,
});

export const getSubjectsSuccess = (payload) => ({
    type: actionTypes.GET_SUBJECTS_SUCCESS,
    payload: payload
});

export const getSubjectsFailed = (payload) => ({
    type: actionTypes.GET_SUBJECTS_FAILED,
    payload: payload
});

export const deleteSubject = (payload) => ({
    type: actionTypes.DELETE_SUBJECT,
    payload: payload
});

export const deleteSubjectSuccess = (payload) => ({
    type: actionTypes.DELETE_SUBJECT_SUCCESS,
    payload: payload
});

export const deleteSubjectFailed = (payload) => ({
    type: actionTypes.DELETE_SUBJECT_FAILED,
    payload: payload
});

export const updateSubject = (payload) => ({
    type: actionTypes.UPDATE_SUBJECT,
    payload: payload
});

export const updateSubjectSuccess = (payload) => ({
    type: actionTypes.UPDATE_SUBJECT_SUCCESS,
    payload: payload
});

export const updateSubjectFailed = (payload) => ({
    type: actionTypes.UPDATE_SUBJECT_FAILED,
    payload: payload
});
