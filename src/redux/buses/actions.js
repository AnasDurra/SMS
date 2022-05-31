import * as actionTypes from './constants';

export const getBuses = () => ({
    type: actionTypes.GET_BUSES,
})

export const getBusesSuccess = (payload) => ({
    type: actionTypes.GET_BUSES_SUCCESS,
    payload: payload
})

export const getBusesFailed = (payload) => ({
    type: actionTypes.GET_BUSES_FAILED,
    payload: payload
})

export const getAdresses = () => ({
    type: actionTypes.GET_ADDRESSES,
})

export const getAdressesSuccess = (payload) => ({
    type: actionTypes.GET_ADDRESSES_SUCCESS,
    payload: payload
})

export const getAdressesFailed = (payload) => ({
    type: actionTypes.GET_ADDRESSES_FAILED,
    payload: payload
})

export const addBus = (payload) => ({
    type: actionTypes.ADD_BUS,
    payload: payload
})

export const addBusSuccess = (payload) => ({
    type: actionTypes.ADD_BUS_SUCCESS,
    payload: payload
})

export const addBusFailed = (payload) => ({
    type: actionTypes.ADD_BUS_FAILED,
    payload: payload
})

export const deleteBus = (payload) => ({
    type: actionTypes.DELETE_BUS,
    payload: payload
})

export const deleteBusSuccess = (payload) => ({
    type: actionTypes.DELETE_BUS_SUCCESS,
    payload: payload
})

export const deleteBusFailed = (payload) => ({
    type: actionTypes.DELETE_BUS_FAILED,
    payload: payload
})

export const editBus = (payload) => ({
    type: actionTypes.EDIT_BUS,
    payload: payload
})

export const editBusSuccess = (payload) => ({
    type: actionTypes.EDIT_BUS_SUCCESS,
    payload: payload
})

export const editBusFailed = (payload) => ({
    type: actionTypes.EDIT_BUS_FAILED,
    payload: payload
})