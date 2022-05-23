import * as actionTypes from './constants';

export const getAssignments = (payload) => ({
    type: actionTypes.GET_ASSIGNMENTS,
    payload: payload
});

export const getAssignmentsSuccess = (payload) => ({
    type: actionTypes.GET_ASSIGNMENTS_SUCCESS,
    payload: payload
});

export const getAssignmentsFailed = (payload) => ({
    type: actionTypes.GET_ASSIGNMENTS_FAILED,
    payload: payload
});

export const addAssignment = (payload) => ({
    type: actionTypes.ADD_ASSIGNMENT,
    payload: payload
});

export const addAssignmentSuccess = (payload) => ({
    type: actionTypes.ADD_ASSIGNMENT_SUCCESS,
    payload: payload
});

export const addAssignmentFailed = (payload) => ({
    type: actionTypes.ADD_ASSIGNMENT_FAILED,
    payload: payload
});
