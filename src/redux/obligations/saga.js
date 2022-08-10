import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import AxiosInstance from "../axiosInstance";
import { handleResponse } from "../helpers";

const getObligations= (payload) => {
    return AxiosInstance().post('teacher/objections', payload);
}

const sendObligation = (payload) => {
    return AxiosInstance().post('mark/object', payload);
}

function* getObligationsSaga ({payload}) {
    try {
        const response = yield call(getObligations, payload);
        yield put(actions.getObligationsSuccess({
            obligations: response.data.data,
        }));
    }
    catch(error) {
        yield put(actions.getObligationsFailed({
            error: error
        }));
    }
}

function* sendObligationSaga ({payload}) {
    try {
        const response = yield call(sendObligation, payload);
        yield call(handleResponse, 'Objection sent');
        yield put(actions.sendObligationSuccess({
            obligations: response.data,
        }));
    }
    catch(error) {
        yield put(actions.sendObligationFailed({
            error: error
        }))
    }
}

function* watchGetObligations() {
    yield takeEvery(actionTypes.GET_OBLIGATIONS, getObligationsSaga);
}

function* watchSendObligation() {
    yield takeEvery(actionTypes.SEND_OBLIGATION, sendObligationSaga);
}

function* ObligationsSaga() {
    yield all([
        fork( watchGetObligations ),
        fork( watchSendObligation ),
    ]);
}

export default ObligationsSaga;