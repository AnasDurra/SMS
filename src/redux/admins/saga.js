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

const getAdmins = () => {
    return axios.get('http://127.0.0.1:8000/api/admins/all', config);
}

const addAdmin = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/admins/add', payload, config);
}

const deleteAdmin = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/admins/delete', payload, config);
}

const updateAdmin = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/admins/update', payload, config);
}

function* getAdminsSaga() {
    try {
        const response = yield call(getAdmins);
        yield put(actions.getAdminsSuccess({
            admins: response.data,
        }));
    }
    catch (error) {
        yield put(actions.getAdminsFailed({
            error: error
        }));
    }
}

function* addAdminSaga({payload}) {
    try {
        const response = yield call(addAdmin, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.addAdminSuccess({
            admin: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.addAdminFailed({
            error: error
        }));
    }
}

function* deleteAdminSaga({payload}) {
    try {
        const response = yield call(deleteAdmin, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteAdminSuccess({
            admin: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.deleteAdminFailed({
            error: error
        }));
    }
}

function* updateAdminSaga({payload}) {
    try {
        const response = yield call(updateAdmin, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.updateAdminSuccess({
            admin: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.updateAdminFailed({
            error: error
        }));
    }
}

function* watchGetAdmins() {
    yield takeEvery(actionTypes.GET_ADMINS, getAdminsSaga);
}

function* watchAddAdmin() {
    yield takeEvery(actionTypes.ADD_ADMIN, addAdminSaga);
}

function* watchDeleteAdmin() {
    yield takeEvery(actionTypes.DELETE_ADMIN, deleteAdminSaga);
}

function* watchUpdateAdmin() {
    yield takeEvery(actionTypes.UPDATE_ADMIN, updateAdminSaga);
}

function* AdminsSaga() {
    yield all([
        fork(watchGetAdmins),
        fork(watchAddAdmin),
        fork(watchDeleteAdmin),
        fork(watchUpdateAdmin),
    ]);
}

export default AdminsSaga;