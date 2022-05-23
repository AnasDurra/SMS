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

export const editCategory = (payload) => ({
    type: actionTypes.EDIT_CATEGORY,
    payload: payload
})

export const editCategorySuccess = (payload) => ({
    type: actionTypes.EDIT_CATEGORY_SUCCESS,
    payload: payload
})

export const editCategoryFailed = (payload) => ({
    type: actionTypes.EDIT_CATEGORY_FAILED,
    payload: payload
})

export const deleteCategory = (payload) => ({
    type: actionTypes.DELETE_CATEGORY,
    payload: payload
})

export const deleteCategorySuccess = (payload) => ({
    type: actionTypes.DELETE_CATEGORY_SUCCESS,
    payload: payload
})

export const deleteCategoryFailed = (payload) => ({
    type: actionTypes.DELETE_CATEGORY_FAILED,
    payload: payload
})