import { all, fork, takeEvery, call, put, takeLatest } from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";
import authUtil from "../authUtil";

const getBooks = () => {
    return AxiosInstance().get('book/getAll');
}

const downloadBook = (payload) => {
    return AxiosInstance().get('book/dow/' + payload.fileName);
}

const addBook = (payload) => {
    // return AxiosInstance().post('book/add', payload);
    const token = authUtil();
    return fetch('http://127.0.0.1:8000/api/book/add', {
        headers: {
            // "Content-Type": "multipart/form-data",
            'Authorization': token
            // 'accept': '*/*'
        },
        method: 'POST',
        body: payload
    })
}

const deleteBook = (payload) => {
    return AxiosInstance().post('book/delete', payload);
}

const editBook = (payload) => {
    return AxiosInstance().post('book/update', payload);
}

function* getBooksSaga() {
    try {
        const response = yield call(getBooks);
        yield put(actions.getBooksSuccess({
            books: response.data.data,
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.getBooksFailed({
            error: error
        }));
    }
}

function* downloadBookSaga({ payload }) {
    try {
        const response = yield call(downloadBook, payload);
        yield put(actions.downloadBookSuccess());
    }
    catch (error) {
        // yield call(handleError, error);
        yield put(actions.downloadBookFailed({
            error: error
        }));
    }
}

function* addBookSaga({ payload }) {
    try {
        const response = yield call(addBook, payload);
        console.log(response);
        yield call(handleResponse, 'Added');
        yield put(actions.addBookSuccess({
            book: response.data.data
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.addBookFailed({
            error: error
        }));
    }
}

function* deleteBookSaga({ payload }) {
    try {
        const response = yield call(deleteBook, payload);
        console.log(response);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteBookSuccess({
            book: response.data.data
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.deleteBookFailed({
            error: error
        }));
    }
}

function* editBookSaga({ payload }) {
    try {
        const response = yield call(editBook, payload);
        console.log(response);
        yield call(handleResponse, 'Updated');
        yield put(actions.editBookSuccess({
            book: response.data.book
        }));
    }
    catch (error) {
        yield call(handleError, error);
        yield put(actions.editBookFailed({
            error: error
        }));
    }
}

function* watchGetBooks() {
    yield takeEvery(actionTypes.GET_BOOKS, getBooksSaga);
}

function* watchDownloadBook() {
    yield takeEvery(actionTypes.DOWNLOAD_BOOK, downloadBookSaga);
}

function* watchAddBook() {
    yield takeEvery(actionTypes.ADD_BOOK, addBookSaga);
}

function* watchDeleteBook() {
    yield takeEvery(actionTypes.DELETE_BOOK, deleteBookSaga);
}

function* watchEditBook() {
    yield takeEvery(actionTypes.EDIT_BOOK, editBookSaga);
}

function* BooksSaga() {
    yield all([
        fork(watchGetBooks),
        fork(watchDownloadBook),
        fork(watchAddBook),
        fork(watchDeleteBook),
        fork(watchEditBook),
    ]);
}

export default BooksSaga;
