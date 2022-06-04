import {all, fork, takeEvery, call, put, takeLatest} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getParents = () => {
    return AxiosInstance().get('parents/all');
}

const updateParent = (payload) => {
    return AxiosInstance().post('parents/update', payload);
}

const getMarks = (payload) => {
    console.log(payload);
    return AxiosInstance().post('marks/student', payload);
}

function* getParentsSaga () {
    try {
        const response = yield call(getParents);
        yield put(actions.getParentsSuccess({
            parents: response.data,
        }));
    }
    catch(error) {
        yield put(actions.getParentsFailed({
            error: error
        }));
    }
}

function* updateParentSaga ({payload}) {
    try {
        const response = yield call(updateParent, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.updateParentSuccess({
            parent: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.updateParentFailed({
            error: error
        }));
    }
}

function* getMarksSaga ({payload}) {
    try {
        console.log(payload);
        const response = yield call(getMarks, payload);
        yield put(actions.getMarksSuccess({
            marks: response.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.getMarksFailed({
            error: error
        }));
    }
}

function* watchGetParents () {
    yield takeEvery(actionTypes.GET_PARENTS, getParentsSaga);
}

function* watchUpdateParent () {
    yield takeLatest(actionTypes.UPDATE_PARENT, updateParentSaga);
}

function* watchGetMarks () {
    yield takeEvery(actionTypes.GET_MARKS, getMarksSaga);
}


function* ParentsSaga() {
    yield all([
        fork(watchGetParents),
        fork(watchUpdateParent),
        fork(watchGetMarks),
    ]);
}

export default ParentsSaga;