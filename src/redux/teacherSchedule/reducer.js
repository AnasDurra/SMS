import * as actionTypes from './constants';

const initialState = {
    teacherSchedule: [],
    loading: false,
    error: null
}

const teacherScheduleReducer = (state = initialState, action) => {
    switch(action.type) {
        case actionTypes.GET_TEACHER_SCHEDULE:
            return {...state, loading: true};
        case actionTypes.GET_TEACHER_SCHEDULE_SUCCESS:
            return {...state, loading: false, teacherSchedule: action.payload.teacherSchedule};
        case actionTypes.GET_TEACHER_SCHEDULE_FAILED:
            return {...state, loading: false, error: action.payload.error};
                
        default:
            return state;
        }
}

export default teacherScheduleReducer;