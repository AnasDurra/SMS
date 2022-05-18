import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getTeacherClassrooms = (payload) => {
    return AxiosInstance().post('teacher/classrooms/get', payload);
}

function* getTeacherClassroomsSaga({payload}) {
    try {
        const response = yield call(getTeacherClassrooms, payload);
        yield put(actions.getTeacherClassroomsSuccess({
            teacherClassrooms: response.data.teacher.classrooms
        }));
    }
    catch(error) {
        yield put(actions.getTeacherClassroomsFailed({
            error: error
        }));
    }
}

function* watchGetTeacherClassrooms() {
    yield takeEvery(actionTypes.GET_TEACHER_CLASSROOMS, getTeacherClassroomsSaga);
}

function* TeacherClassroomsSaga() {
    yield all([
        fork(watchGetTeacherClassrooms),
    ]);
}

export default TeacherClassroomsSaga;