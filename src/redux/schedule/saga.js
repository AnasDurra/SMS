import { all, fork, takeEvery, call, put } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const createSchedule = (payload) => {
    return AxiosInstance().post('weeklySchedule/add', payload);
}

const getSchedule = (payload) => {
    return AxiosInstance().post('weeklySchedule/get', payload);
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

function* watchCreateScheduleSaga() {
    yield takeEvery(actionTypes.CREATE_SCHEDULE, createScheduleSaga);
}

function* watchGetScheduleSaga() {
    yield takeEvery(actionTypes.GET_SCHEDULE, getScheduleSaga);
}

function* ScheduleSaga() {
    yield all([
        fork(watchCreateScheduleSaga),
        fork(watchGetScheduleSaga),
    ]);
}

export default ScheduleSaga;