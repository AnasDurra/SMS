import {all, fork, takeEvery, takeLatest, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getSta = () => {
    return AxiosInstance().get('statistics');
}

function* getStaSaga () {
    try {
        const response = yield call(getSta);
        yield put(actions.getStaSuccess({
            statistics: response.data
        }));
    }
    catch(error) {
        yield put(actions.getStaFailed({
            error: error
        }));
    }
}

function* watchGetSta() {
    yield takeEvery(actionTypes.GET_STATISTICS, getStaSaga);
}

function* DashboardSaga() {
    yield all([
        fork(watchGetSta),
    ]);
}

export default DashboardSaga;