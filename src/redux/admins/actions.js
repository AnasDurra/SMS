import * as actionTypes from './constants';

export const getAdmins = () => ({
    type: actionTypes.GET_ADMINS,
});

export const getAdminsSuccess = (payload) => ({
    type: actionTypes.GET_ADMINS_SUCCESS,
    payload: payload
});

export const getAdminsFailed = (payload) => ({
    type: actionTypes.GET_ADMINS_FAILED,
    payload: payload
});

export const addAdmin = (payload) => ({
    type: actionTypes.ADD_ADMIN,
    payload: payload
});

export const addAdminSuccess = (payload) => ({
    type: actionTypes.ADD_ADMIN_SUCCESS,
    payload: payload
});

export const addAdminFailed = (payload) => ({
    type: actionTypes.ADD_ADMIN_FAILED,
    payload: payload
});

export const deleteAdmin = (payload) => ({
    type: actionTypes.DELETE_ADMIN,
    payload: payload
});

export const deleteAdminSuccess = (payload) => ({
    type: actionTypes.DELETE_ADMIN_SUCCESS,
    payload: payload
});

export const deleteAdminFailed = (payload) => ({
    type: actionTypes.DELETE_ADMIN_FAILED,
    payload: payload
});

export const updateAdmin = (payload) => ({
    type: actionTypes.UPDATE_ADMIN,
    payload: payload
});

export const updateAdminSuccess = (payload) => ({
    type: actionTypes.UPDATE_ADMIN_SUCCESS,
    payload: payload
});

export const updateAdminFailed = (payload) => ({
    type: actionTypes.UPDATE_ADMIN_FAILED,
    payload: payload
});

export const getTags = () => ({
    type: actionTypes.GET_TAGS,
});

export const getTagsSuccess = (payload) => ({
    type: actionTypes.GET_TAGS_SUCCESS,
    payload: payload
});

export const getTagsFailed = (payload) => ({
    type: actionTypes.GET_TAGS_FAILED,
    payload: payload
});