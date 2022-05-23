import * as actionTypes from './constants';


export const getCategories = () => ({
    type: actionTypes.GET_CATEGORIES,
})

export const getCategoriesSuccess = (payload) => ({
    type: actionTypes.GET_CATEGORIES_SUCCESS,
    payload: payload
})

export const getCategoriesFailed = (payload) => ({
    type: actionTypes.GET_CATEGORIES_FAILED,
    payload: payload
})

export const addCategory = (payload) => ({
    type: actionTypes.ADD_CATEGORY,
    payload: payload
})

export const addCategorySuccess = (payload) => ({
    type: actionTypes.ADD_CATEGORY_SUCCESS,
    payload: payload
})

export const addCategoryFailed = (payload) => ({
    type: actionTypes.ADD_CATEGORY_FAILED,
    payload: payload
})