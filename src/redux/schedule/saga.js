import { all, fork, takeEvery, call, put } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const createSchedule = (payload) => {
    return AxiosInstance().post('weeklySchedule/add', payload);
}

const getSchedule = (payload) => {
    console.log(payload);
    return AxiosInstance().post('weeklySchedule/get', payload);
}

const editSchedule = (payload) => {
    return AxiosInstance().post('weeklySchedule/edit', payload);
}

const deleteSchedule = (payload) => {
    return AxiosInstance().post('weeklySchedule/delete', payload);
}

function* createScheduleSaga({ payload }) {
    try {
        const response = yield call(createSchedule, payload);
        console.log(response);
        yield call(handleResponse, 'Added');
        yield put(actions.createScheduleSuccess({
            schedule: response.data
        }))
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.createScheduleFailed({
            error: error
        }))
    }
}

function* getScheduleSaga({ payload }) {
    try {
        const response = yield call(getSchedule, payload);
        yield put(actions.getScheduleSuccess({
            schedule: response.data
        }))
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getScheduleFailed({
            error: error
        }))
    }
}

function* editScheduleSaga({ payload }) {
    try {
        const response = yield call(editSchedule, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.editScheduleSuccess({
            schedule: response.data
        }))
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.editScheduleFailed({
            error: error
        }))
    }
}

function* deleteScheduleSaga({ payload }) {
    try {
        const response = yield call(deleteSchedule, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteScheduleSuccess({
            schedule: response.data
        }))
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.deleteScheduleFailed({
            error: error
        }))
    }
}

function* watchCreateScheduleSaga() {
    yield takeEvery(actionTypes.CREATE_SCHEDULE, createScheduleSaga);
}

function* watchGetScheduleSaga() {
    yield takeEvery(actionTypes.GET_SCHEDULE, getScheduleSaga);
}

function* watchEditScheduleSaga() {
    yield takeEvery(actionTypes.EDIT_SCHEDULE, editScheduleSaga);
}

function* watchDeleteScheduleSaga() {
    yield takeEvery(actionTypes.DELETE_SCHEDULE, deleteScheduleSaga);
}

function* ScheduleSaga() {
    yield all([
        fork(watchCreateScheduleSaga),
        fork(watchGetScheduleSaga),
        fork(watchEditScheduleSaga),
        fork(watchDeleteScheduleSaga),
    ]);
}

export default ScheduleSaga;