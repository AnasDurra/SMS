import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";


const sendComplain = (payload) => {
    return AxiosInstance().post('complaint/add', payload);
}

const getComplains = () => {
    return AxiosInstance().get('complaint/getComplaints');
}

const complainSeen = (payload) => {
    return AxiosInstance().post('complaint/seenComplaint', payload);
}

function* sendComplainSaga({payload}) {
    try {
        const response = yield call(sendComplain, payload);
        yield call(handleResponse, 'Sent');
        yield put(actions.sendComplainSuccess({
            complain: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.sendComplainFailed({
            error: error
        }));
    }
}

function* getComplainsSaga() {
    try {
        const response = yield call(getComplains);
        yield put(actions.getComplainsSuccess({
            complains: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getComplainsFailed({
            error: error
        }));
    }
}

function* complainSeenSaga({payload}) {
    try {
        const response = yield call(complainSeen, payload);
        yield put(actions.complainSeenSuccess({
            complain: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.complainSeenFailed({
            error: error
        }));
    }
}

function* watchSendComplain() {
    yield takeEvery(actionTypes.SEND_COMPLAIN, sendComplainSaga);
}

function* watchGetComplains() {
    yield takeEvery(actionTypes.GET_COMPLAINS, getComplainsSaga);
}

function* watchComplainSeen() {
    yield takeEvery(actionTypes.COMPLAIN_SEEN, complainSeenSaga);
}

function* ComplainSaga() {
    yield all([
        fork(watchSendComplain),
        fork(watchGetComplains),
        fork(watchComplainSeen),
    ]);
}

export default ComplainSaga;