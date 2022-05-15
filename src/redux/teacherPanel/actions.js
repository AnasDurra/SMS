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

// Actions for calssRooms
export const getTeacherClassrooms = (payload) => ({
    type: actionTypes.GET_TEACHER_CLASSROOMS,
    payload: payload
});

export const getTeacherClassroomsSuccess = (payload) => ({
    type: actionTypes.GET_TEACHER_CLASSROOMS_SUCCESS,
    payload: payload
});

export const getTeacherClassroomsFailed = (payload) => ({
    type: actionTypes.GET_TEACHER_CLASSROOMS_FAILED,
    payload: payload
});
