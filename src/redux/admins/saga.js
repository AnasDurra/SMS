import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getAdmins = () => {
    return AxiosInstance().get('admins/all');
}

const getTags = () => {
    return AxiosInstance().get('admin/responsibilities/all');
}

const addAdmin = (payload) => {
    return AxiosInstance().post('admins/add', payload);
}

const deleteAdmin = (payload) => {
    return AxiosInstance().post('admins/delete', payload);
}

const updateAdmin = (payload) => {
    return AxiosInstance().post('admins/update', payload);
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

function* getTagsSaga() {
    try {
        const response = yield call(getTags);
        yield put(actions.getTagsSuccess({
            tags: response.data.data,
        }));
    }
    catch (error) {
        yield put(actions.getTagsFailed({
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

function* watchGetTags() {
    yield takeEvery(actionTypes.GET_TAGS, getTagsSaga);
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
        fork(watchGetTags),
    ]);
}

export default AdminsSaga;