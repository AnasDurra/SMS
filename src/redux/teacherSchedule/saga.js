import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getTeacherSchedule = (payload) => {
    return AxiosInstance().post('weeklySchedule/teacher', payload);
}

function* getTeacherScheduleSaga({payload}) {
    try {
        const response = yield call(getTeacherSchedule, payload);
        yield put(actions.getTeacherScheduleSuccess({
            teacherSchedule: response.data.data
        }));
    }
    catch(error) {
        yield put(actions.getTeacherScheduleFailed ({
            error: error
        }));
    }
}

function* watchGetTeacherSchedule() {
    yield takeEvery(actionTypes.GET_TEACHER_SCHEDULE, getTeacherScheduleSaga);
}

function* TeacherScheduleSaga() {
    yield all([
        fork(watchGetTeacherSchedule),
    ]);
}

export default TeacherScheduleSaga;