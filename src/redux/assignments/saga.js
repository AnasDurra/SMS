import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import AxiosInstance from "../axiosInstance";

const getAssignments= (payload) => {
    console.log(payload)
    return AxiosInstance().post('assignment/get_teacher', payload);
}

const addAssignment = (payload) => {
    return AxiosInstance().post('assignment/add', payload);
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

function* watchGetAssignments() {
    yield takeEvery(actionTypes.GET_ASSIGNMENTS, getAssignmentsSaga);
}

function* watchAddAssignment() {
    yield takeEvery(actionTypes.ADD_ASSIGNMENT, addAssignmentSaga);
}

function* AssignmentsSaga() {
    yield all([
        fork( watchGetAssignments),
        fork( watchAddAssignment),
    ]);
}

export default AssignmentsSaga;