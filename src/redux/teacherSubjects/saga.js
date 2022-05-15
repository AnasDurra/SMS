import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getTeacerSubjects = (payload) => {
    return AxiosInstance().post('teachers/teacher_subject', payload);
}

function* getTeacherSubjectsSaga({payload}) {
    try {
        const response = yield call(getTeacerSubjects, payload);
        yield put(actions.getTeacherSubjectsSuccess({
            teacherSubjects: response.data.data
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