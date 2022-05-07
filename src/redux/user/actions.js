import * as actionTypes from './constants';

export const logInUser = (payload) => ({
    type: actionTypes.USER_LOG_IN,
    payload: payload
})

export const logInUserSuccess = (payload) => ({
    type: actionTypes.USER_LOG_IN_SUCCESS,
    payload: payload
})

export const logInUserFailed = (payload) => ({
    type: actionTypes.USER_LOG_IN_FAILED,
    payload: payload
})
