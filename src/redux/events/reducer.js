import * as actionTypes from './constants';

const initialState = {
    events: [],
    loading: false,
    error: null
}

const eventsReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.GET_EVENTS:
            return { ...state, loading: true };
        case actionTypes.GET_EVENTS_SUCCESS:
            let e = action.payload.events;
            console.log(e);
            if (!Array.isArray(action.payload.events))
                e = [];
            return { ...state, loading: false, events: e };
        case actionTypes.GET_EVENTS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.ADD_EVENT:
            return { ...state, loading: true };
        case actionTypes.ADD_EVENT_SUCCESS:
            const newEvent = action.payload.event;
            let updated = state.events.map(
                e => e.id === newEvent.id ? newEvent
                    : e
            );
            let found = state.events.find(
                e => e.id === newEvent.id
            );
            if (!found) {
                updated = updated.concat(newEvent);
            }
            return {
                ...state,
                loading: false,
                events: updated
            };
        case actionTypes.ADD_EVENT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.DELETE_EVENT:
            return { ...state, loading: true };
        case actionTypes.DELETE_EVENT_SUCCESS:
            const updatedEvent = action.payload.event;
            let updatedEvents = state.events.map(
                e => e.id === updatedEvent.id ? updatedEvent
                    : e
            );
            return {
                ...state,
                loading: false,
                events: updatedEvents
            };
        case actionTypes.DELETE_EVENT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default eventsReducer;