import { combineReducers } from "redux";
import subjectsReducer from "./subjects/reducers";
import classesReducer from "./classes/reducers";
import studentsReducer from "./Students/reducer";

export default combineReducers({
    subjectsReducer: subjectsReducer,
    classesReducer: classesReducer,
    studentsReducer: studentsReducer,
});