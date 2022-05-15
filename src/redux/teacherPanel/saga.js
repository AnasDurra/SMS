import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getTeacerSubjects = (payload) => {
    return AxiosInstance().post('teachers/teacher_subject', payload);
}
const getTeacherClassrooms = (payload) => {
    return AxiosInstance().post('teacher/classrooms/get', payload);
}

function* getTeacherSubjectsSaga({payload}) {
    try {
        const response = yield call(getTeacerSubjects, payload);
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
function* getTeacherClassroomsSaga({payload}) {
    try {
        const response = yield call(getTeacherClassrooms, payload);
        yield put(actions.getTeacherClassroomsSuccess({
            TeacherClassrooms: response.data.teacher
        }));
    }
    catch(error) {
        yield put(actions.getTeacherClassroomsFailed({
            error: error
        }));
    }
}

function* watchGetTeacherSubjects() {
    yield takeEvery(actionTypes.GET_TEACHER_SUBJECTS, getTeacherSubjectsSaga);
}
function* watchGetTeacherClassrooms() {
    yield takeEvery(actionTypes.GET_TEACHER_SUBJECTS, getTeacherClassroomsSaga);
}

function* TeacherSubjectsSaga() {
    yield all([
        fork(watchGetTeacherSubjects),
        fork(watchGetTeacherClassrooms),
    ]);
}

export default TeacherSubjectsSaga;