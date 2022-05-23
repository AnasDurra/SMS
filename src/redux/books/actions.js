import * as actionTypes from './constants';


export const getBooks = () => ({
    type: actionTypes.GET_BOOKS,
})

export const getBooksSuccess = (payload) => ({
    type: actionTypes.GET_BOOKS_SUCCESS,
    payload: payload
})

export const getBooksFailed = (payload) => ({
    type: actionTypes.GET_BOOKS_FAILED,
    payload: payload
})

export const downloadBook = (payload) => ({
    type: actionTypes.DOWNLOAD_BOOK,
    payload: payload
})

export const downloadBookSuccess = (payload) => ({
    type: actionTypes.DOWNLOAD_BOOK_SUCCESS,
    payload: payload
})

export const downloadBookFailed = (payload) => ({
    type: actionTypes.DOWNLOAD_BOOK_FAILED,
    payload: payload
})

export const addBook = (payload) => ({
    type: actionTypes.ADD_BOOK,
    payload: payload
})

export const addBookSuccess = (payload) => ({
    type: actionTypes.ADD_BOOK_SUCCESS,
    payload: payload
})

export const addBookFailed = (payload) => ({
    type: actionTypes.ADD_BOOK_FAILED,
    payload: payload
})

export const deleteBook = (payload) => ({
    type: actionTypes.DELETE_BOOK,
    payload: payload
})

export const deleteBookSuccess = (payload) => ({
    type: actionTypes.DELETE_BOOK_SUCCESS,
    payload: payload
})

export const deleteBookFailed = (payload) => ({
    type: actionTypes.DELETE_BOOK_FAILED,
    payload: payload
})

export const editBook = (payload) => ({
    type: actionTypes.EDIT_BOOK,
    payload: payload
})

export const editBookSuccess = (payload) => ({
    type: actionTypes.EDIT_BOOK_SUCCESS,
    payload: payload
})

export const editBookFailed = (payload) => ({
    type: actionTypes.EDIT_BOOK_FAILED,
    payload: payload
})