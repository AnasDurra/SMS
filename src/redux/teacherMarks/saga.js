import {all, fork, takeEvery, call, put, takeLatest} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getTypes = () => {
    return AxiosInstance().get('marks/getTypes');
}

const setMarks = (payload) => {
    return AxiosInstance().post('marks/setMarks', payload);
}

const editMarks = (payload) => {
    return AxiosInstance().post('marks/update', payload);
}

const getSubjectMarks = (payload) => {
    return AxiosInstance().post('marks/classroom', payload);
}

function* getTypesSaga () {
    try {
        const response = yield call(getTypes);
        yield put(actions.getTypesSuccess({
            types: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.getTypesFailed({
            error: error
        }));
    }
}

function* setMarksSaga ({payload}) {
    try {
        const response = yield call(setMarks, payload);
        yield call(handleResponse, 'Added');
        yield put(actions.setMarksSuccess({
            marks: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.setMarksFailed({
            error: error
        }));
    }
}

function* editMarksSaga ({payload}) {
    try {
        const response = yield call(editMarks, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.editMarksSuccess({
            marks: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.editMarksFailed({
            error: error
        }));
    }
}

function* getSubjectMarksSaga ({payload}) {
    try {
        const response = yield call(getSubjectMarks, payload);
        yield put(actions.getSubjectMarksSuccess({
            marks: response.data.data,
        }));
    }
    catch(error) {
        yield put(actions.getSubjectMarksFailed({
            error: error
        }));
    }
}

function* watchGetTypes () {
    yield takeEvery(actionTypes.GET_TYPES, getTypesSaga);
}

function* watchSetMarks () {
    yield takeEvery(actionTypes.SET_MARKS, setMarksSaga);
}

function* watchEditMarks () {
    yield takeEvery(actionTypes.EDIT_MARKS, editMarksSaga);
}

function* watchGetSubjectMarks () {
    yield takeEvery(actionTypes.GET_SUBJECT_MARKS, getSubjectMarksSaga);
}

function* TeacherMarksSaga() {
    yield all([
        fork(watchGetTypes),
        fork(watchSetMarks),
        fork(watchEditMarks),
        fork(watchGetSubjectMarks),
    ]);
}

export default TeacherMarksSaga;
