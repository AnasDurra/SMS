import * as actionTypes from './constants';

export const getTeacherSchedule = (payload) => ({
    type: actionTypes.GET_TEACHER_SCHEDULE,
    payload: payload
});

export const getTeacherScheduleSuccess = (payload) => ({
    type: actionTypes.GET_TEACHER_SCHEDULE_SUCCESS,
    payload: payload
});

export const getTeacherScheduleFailed = (payload) => ({
    type: actionTypes.GET_TEACHER_SCHEDULE_FAILED,
    payload: payload
});