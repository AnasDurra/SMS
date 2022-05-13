import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import axios from "axios";
import { handleError, handleResponse } from "../helpers";
// import * as token from './../token';

// let config = {
//     headers: {
//         Authorization: token.token
//     }
// }

const logIn = (payload) => {
    return axios.post('http://127.0.0.1:8000/api/login', payload);
}

function* logInUserSaga({payload}) {
    try {
        const response = yield call(logIn, payload);
        yield call(handleResponse, 'Logged In');
        const event = new CustomEvent('logged', {'detail': response.data});
        document.dispatchEvent(event);
        yield put(actions.logInUserSuccess({
            user: response.data,
        }));
    }
    catch(error) {
        yield call(handleResponse, error);
        yield put(actions.logInUserFailed({
            error: error
        }));
    }
}


function* watchLogInUser () {
    yield takeEvery(actionTypes.USER_LOG_IN, logInUserSaga);
}

function* UserSaga() {
    yield all([
        fork(watchLogInUser),
    ]);
}

export default UserSaga;