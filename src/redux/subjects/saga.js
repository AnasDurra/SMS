import {all, fork, takeEvery, call, put} from "redux-saga/effects";

import * as actionTypes from './constants';
import * as actions from './actions';
import axios from 'axios';

const getSubjects = () => {
    return axios.get('http://127.0.0.1:8000/api/subjects/all');
}

function* getSubjectsSaga() {
    try {
        const response = yield call(getSubjects);
        yield put(actions.getSubjectsSuccess({
            subjects: response.data
        }));
    } catch (error) {
        yield put(actions.getSubjectsFailed({error: error}));
    }
}

function* watchGetSubjects() {
    yield takeEvery(actionTypes.GET_SUBJECTS, getSubjectsSaga);
}

function* SubjectsSaga() {
    yield all([
        fork(watchGetSubjects)
    ]);
}

export default SubjectsSaga;