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
            return { ...state, loading: false, events: action.payload.events };
        case actionTypes.GET_EVENTS_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        case actionTypes.ADD_EVENT:
            return { ...state, loading: true };
        case actionTypes.ADD_EVENT_SUCCESS:
            const newEvent = action.payload.event;
            console.log(newEvent);
            return {
                ...state,
                loading: false,
                events: state.events.map(
                    e => {
                        if(e.date == newEvent.date){
                            e.data.concat(newEvent.content)
                        }
                        return e;
                    }
                )
            };
        case actionTypes.ADD_EVENT_FAILED:
            return { ...state, loading: false, error: action.payload.error };

        default:
            return state;

    }
}

export default eventsReducer;