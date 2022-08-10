import {all, fork, takeEvery, call, put, takeLatest} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getClasrooms = () => {
    return AxiosInstance().get('classrooms/all');
}

const deleteClassroom = (payload) => {
    return AxiosInstance().post('classrooms/delete', payload);
}

const addClassroom = (payload) => {
    return AxiosInstance().post('classrooms/add', payload);
}

const updateClassroom = (payload) => {
    return AxiosInstance().post('classrooms/update', payload);
}

const downloadResults = (payload) => {
    return AxiosInstance().post('classroom/result', payload);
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

function* downloadResultsSaga ({payload}) {
    // try {
        const response = yield call(downloadResults, payload);
        console.log(response.data);
        yield call(handleResponse, 'Downloaded');
        yield put(actions.downloadResultsSuccess());
    // }
    // catch(error) {
    //     yield call(handleError, error);
    //     yield put(actions.updateClassroomFailed({
    //         error: error
    //     }));
    // }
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

function* watchDownloadsResults () {
    yield takeEvery(actionTypes.DOWNLOAD_RESULTS, downloadResultsSaga);
}

function* ClassroomsSaga() {
    yield all([
        fork(watchGetClassrooms),
        fork(watchDeleteClassroom),
        fork(watchAddClassroom),
        fork(watchUpdateClassroom),
        fork(watchDownloadsResults),
    ]);
}

export default ClassroomsSaga;