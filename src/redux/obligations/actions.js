import * as actionTypes from './constants';

export const sendObligation = (payload) => ({
    type: actionTypes.SEND_OBLIGATION,
    payload: payload
});

export const sendObligationSuccess = (payload) => ({
    type: actionTypes.SEND_OBLIGATION_SUCCESS,
    payload: payload
});

export const sendObligationFailed = (payload) => ({
    type: actionTypes.SEND_OBLIGATION_FAILED,
    payload: payload
});

export const getObligations = (payload) => ({
    type: actionTypes.GET_OBLIGATIONS,
    payload: payload
});

export const getObligationsSuccess = (payload) => ({
    type: actionTypes.GET_OBLIGATIONS_SUCCESS,
    payload: payload
});

export const getObligationsFailed = (payload) => ({
    type: actionTypes.GET_OBLIGATIONS_FAILED,
    payload: payload
});