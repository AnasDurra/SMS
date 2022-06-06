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

export const deleteAssignment = (payload) => ({
    type: actionTypes.DELETE_ASSIGNMENT,
    payload: payload
});

export const deleteAssignmentSuccess = (payload) => ({
    type: actionTypes.DELETE_ASSIGNMENT_SUCCESS,
    payload: payload
});

export const deleteAssignmentFailed = (payload) => ({
    type: actionTypes.DELETE_ASSIGNMENT_FAILED,
    payload: payload
});

export const updateAssignment = (payload) => ({
    type: actionTypes.UPDATE_ASSIGNMENT,
    payload: payload
})

export const updateAssignmentSuccess = (payload) => ({
    type: actionTypes.UPDATE_ASSIGNMENT_SUCCESS,
    payload: payload
})

export const updateAssignmentFailed = (payload) => ({
    type: actionTypes.UPDATE_ASSIGNMENT_FAILED ,
    payload: payload
})

export const getStudentAssignments = (payload) => ({
    type: actionTypes.GET_STUDENT_ASSIGNMENTS,
    payload: payload
});

export const getStudentAssignmentsSuccess = (payload) => ({
    type: actionTypes.GET_STUDENT_ASSIGNMENTS_SUCCESS,
    payload: payload
});

export const getStudentAssignmentsFailed = (payload) => ({
    type: actionTypes.GET_STUDENT_ASSIGNMENTS_FAILED,
    payload: payload
});
