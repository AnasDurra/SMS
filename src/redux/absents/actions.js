import * as actionTypes from './constants';

export const addAbsents = (payload) => ({
    type: actionTypes.ADD_ABSENTS,
    payload: payload
});

export const addAbsentsSuccess = (payload) => ({
    type: actionTypes.ADD_ABSENTS_SUCCESS,
    payload: payload
});

export const addAbsentsFailed = (payload) => ({
    type: actionTypes.ADD_ABSENTS_FAILED,
    payload: payload
});

export const deleteAbsent = (payload) => ({
    type: actionTypes.DELETE_ABSENT,
    payload: payload
});

export const deleteAbsentSuccess = (payload) => ({
    type: actionTypes.DELETE_ABSENT_SUCCESS,
    payload: payload
});

export const deleteAbsentFailed = (payload) => ({
    type: actionTypes.DELETE_ABSENT_FAILED,
    payload: payload
});

export const justifyAbsent = (payload) => ({
    type: actionTypes.JUSTIFY_ABSENT,
    payload: payload
});

export const justifyAbsentSuccess = (payload) => ({
    type: actionTypes.JUSTIFY_ABSENT_SUCCESS,
    payload: payload
});

export const justifyAbsentFailed = (payload) => ({
    type: actionTypes.JUSTIFY_ABSENT_FAILED,
    payload: payload
});