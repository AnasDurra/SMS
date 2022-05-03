import {all, fork, takeEvery, call, put, takeLatest} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import axios from "axios";
import { handleError, handleResponse } from "../helpers";
import * as token from './../token';

let config = {
    headers: {
        Authorization: token.token
    }
}


const getParents = () => {
    return axios.get('http://127.0.0.1:8000/api/parents/all', config);
}

const updateParent = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/parents/update', payload, config);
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

function* watchGetParents () {
    yield takeEvery(actionTypes.GET_PARENTS, getParentsSaga);
}

function* watchUpdateParent () {
    yield takeLatest(actionTypes.UPDATE_PARENT, updateParentSaga);
}

function* ParentsSaga() {
    yield all([
        fork(watchGetParents),
        fork(watchUpdateParent),
    ]);
}

export default ParentsSaga;