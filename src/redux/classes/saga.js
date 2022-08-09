import {all, fork, takeEvery, takeLatest, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getClasses = () => {
    return AxiosInstance().get('classes/all');
}

const deleteClass = (payload) => {
    return AxiosInstance().post('classes/delete', payload);
}

const addClass = (payload) => {
    return AxiosInstance().post('classes/add', payload);
}

const updateClassName = (payload) => {
    return AxiosInstance().post('classes/update', payload);
}

const addSubjectsToClass = (payload)  => {
    return AxiosInstance().post('classes/subjects/add', payload);
}

const deleteClassSubject = (payload) => {
    return AxiosInstance().post('classes/subjects/delete', payload);
}

function* getClassesSaga () {
    try {
        const response = yield call(getClasses);
        yield put(actions.getClassesSuccess({
            classes: response.data.data
        }));
    }
    catch(error) {
        yield put(actions.getClassesFailed({
            error: error
        }));
    }
}

function* deleteClassSaga ({payload}) {
    try {
        const response = yield call(deleteClass, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteClassSuccess({
            id: payload.id,
            message: response.message
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.deleteClassFailed({
            error: error
        }))
    }
}

function* addClassSaga ({payload}) {
    try {
        const response = yield call(addClass, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.addClassSuccess({
            class: response.data.data,
            message: response.message
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.addClassFailed({
            error: error
        }))
    }
}

function* updateClassNameSaga ({payload}) {
    try {
        const response = yield call(updateClassName, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.updateClassNameSuccess({
            class: response.data.data,
            message: response.data.message
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.updateClassNameFailed({
            error: error
        }))
    }
}

function* addSubjectsToClassSaga ({payload}) {
    try {
        const response = yield call(addSubjectsToClass, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.addSubjectsToClassSuccess({
            class: response.data.data,
            message: response.data.message
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.addSubjectsToClassFailed({
            error: error
        }))
    }
}

function* deleteClassSubjectSaga ({payload}) {
    try {
        const response = yield call(deleteClassSubject, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteClassSubjectSuccess({
            class: response.data.data,
            message: response.data.message
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.deleteClassSubjectFailed({
            error: error
        }))
    }
}

function* watchGetClasses() {
    yield takeEvery(actionTypes.GET_CLASSES, getClassesSaga);
}

function* watchDeleteClass() {
    yield takeEvery(actionTypes.DELETE_CLASS, deleteClassSaga);
}

function* watchAddClass() {
    yield takeEvery(actionTypes.ADD_CLASS, addClassSaga);
}

function* watchUpdateClassName() {
    yield takeLatest(actionTypes.UPDATE_CLASS_NAME, updateClassNameSaga);
}

function* watchAddSubjectsToClass() {
    yield takeEvery(actionTypes.ADD_SUBJECTS_TO_CLASS, addSubjectsToClassSaga);
}

function* watchDeleteClassSubject() {
    yield takeEvery(actionTypes.DELETE_CLASS_SUBJECT, deleteClassSubjectSaga);
}

function* ClassesSaga() {
    yield all([
        fork(watchGetClasses),
        fork(watchDeleteClass),
        fork(watchAddClass),
        fork(watchUpdateClassName),
        fork(watchAddSubjectsToClass),
        fork(watchDeleteClassSubject),
    ]);
}

export default ClassesSaga;