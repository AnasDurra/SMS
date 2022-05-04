import { all, fork, takeEvery, call, put } from "redux-saga/effects";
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

const getStudents = () => {
    return axios.get('http://127.0.0.1:8000/api/students/all', config);
}

const addStudent = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/students/add', payload, config);
}

const deleteStudent = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/students/delete', payload, config);
}

const editStudent = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/students/update', payload, config);
}

function* getStudentsSaga () {
    try {
        const response = yield call(getStudents);
        yield put(actions.getStudentsSuccess({
            students: response.data,
        }));
    }
    catch(error) {
        yield put(actions.getStudentsFailed({
            error: error
        }));
    }
}

function* addStudentSaga ({payload}) {
    try {
        const response = yield call(addStudent, payload);
        const event = new Event('valid');
        document.dispatchEvent(event);
        yield call(handleResponse, 'Added');
        yield put(actions.addStudentSuccess({
            student: response.data
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.addStudentFailed({
            error: error
        }))
    }
}

function* deleteStudentSaga ({payload}) {
    try {
        const response = yield call(deleteStudent, payload);
        yield call(handleResponse, 'Deleted')
        yield put(actions.deleteStudentSuccess({
            student: response.data
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.deleteStudentFailed({
            error: error
        }))
    }
}

function* editStudentSaga ({payload}) {
    try {
        const response = yield call(editStudent, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.editStudentSuccess({
            student: response.data
        }))
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.editStudentFailed({
            error: error
        }))
    }
}


function* watchGetStudents () {
    yield takeEvery(actionTypes.GET_STUDENTS, getStudentsSaga);
}

function* watchAddStudentSaga () {
    yield takeEvery(actionTypes.ADD_STUDENT, addStudentSaga);
}

function* watchDeleteStudentSaga () {
    yield takeEvery(actionTypes.DELETE_STUDENT, deleteStudentSaga);
}

function* watchEditStudentSaga () {
    yield takeEvery(actionTypes.EDIT_STUDENT, editStudentSaga);
}

function* StudentsSaga() {
    yield all([
        fork(watchGetStudents),
        fork(watchAddStudentSaga),
        fork(watchDeleteStudentSaga),
        fork(watchEditStudentSaga),
    ]);
}

export default StudentsSaga;

