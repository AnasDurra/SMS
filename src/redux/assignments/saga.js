import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import AxiosInstance from "../axiosInstance";
import { handleResponse } from "../helpers";

const getAssignments= (payload) => {
    return AxiosInstance().post('assignment/get_teacher', payload);
}

const addAssignment = (payload) => {
    return AxiosInstance().post('assignment/add', payload);
}

const deleteAssignment = (payload) => {
    return AxiosInstance().post('assignment/delete', payload);
}

const updateAssignment = (payload) => {
    return AxiosInstance().post('assignment/update', payload);
}

const getStudentAssignments= (payload) => {
    return AxiosInstance().post('assignment/get_student', payload);
}

function* getAssignmentsSaga ({payload}) {
    try {
        const response = yield call(getAssignments, payload);
        console.log(response);
        yield put(actions.getAssignmentsSuccess({
            assignments: response.data.teacher.assignments
        }));
    }
    catch(error) {
        yield put(actions.getAssignmentsFailed({
            error: error
        }));
    }
}

function* addAssignmentSaga ({payload}) {
    try {
        const response = yield call(addAssignment, payload);
        yield put(actions.addAssignmentSuccess({
            assignment: response.data.data,
        }));
    }
    catch(error) {
        yield put(actions.addAssignmentFailed({
            error: error
        }))
    }
}

function* deleteAssignmentSaga ({payload}) {
    try {
        const response = yield call(deleteAssignment, payload);
        //console.log(response);
        yield call (handleResponse, 'Deleted');
        yield put(actions.deleteAssignmentSuccess({
            assignment: response.data.data,
        }));
    }
    catch(error) {
        yield put(actions.deleteAssignmentFailed({
            error: error
        }))
    }
}

function* updateAssignmentSaga ({payload}) {
    try {
        const response = yield call(updateAssignment, payload);
        console.log(response);
        yield put(actions.updateAssignmentSuccess({
            assignment: response.data.data,
        }));
    }
    catch(error) {
        yield put(actions.updateAssignmentFailed({
            error: error
        }))
    }
}

function* getStudentAssignmentsSaga ({payload}) {
    try {
        const response = yield call(getStudentAssignments, payload);
        //console.log(response);
        yield put(actions.getStudentAssignmentsSuccess({
            assignments: response.data
        }));
    }
    catch(error) {
        yield put(actions.getStudentAssignmentsFailed({
            error: error
        }));
    }
}

function* watchGetAssignments() {
    yield takeEvery(actionTypes.GET_ASSIGNMENTS, getAssignmentsSaga);
}

function* watchAddAssignment() {
    yield takeEvery(actionTypes.ADD_ASSIGNMENT, addAssignmentSaga);
}

function* watchDeleteAssignment() {
    yield takeEvery(actionTypes.DELETE_ASSIGNMENT, deleteAssignmentSaga);
}

function* watchUpdateAssignment() {
    yield takeEvery(actionTypes.UPDATE_ASSIGNMENT, updateAssignmentSaga);
}

function* watchGetStudentAssignments() {
    yield takeEvery(actionTypes.GET_STUDENT_ASSIGNMENTS, getStudentAssignmentsSaga);
}

function* AssignmentsSaga() {
    yield all([
        fork( watchGetAssignments ),
        fork( watchAddAssignment ),
        fork( watchDeleteAssignment ),
        fork( watchUpdateAssignment ),
        fork( watchGetStudentAssignments ),
    ]);
}

export default AssignmentsSaga;