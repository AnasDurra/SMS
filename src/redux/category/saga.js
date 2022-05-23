import {all, fork, takeEvery, call, put, takeLatest} from "redux-saga/effects";
import * as actionTypes from './constants';
import * as actions from './actions';
import { handleError, handleResponse } from "../helpers";
import AxiosInstance from "../axiosInstance";

const getCategories = () => {
    return AxiosInstance().get('categories/getAll');
}

const addCategory = (payload) => {
    return AxiosInstance().post('categories/add', payload);
}

const editCategory = (payload) => {
    return AxiosInstance().post('categories/update', payload);
}

const deleteCategory = (payload) => {
    console.log(payload);
    return AxiosInstance().post('categories/delete', payload);
}

function* getCategoriesSaga () {
    try {
        const response = yield call(getCategories);
        yield put(actions.getCategoriesSuccess({
            categories: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.getCategoriesFailed({
            error: error
        }));
    }
}

function* addCategorySaga ({payload}) {
    try {
        const response = yield call(addCategory, payload);
        console.log(response);
        yield call(handleResponse, 'Added');
        yield put(actions.addCategorySuccess({
            category: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.addCategoryFailed({
            error: error
        }));
    }
}

function* editCategorySaga ({payload}) {
    try {
        const response = yield call(editCategory, payload);
        console.log(response);
        yield call(handleResponse, 'Updated');
        yield put(actions.editCategorySuccess({
            category: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.editCategoryFailed({
            error: error
        }));
    }
}

function* deleteCategorySaga ({payload}) {
    try {
        const response = yield call(deleteCategory, payload);
        console.log(response);
        yield call(handleResponse, 'Deleted');
        yield put(actions.deleteCategorySuccess({
            category: response.data.data,
        }));
    }
    catch(error) {
        yield call(handleError, error);
        yield put(actions.deleteCategoryFailed({
            error: error
        }));
    }
}

function* watchGetCategories () {
    yield takeEvery(actionTypes.GET_CATEGORIES, getCategoriesSaga);
}

function* watchAddCategory () {
    yield takeEvery(actionTypes.ADD_CATEGORY, addCategorySaga);
}

function* watchEditCategory () {
    yield takeEvery(actionTypes.EDIT_CATEGORY, editCategorySaga);
}

function* watchDeleteCategory () {
    yield takeEvery(actionTypes.DELETE_CATEGORY, deleteCategorySaga);
}

function* CategoriesSaga() {
    yield all([
        fork(watchAddCategory),
        fork(watchGetCategories),
        fork(watchEditCategory),
        fork(watchDeleteCategory),
    ]);
}

export default CategoriesSaga;