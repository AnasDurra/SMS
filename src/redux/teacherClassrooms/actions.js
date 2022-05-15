import * as actionTypes from './constants';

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