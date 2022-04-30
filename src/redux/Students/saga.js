import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import axios from "axios";

const getStudents = () => {
    return axios.get('http://127.0.0.1:8000/api/students/all');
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

function* watchGetStudents () {
    yield takeEvery(actionTypes.GET_STUDENTS, getStudentsSaga);
}

function* StudentsSaga() {
    yield all([
        fork(watchGetStudents),
    ]);
}

export default StudentsSaga;

