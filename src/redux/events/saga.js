import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getEvents = () => {
    return AxiosInstance().get('events/all');
}

const addEvent = (payload) => {
    return AxiosInstance().post('events/add', payload);
}

const deleteEvent = (payload) => {
    return AxiosInstance().post('events/delete', payload);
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
        console.log(error);
        yield call(handleError, error);
        yield put(actions.addEventFailed({
            error: error
        }));
    }
}

function* deleteEventSaga({payload}) {
    try {
        const response = yield call(deleteEvent, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteEventSuccess({
            event: response.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.deleteEventFailed({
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

function* watchDeleteEvent() {
    yield takeEvery(actionTypes.DELETE_EVENT, deleteEventSaga);
}

function* EventsSaga() {
    yield all([
        fork(watchGetEvents),
        fork(watchAddEvent),
        fork(watchDeleteEvent),
    ]);
}

export default EventsSaga;