import * as actionTypes from './constants';

export const sendComplain = (payload) => ({
    type: actionTypes.SEND_COMPLAIN,
    payload: payload
});

export const sendComplainSuccess = (payload) => ({
    type: actionTypes.SEND_COMPLAIN_SUCCESS,
    payload: payload
});

export const sendComplainFailed = (payload) => ({
    type: actionTypes.SEND_COMPLAIN_FAILED,
    payload: payload
});

export const getComplains = () => ({
    type: actionTypes.GET_COMPLAINS,
});

export const getComplainsSuccess = (payload) => ({
    type: actionTypes.GET_COMPLAINS_SUCCESS,
    payload: payload
});

export const getComplainsFailed = (payload) => ({
    type: actionTypes.GET_COMPLAINS_FAILED,
    payload: payload
});

export const complainSeen = (payload) => ({
    type: actionTypes.COMPLAIN_SEEN,
    payload: payload
});

export const complainSeenSuccess = (payload) => ({
    type: actionTypes.COMPLAIN_SEEN_SUCCESS,
    payload: payload
});

export const complainSeenFailed = (payload) => ({
    type: actionTypes.COMPLAIN_SEEN_FAILED,
    payload: payload
});