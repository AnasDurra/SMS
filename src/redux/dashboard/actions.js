import * as actionTypes from './constants';

export const getSta = () => ({
    type: actionTypes.GET_STATISTICS
});

export const getStaSuccess = (payload) => ({
    type: actionTypes.GET_STATISTICS_SUCCESS,
    payload: payload
});

export const getStaFailed = (payload) => ({
    type: actionTypes.GET_STATISTICS_FAILED,
    payload: payload
});