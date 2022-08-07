import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

// let config = {
//     headers: {
//         Authorization: token.token
//     }
// }

const getTeachers = () => {
    // return axios.get('http://127.0.0.1:8000/api/teachers/all', config);
    return AxiosInstance().get('teachers/all');
}

const addTeacher = (payload) => {
    // return axios.post('http://127.0.0.1:8000/api/teachers/add', payload, config);
    return AxiosInstance().post('teachers/add', payload);
}

const deleteTeacher = (payload) => {
    // return axios.post('http://127.0.0.1:8000/api/teachers/delete', payload, config);
    return AxiosInstance().post('teachers/delete', payload);
}

const updateTeacher = (payload) => {
    // return axios.post('http://127.0.0.1:8000/api/teachers/update', payload, config);
    return AxiosInstance().post('teachers/update', payload);
}

function* getTeachersSaga() {
    try {
        const response = yield call(getTeachers);
        console.log(response);
        yield put(actions.getTeachersSuccess({
            teachers: response.data,
        }));
    }
    catch(error) {
        yield put(actions.getTeachersFailed({
            error: error
        }));
    }
}

function* addTeacherSaga({payload}) {
    try {
        const response = yield call(addTeacher, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.addTeacherSuccess({
            teacher: response.data.user,
        }));
    }
    catch(error) {
        yield call(handleResponse, error);
        yield put(actions.addTeacherFailed({
            error: error
        }));
    }
}

function* deleteTeacherSaga({payload}) {
    try {
        const response = yield call(deleteTeacher, payload);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteTeacherSuccess({
            teacher: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleResponse, error);
        yield put(actions.deleteTeacherFailed({
            error: error
        }));
    }
}

function* updateTeacherSaga({payload}) {
    try {
        const response = yield call(updateTeacher, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.updateTeacherSuccess({
            teacher: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleResponse, error);
        yield put(actions.updateTeacherFailed({
            error: error
        }));
    }
}

function* watchGetTeachers () {
    yield takeEvery(actionTypes.GET_TEACHERS, getTeachersSaga);
}

function* watchAddTeacher () {
    yield takeEvery(actionTypes.ADD_TEACHER, addTeacherSaga);
}

function* watchDeleteTeacher () {
    yield takeEvery(actionTypes.DELETE_TEACHER, deleteTeacherSaga);
}

function* watchUpdateTeacher () {
    yield takeEvery(actionTypes.UPDATE_TEACHER, updateTeacherSaga);
}

function* TeachersSaga() {
    yield all([
        fork(watchGetTeachers),
        fork(watchAddTeacher),
        fork(watchDeleteTeacher),
        fork(watchUpdateTeacher),
    ]);
}

export default TeachersSaga;