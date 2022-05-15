import * as actionTypes from './constants';

// Actions for subjects
export const getTeacherSubjects = (payload) => ({
    type: actionTypes.GET_TEACHER_SUBJECTS,
    payload: payload
});

export const getTeacherSubjectsSuccess = (payload) => ({
    type: actionTypes.GET_TEACHER_SUBJECTS_SUCCESS,
    payload: payload
});

export const getTeacherSubjectsFailed = (payload) => ({
    type: actionTypes.GET_TEACHER_SUBJECTS_FAILED,
    payload: payload
});