import * as actionTypes from './constants';

export const getClasses = () => ({
    type: actionTypes.GET_CLASSES
});

export const getClassesSuccess = (payload) => ({
    type: actionTypes.GET_CLASSES_SUCCESS,
    payload: payload
});

export const getClassesFailed = (payload) => ({
    type: actionTypes.GET_CLASSES_SUCCESS,
    payload: payload
});