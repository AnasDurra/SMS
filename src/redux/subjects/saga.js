import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import axios from 'axios';
import { handleError, handleResponse } from "../helpers";
import * as token from './../token';

let config = {
    headers: {
        Authorization: token.token
    }
}

const getSubjects = () => {
    return axios.get('http://127.0.0.1:8000/api/subjects/all', config);
}

const addSubject = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/subjects/add', payload, config);
}

const deleteSubject = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/subjects/delete', payload, config);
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
        console.log(response.data.data);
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

function* watchGetSubjects() {
    yield takeEvery(actionTypes.GET_SUBJECTS, getSubjectsSaga);
}

function* watchAddSubject() {
    yield takeEvery(actionTypes.ADD_SUBJECT, addSubjectSaga);
}

function* watchDeleteSubject() {
    yield takeEvery(actionTypes.DELETE_SUBJECT, deleteSubjectSaga);
}

function* SubjectsSaga() {
    yield all([
        fork(watchGetSubjects),
        fork(watchAddSubject),
        fork(watchDeleteSubject),
    ]);
}

export default SubjectsSaga;