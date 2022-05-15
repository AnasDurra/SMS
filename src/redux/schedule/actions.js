import * as actionTypes from './constants';

export const createSchedule = (payload) => ({
    type: actionTypes.CREATE_SCHEDULE,
    payload: payload
})

export const createScheduleSuccess = (payload) => ({
    type: actionTypes.CREATE_SCHEDULE_SUCCESS,
    payload: payload
})

export const createScheduleFailed = (payload) => ({
    type: actionTypes.CREATE_SCHEDULE_FAILED,
    payload: payload
})

export const getSchedule = (payload) => ({
    type: actionTypes.GET_SCHEDULE,
    payload: payload
})

export const getScheduleSuccess = (payload) => ({
    type: actionTypes.GET_SCHEDULE_SUCCESS,
    payload: payload
})

export const getScheduleFailed = (payload) => ({
    type: actionTypes.GET_SCHEDULE_FAILED,
    payload: payload
})