import {all, fork, takeEvery, call, put} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const logIn = (payload) => {
    // return axios.post('http://127.0.0.1:8000/api/login', payload);
    return AxiosInstance().post('login', payload);
}

const logOut = (payload) => {
    // return axios.post('http://127.0.0.1:8000/api/logout', payload, config);
    return AxiosInstance().post('logout', payload);
}

const updateUser = (payload) => {
    return AxiosInstance().post('update', payload);
}

function* logInUserSaga({payload}) {
    try {
        const response = yield call(logIn, payload);
        const eventS = new Event('validUser');
        document.dispatchEvent(eventS);
        yield call(handleResponse, 'Logged In');
        const event = new CustomEvent('logged', {'detail': response.data});
        document.dispatchEvent(event);
        yield put(actions.logInUserSuccess({
            user: response.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.logInUserFailed({
            error: error
        }));
    }
}

function* logOutUserSaga({payload}) {
    try {
        const response = yield call(logOut, payload);
        yield call(handleResponse, 'Logged Out');
        yield put(actions.logOutUserSuccess({
            user: response.data,
        }));
    }
    catch(error) {
        yield call(handleResponse, error);
        yield put(actions.logOutUserFailed({
            error: error
        }));
    }
}

function* updateUserSaga({payload}) {
    try {
        const response = yield call(updateUser, payload);
        yield call(handleResponse, 'Updated');
        yield put(actions.updateUserSuccess({
            user: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleResponse, error);
        yield put(actions.updateUserFailed({
            error: error
        }));
    }
}


function* watchLogInUser () {
    yield takeEvery(actionTypes.USER_LOG_IN, logInUserSaga);
}

function* watchLogOutUser () {
    yield takeEvery(actionTypes.USER_LOG_OUT, logOutUserSaga);
}

function* watchUpdateUser () {
    yield takeEvery(actionTypes.USER_UPDATE, updateUserSaga);
}

function* UserSaga() {
    yield all([
        fork(watchLogInUser),
        fork(watchLogOutUser),
        fork(watchUpdateUser),
    ]);
}

export default UserSaga;