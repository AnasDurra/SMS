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

export const editSchedule = (payload) => ({
    type: actionTypes.EDIT_SCHEDULE,
    payload: payload
})

export const editScheduleSuccess = (payload) => ({
    type: actionTypes.EDIT_SCHEDULE_SUCCESS,
    payload: payload
})

export const editScheduleFailed = (payload) => ({
    type: actionTypes.EDIT_SCHEDULE_FAILED,
    payload: payload
})

export const deleteSchedule = (payload) => ({
    type: actionTypes.DELETE_SCHEDULE,
    payload: payload
})

export const deleteScheduleSuccess = (payload) => ({
    type: actionTypes.DELETE_SCHEDULE_SUCCESS,
    payload: payload
})

export const deleteScheduleFailed = (payload) => ({
    type: actionTypes.DELETE_SCHEDULE_FAILED,
    payload: payload
})