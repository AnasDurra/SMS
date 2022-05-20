import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const addAbsents = (payload) => {
    return AxiosInstance().post('absents/add', payload);
}

const deleteAbsent = (payload) => {
    return AxiosInstance().post('absents/delete', payload);
}

const justifyAbsent = (payload) => {
    return AxiosInstance().post('absents/justified', payload);
}

function* addAbsentsSaga({payload}) {
    try {
        const response = yield call(addAbsents, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.addAbsentsSuccess({
            absents: response.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.addAbsentsFailed({
            error: error
        }));
    }
}

function* deleteAbsentSaga({payload}) {
    try {
        const response = yield call(deleteAbsent, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteAbsentSuccess({
            absents: response.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.deleteAbsentFailed({
            error: error
        }));
    }
}

function* justifyAbsentSaga({payload}) {
    try {
        const response = yield call(justifyAbsent, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.justifyAbsentSuccess({
            absents: response.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.justifyAbsentFailed({
            error: error
        }));
    }
}

function* watchAddAbsents() {
    yield takeEvery(actionTypes.ADD_ABSENTS, addAbsentsSaga);
}

function* watchDeleteAbsent() {
    yield takeEvery(actionTypes.DELETE_ABSENT, deleteAbsentSaga);
}

function* watchJustifyAbsent() {
    yield takeEvery(actionTypes.JUSTIFY_ABSENT, justifyAbsentSaga);
}

function* AbsentsSaga() {
    yield all([
        fork(watchAddAbsents),
        fork(watchDeleteAbsent),
        fork(watchJustifyAbsent),
    ]);
}

export default AbsentsSaga;