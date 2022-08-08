import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getSubjects = () => {
    return AxiosInstance().get('subjects/all');
}

const addSubject = (payload) => {
    return AxiosInstance().post('subjects/add', payload);
}

const deleteSubject = (payload) => {
    return AxiosInstance().post('subjects/delete', payload);
}

const updateSubject = (payload) => {
    return AxiosInstance().post('subjects/update', payload);
}

function* getSubjectsSaga() {
    try {
        const response = yield call(getSubjects);
        yield put(actions.getSubjectsSuccess({
            subjects: response.data
        }));
    } catch (error) {
        yield put(actions.getSubjectsFailed({error: error}));
    }
}

function* addSubjectSaga({payload}) {
    try {
        const response = yield call(addSubject, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.addSubjectSuccess({
            subject: response.data.data
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.addSubjectFailed({
            error: error
        }))
    }
}

function* deleteSubjectSaga({payload}) {
    try {
        const response = yield call(deleteSubject, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteSubjectSuccess({
            subject: response.data.subject
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.deleteSubjectFailed({
            error: error
        }))
    }
}

function* updateSubjectSaga({payload}) {
    try {
        const response = yield call(updateSubject, payload);
        console.log(response);
        yield call(handleResponse, 'Updated');
        yield put(actions.updateSubjectSuccess({
            subject: response.data.data
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.updateSubjectFailed({
            error: error
        }))
    }
}

function* watchGetSubjects() {
    yield takeEvery(actionTypes.GET_SUBJECTS, getSubjectsSaga);
}

function* watchAddSubject() {
    yield takeEvery(actionTypes.ADD_SUBJECT, addSubjectSaga);
}

function* watchDeleteSubject() {
    yield takeEvery(actionTypes.DELETE_SUBJECT, deleteSubjectSaga);
}

function* watchUpdateSubject() {
    yield takeEvery(actionTypes.UPDATE_SUBJECT, updateSubjectSaga);
}

function* SubjectsSaga() {
    yield all([
        fork(watchGetSubjects),
        fork(watchAddSubject),
        fork(watchDeleteSubject),
        fork(watchUpdateSubject),
    ]);
}

export default SubjectsSaga;