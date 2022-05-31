import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";
import authUtil from "../authUtil";

const getBuses = () => {
    return AxiosInstance().get('bus/all');
}

const getAddresses = () => {
    return AxiosInstance().get('bus/getAddresses');
}

const addBus = (payload) => {
    return AxiosInstance().post('bus/add', payload);
}

const deleteBus = (payload) => {
    return AxiosInstance().post('bus/delete', payload);
}

const editBus = (payload) => {
    return AxiosInstance().post('bus/update', payload);
}

function* getBusesSaga() {
    try {
        const response = yield call(getBuses);
        yield put(actions.getBusesSuccess({
            buses: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getBusesFailed({
            error: error
        }));
    }
}

function* getAddressesSaga() {
    try {
        const response = yield call(getAddresses);
        yield put(actions.getAdressesSuccess({
            addresses: response.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getAdressesFailed({
            error: error
        }));
    }
}

function* addBusSaga ({payload}) {
    try {
        const response = yield call(addBus, payload);
        console.log(response);
        yield call(handleResponse, 'Added');
        yield put(actions.addBusSuccess({
            bus: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.addBusFailed({
            error: error
        }));
    }
}

function* deleteBusSaga ({payload}) {
    try {
        const response = yield call(deleteBus, payload);
        console.log(response);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteBusSuccess({
            bus: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.deleteBusFailed({
            error: error
        }));
    }
}

function* editBusSaga ({payload}) {
    try {
        const response = yield call(editBus, payload);
        console.log(response);
        yield call(handleResponse, 'Updated');
        yield put(actions.editBusSuccess({
            bus: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.editBusFailed({
            error: error
        }));
    }
}

function* watchGetBuses() {
    yield takeEvery(actionTypes.GET_BUSES, getBusesSaga);
}

function* watchGetAddresses() {
    yield takeEvery(actionTypes.GET_ADDRESSES, getAddressesSaga);
}

function* watchAddBus() {
    yield takeEvery(actionTypes.ADD_BUS, addBusSaga);
}

function* watchDeleteBus() {
    yield takeEvery(actionTypes.DELETE_BUS, deleteBusSaga);
}

function* watchEditBus() {
    yield takeEvery(actionTypes.EDIT_BUS, editBusSaga);
}

function* BusesSaga() {
    yield all([
        fork(watchGetBuses),
        fork(watchGetAddresses),
        fork(watchAddBus),
        fork(watchDeleteBus),
        fork(watchEditBus),
    ]);
}

export default BusesSaga;