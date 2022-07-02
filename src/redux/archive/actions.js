import * as actionTypes from './constants';

export const getYears = () => ({
    type: actionTypes.GET_YEARS,
});

export const getYearsSuccess = (payload) => ({
    type: actionTypes.GET_YEARS_SUCCESS,
    payload: payload
});

export const getYearsFailed = (payload) => ({
    type: actionTypes.GET_YEARS_FAILED,
    payload: payload
});

export const getActiveYear = () => ({
    type: actionTypes.GET_ACTIVE_YEAR,
});

export const getActiveYearSuccess = (payload) => ({
    type: actionTypes.GET_ACTIVE_YEAR_SUCCESS,
    payload: payload
});

export const getActiveYearFailed = (payload) => ({
    type: actionTypes.GET_ACTIVE_YEAR_FAILED,
    payload: payload
});

export const changeActiveYear = (payload) => ({
    type: actionTypes.CHANGE_ACTIVE_YEAR,
    payload: payload
});

export const changeActiveYearSuccess = (payload) => ({
    type: actionTypes.CHANGE_ACTIVE_YEAR_SUCCESS,
    payload: payload
});

export const changeActiveYearFailed = (payload) => ({
    type: actionTypes.CHANGE_ACTIVE_YEAR_FAILED,
    payload: payload
});

export const checkActiveYear = () => ({
    type: actionTypes.CHECK_ACTIVE_YEAR
});

export const checkActiveYearSuccess = (payload) => ({
    type: actionTypes.CHECK_ACTIVE_YEAR_SUCCESS,
    payload: payload
});

export const checkActiveYearFailed = (payload) => ({
    type: actionTypes.CHECK_ACTIVE_YEAR_FAILED,
    payload: payload
});