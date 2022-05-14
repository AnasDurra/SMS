import { all, fork, takeEvery, call, put } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";


const getStudents = () => {
    return AxiosInstance().get('students/all');
}

const addStudent = (payload) => {
    return AxiosInstance().post('students/add', payload);
}

const deleteStudent = (payload) => {
    return AxiosInstance().post('students/delete', payload);
}

const editStudent = (payload) => {
    return AxiosInstance().post('students/update', payload);
}

function* getStudentsSaga() {
    try {
        const response = yield call(getStudents);
        yield put(actions.getStudentsSuccess({
            students: response.data,
        }));
    }
    catch (error) {
        yield put(actions.getStudentsFailed({
            error: error
        }));
    }
}

function* addStudentSaga({ payload }) {
    try {
        const response = yield call(addStudent, payload);
        const event = new Event('valid');
        document.dispatchEvent(event);
        yield call(handleResponse, 'Added');
        yield put(actions.addStudentSuccess({
            student: response.data
        }))
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.addStudentFailed({
            error: error
        }))
    }
}

function* deleteStudentSaga({ payload }) {
    try {
        const response = yield call(deleteStudent, payload);
        yield call(handleResponse, 'Deleted')
        yield put(actions.deleteStudentSuccess({
            student: response.data
        }))
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.deleteStudentFailed({
            error: error
        }))
    }
}

function* editStudentSaga({ payload }) {
    try {
        const response = yield call(editStudent, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.editStudentSuccess({
            student: response.data
        }))
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.editStudentFailed({
            error: error
        }))
    }
}


function* watchGetStudents() {
    yield takeEvery(actionTypes.GET_STUDENTS, getStudentsSaga);
}

function* watchAddStudentSaga() {
    yield takeEvery(actionTypes.ADD_STUDENT, addStudentSaga);
}

function* watchDeleteStudentSaga() {
    yield takeEvery(actionTypes.DELETE_STUDENT, deleteStudentSaga);
}

function* watchEditStudentSaga() {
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

