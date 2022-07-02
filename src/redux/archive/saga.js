import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getYears = () => {
    return AxiosInstance().get('archive/years');
}

const getActiveYear = () => {
    return AxiosInstance().get('archive/activeYear');
}

const changeActiveYear = (payload) => {
    return AxiosInstance().post('archive/switchActiveYear', payload);
}

const checkActiveYear = () => {
    return AxiosInstance().get('archive/lastYearCheck');
}

function* getYearsSaga() {
    try {
        const response = yield call(getYears);
        yield put(actions.getYearsSuccess({
            years: response.data.data,
        }));
    }
    catch (error) {
        yield put(actions.getYearsFailed({
            error: error
        }));
    }
}

function* getActiveYearSaga() {
    try {
        const response = yield call(getActiveYear);
        yield put(actions.getActiveYearSuccess({
            activeYear: response.data,
        }));
    }
    catch (error) {
        yield put(actions.getActiveYearFailed({
            error: error
        }));
    }
}

function* changeActiveYearSaga({payload}) {
    try {
        console.log(payload);
        const response = yield call(changeActiveYear, payload);
        yield put(actions.changeActiveYearSuccess({
            activeYear: response.data,
        }));
    }
    catch (error) {
        yield put(actions.changeActiveYearFailed({
            error: error
        }));
    }
}

function* checkActiveYearSaga() {
    try {
        const response = yield call(checkActiveYear);
        yield put(actions.checkActiveYearSuccess({
            check: response.data,
        }));
    }
    catch (error) {
        yield put(actions.checkActiveYearFailed({
            error: error
        }));
    }
}

function* watchGetYears() {
    yield takeEvery(actionTypes.GET_YEARS, getYearsSaga);
}

function* watchGetActiveYear() {
    yield takeEvery(actionTypes.GET_ACTIVE_YEAR, getActiveYearSaga);
}

function* watchChangeActiveYear() {
    yield takeEvery(actionTypes.CHANGE_ACTIVE_YEAR, changeActiveYearSaga);
}

function* watchCheckActiveYear() {
    yield takeEvery(actionTypes.CHECK_ACTIVE_YEAR, checkActiveYearSaga);
}

function* ArchiveSaga() {
    yield all([
        fork(watchGetYears),
        fork(watchGetActiveYear),
        fork(watchChangeActiveYear),
        fork(watchCheckActiveYear),
    ]);
}

export default ArchiveSaga;