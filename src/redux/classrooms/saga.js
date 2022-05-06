import {all, fork, takeEvery, call, put, takeLatest} from "redux-saga/effects";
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

const getClasrooms = () => {
    return axios.get('http://127.0.0.1:8000/api/classrooms/all', config);
}

const deleteClassroom = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/classrooms/delete',payload ,config);
}

const addClassroom = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/classrooms/add', payload, config);
}

const updateClassroom = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/classrooms/update', payload, config);
}

function* getClassroomsSaga () {
    try {
        const response = yield call(getClasrooms);
        yield put(actions.getCalssroomsSuccess({
            classrooms: response.data,
        }));
    }
    catch(error) {
        yield put(actions.getCalssroomsFailed({
            error: error
        }));
    }
}

function* deleteClassroomSaga ({payload}) {
    try {
        const response = yield call(deleteClassroom, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteClassroomSuccess({
            classroom: response.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.deleteClassroomFailed({
            error: error
        }));
    }
}

function* addClassroomSaga ({payload}) {
    try {
        const response = yield call(addClassroom, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.addClassroomSuccess({
            classroom: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.addClassroomFailed({
            error: error
        }));
    }
}

function* updateClassroomSaga ({payload}) {
    try {
        const response = yield call(updateClassroom, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.updateClassroomSuccess({
            classroom: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.updateClassroomFailed({
            error: error
        }));
    }
}

function* watchGetClassrooms () {
    yield takeEvery(actionTypes.GET_CLASSROOMS, getClassroomsSaga);
}

function* watchDeleteClassroom () {
    yield takeEvery(actionTypes.DELETE_CLASSROOM, deleteClassroomSaga);
}

function* watchAddClassroom () {
    yield takeEvery(actionTypes.ADD_CLASSROOM, addClassroomSaga);
}

function* watchUpdateClassroom () {
    yield takeEvery(actionTypes.UPDATE_CLASSROOM, updateClassroomSaga);
}

function* ClassroomsSaga() {
    yield all([
        fork(watchGetClassrooms),
        fork(watchDeleteClassroom),
        fork(watchAddClassroom),
        fork(watchUpdateClassroom),
    ]);
}

export default ClassroomsSaga;