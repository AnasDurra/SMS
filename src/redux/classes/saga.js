import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import axios from "axios";

const getClasses = () => {
    return axios.get('http://127.0.0.1:8000/api/classes/all');
}

function* getClassesSaga () {
    try {
        const response = yield call(getClasses);
        yield put(actions.getClassesSuccess({
            classes: response.data
        }));
    }
    catch(error) {
        yield put(actions.getClassesFailed({
            error: error
        }));
    }
}

function* watchGetClasses() {
    yield takeEvery(actionTypes.GET_CLASSES, getClassesSaga);
}

function* ClassesSaga() {
    yield all([
        fork(watchGetClasses),
    ]);
}

export default ClassesSaga;