import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import axios from "axios";
import { handleError, handleResponse } from "../helpers";
import * as token from './../token';

let config = {
    headers: {
        Authorization: token.token
    }
}

const getEvents = () => {
    return axios.get('http://127.0.0.1:8000/api/events/all', config);
}

const addEvent = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/events/add',payload ,config);
}

function* getEventsSaga() {
    try {
        const response = yield call(getEvents);
        yield put(actions.getEventsSuccess({
            events: response.data,
        }));
    }
    catch (error) {
        yield put(actions.getEventsFailed({
            error: error
        }));
    }
}

function* addEventSaga({payload}) {
    try {
        const response = yield call(addEvent, payload);
        console.log(response);
        yield call(handleResponse, 'Added');
        yield put(actions.addEventSuccess({
            event: response.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.addEventFailed({
            error: error
        }));
    }
}

function* watchGetEvents() {
    yield takeEvery(actionTypes.GET_EVENTS, getEventsSaga);
}

function* watchAddEvent() {
    yield takeEvery(actionTypes.ADD_EVENT, addEventSaga);
}

function* EventsSaga() {
    yield all([
        fork(watchGetEvents),
        fork(watchAddEvent),
    ]);
}

export default EventsSaga;