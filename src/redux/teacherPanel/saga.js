import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getTeacerSubjects = (payload) => {
    console.log("hello")
    return AxiosInstance().post('teachers/teacher_subject', payload);
}

function* getTeacherSubjectsSaga() {
    try {
        const response = yield call(getTeacerSubjects);
        console.log(response);
        yield put(actions.getTeacherSubjectsSuccess({
            TeacherSubjects: response.data.data
        }));
    }
    catch(error) {
        yield put(actions.getTeacherSubjectsFailed({
            error: error
        }));
    }
}

function* watchGetTeacherSubjects() {
    yield takeEvery(actionTypes.GET_TEACHER_SUBJECTS, getTeacherSubjectsSaga);
}

function* TeacherSubjectsSaga() {
    yield all([
        fork(watchGetTeacherSubjects),
    ]);
}

export default TeacherSubjectsSaga;