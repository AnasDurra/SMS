import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";
import authUtil from "../authUtil";

const getTeacherTutorials = (payload) => {
    return AxiosInstance().post('tutorials/teacher', payload);
}

const getSubjectTutorials = (payload) => {
    return AxiosInstance().post('tutorials/class/subject', payload);
}

const viewTutorial = (payload) => {
    return AxiosInstance().post('tutorials/view', payload);
}

const deleteTutorial = (payload) => {
    return AxiosInstance().post('tutorials/delete', payload);
}

const editTutorial = (payload) => {
    return AxiosInstance().post('tutorials/update', payload);
}

const getClassTutorials = (payload) => {
    return AxiosInstance().post('tutorials/class', payload);
}

const addTutorial = (payload) => {
    // return AxiosInstance().post('tutorials/add', payload);
    const token = authUtil();
    return fetch('http://127.0.0.1:8000/api/tutorials/add', {
        headers: {
            // "Content-Type": "multipart/form-data",
            'Authorization': token
            // 'accept': '*/*'
        },
        method: 'POST',
        body: payload
    })
}

function* getTeacherTutorialsSaga({ payload }) {
    try {
        const response = yield call(getTeacherTutorials, payload);
        yield put(actions.getTeacherTutorialsSuccess({
            tutorials: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getTeacherTutorialsFailed({
            error: error
        }));
    }
}

function* getSubjectTutorialsSaga({ payload }) {
    try {
        const response = yield call(getSubjectTutorials, payload);
        yield put(actions.getSubjectTutorialsSuccess({
            tutorials: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getSubjectTutorialsFailed({
            error: error
        }));
    }
}

function* addTutorialSaga({ payload }) {
    // try {
        const response = yield call(addTutorial, payload);
        yield call(handleResponse, 'Added');
        window.location.reload(true);
        // yield put(actions.addTutorialSuccess({
        //     // tutorial: response.data.data,
        // }));
    // }
    // catch (error) {
    //     yield call(handleError, error);
    //     yield put(actions.addTutorialFailed({
    //         error: error
    //     }));
    // }
}

function* viewTutorialSaga({ payload }) {
    try {
        const response = yield call(viewTutorial, payload);
        yield put(actions.viewTutorialSuccess({
            tutorial: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.viewTutorialFailed({
            error: error
        }));
    }
}

function* deleteTutorialSaga({ payload }) {
    // try {
        const response = yield call(deleteTutorial, payload);
        console.log(response);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteTutorialSuccess({
            tutorial: response.data.data,
        }));
    // }
    // catch (error) {
    //     yield call(handleError, error);
    //     yield put(actions.deleteTutorialFailed({
    //         error: error
    //     }));
    // }
}

function* editTutorialSaga({ payload }) {
    try {
        const response = yield call(editTutorial, payload);
        yield put(actions.editTutorialSuccess({
            tutorials: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.editTutorialFailed({
            error: error
        }));
    }
}

function* getClassTutorialsSaga({ payload }) {
    try {
        const response = yield call(getClassTutorials, payload);
        yield put(actions.getClassTutorialsSuccess({
            classTutorials: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getClassTutorialsFailed({
            error: error
        }));
    }
}

function* watchGetTeacherTutorials() {
    yield takeEvery(actionTypes.GET_TEACHER_TUTORIALS, getTeacherTutorialsSaga);
}

function* watchGetSubjectTutorials() {
    yield takeEvery(actionTypes.GET_SUBJECT_TUTORIALS, getSubjectTutorialsSaga);
}

function* watchAddTutorial() {
    yield takeEvery(actionTypes.ADD_TUTORIAL, addTutorialSaga);
}

function* watchViewTutorial() {
    yield takeEvery(actionTypes.VIEW_TUTORIAL, viewTutorialSaga);
}

function* watchDeleteTutorial() {
    yield takeEvery(actionTypes.DELETE_TUTORIAL, deleteTutorialSaga);
}

function* watchEditTutorial() {
    yield takeEvery(actionTypes.EDIT_TUTORIAL, editTutorialSaga);
}

function* watchGetClassTutorials() {
    yield takeEvery(actionTypes.GET_CLASS_TUTORIALS, getClassTutorialsSaga);
}

function* TutorialssSaga() {
    yield all([
        fork(watchGetTeacherTutorials),
        fork(watchGetSubjectTutorials),
        fork(watchAddTutorial),
        fork(watchViewTutorial),
        fork(watchDeleteTutorial),
        fork(watchEditTutorial),
        fork(watchGetClassTutorials),
    ]);
}

export default TutorialssSaga;
