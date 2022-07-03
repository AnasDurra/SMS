import { all, fork, takeEvery, call, put } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getLastYearClasses = () => {
    return AxiosInstance().get('import/get_classes');
}

const getClassStudents = (payload) => {
    return AxiosInstance().post('import/get_students', payload);
}

const importStudents = (payload) => {
    console.log(payload);
    return AxiosInstance().post('import/addStudent', payload);
}

function* getLastYearClassesSaga() {
    try {
        const response = yield call(getLastYearClasses);
        yield put(actions.getLastYearClassesSuccess({
            lastYearClasses: response.data.data,
        }));
    }
    catch (error) {
        yield put(actions.getLastYearClassesFailed({
            error: error
        }));
    }
}

function* getClassStudentsSaga({payload}) {
    try {
        const response = yield call(getClassStudents, payload);
        yield put(actions.getClassStudentsSuccess({
            students: response.data.data,
        }));
    }
    catch (error) {
        yield put(actions.getClassStudentsFailed({
            error: error
        }));
    }
}

function* importStudentsSaga({payload}) {
    try {
        const response = yield call(importStudents, payload);
        yield call(handleResponse, 'Imported');
        yield put(actions.importStudentsSuccess({
            students: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.importStudentsFailed({
            error: error
        }));
    }
}


function* watchGetLastYearClasses() {
    yield takeEvery(actionTypes.GET_LAST_YEAR_CLASSES, getLastYearClassesSaga);
}

function* watchGetClassStudents() {
    yield takeEvery(actionTypes.GET_CLASS_STUDENTS, getClassStudentsSaga);
}

function* watchImportStudents() {
    yield takeEvery(actionTypes.IMPORT_STUDENTS, importStudentsSaga);
}

function* ImportSaga() {
    yield all([
        fork(watchGetLastYearClasses),
        fork(watchGetClassStudents),
        fork(watchImportStudents),
    ]);
}

export default ImportSaga;