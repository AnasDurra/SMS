import { combineReducers } from "redux";
import subjectsReducer from "./subjects/reducers";
import classesReducer from "./classes/reducers";

export default combineReducers({
    subjectsReducer: subjectsReducer,
    classesReducer: classesReducer,
});