import * as actionTypes from './constants';

export const getEvents = () => ({
    type: actionTypes.GET_EVENTS
})

export const getEventsSuccess = (payload) => ({
    type: actionTypes.GET_EVENTS_SUCCESS,
    payload: payload
})

export const getEventsFailed = (payload) => ({
    type: actionTypes.GET_EVENTS_FAILED,
    payload: payload
})

export const addEvent = (payload) => ({
    type: actionTypes.ADD_EVENT,
    payload: payload
})

export const addEventSuccess = (payload) => ({
    type: actionTypes.ADD_EVENT_SUCCESS,
    payload: payload
})

export const addEventFailed = (payload) => ({
    type: actionTypes.ADD_EVENT_FAILED,
    payload: payload
})

export const deleteEvent = (payload) => ({
    type: actionTypes.DELETE_EVENT,
    payload: payload
})

export const deleteEventSuccess = (payload) => ({
    type: actionTypes.DELETE_EVENT_SUCCESS,
    payload: payload
})

export const deleteEventFailed = (payload) => ({
    type: actionTypes.DELETE_EVENT_FAILED,
    payload: payload
})