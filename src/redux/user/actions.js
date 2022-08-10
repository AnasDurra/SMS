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

export const logOutUser = (payload) => ({
    type: actionTypes.USER_LOG_OUT,
    payload: payload
})

export const logOutUserSuccess = (payload) => ({
    type: actionTypes.USER_LOG_OUT_SUCCESS,
    payload: payload
})

export const logOutUserFailed = (payload) => ({
    type: actionTypes.USER_LOG_OUT_FAILED,
    payload: payload
})

export const updateUser = (payload) => ({
    type: actionTypes.USER_UPDATE,
    payload: payload
})

export const updateUserSuccess = (payload) => ({
    type: actionTypes.USER_UPDATE_SUCCESS,
    payload: payload
})

export const updateUserFailed = (payload) => ({
    type: actionTypes.USER_UPDATE_FAILED,
    payload: payload
})
