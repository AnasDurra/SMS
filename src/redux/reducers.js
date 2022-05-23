import { combineReducers } from "redux";
import subjectsReducer from "./subjects/reducers";
import classesReducer from "./classes/reducers";
import studentsReducer from "./Students/reducer";
import parentsReducer from "./parents/reducer";
import teachersReducer from "./teachers/reducer";
import classroomsReducer from "./classrooms/reducer";
import adminsReducer from "./admins/reducer";
import userReducer from "./user/reducer";
import eventsReducer from "./events/reducer";
import scheduleReducer from "./schedule/reducer";
import teacherSubjectsReducer from "./teacherSubjects/reducer";
import teacherClassroomsReducer from "./teacherClassrooms/reducer";
import absentsReducer from "./absents/reducer";
<<<<<<< HEAD
import assignmentsReducer from "./assignments/reducer";
=======
import categoriesReducer from "./category/reducer";
<<<<<<< Updated upstream
>>>>>>> 6bbcbe4c1a32740992eb69394bda868d999fc431
=======
import booksReducer from "./books/reducer";
>>>>>>> Stashed changes

export default combineReducers({
    subjectsReducer: subjectsReducer,
    classesReducer: classesReducer,
    studentsReducer: studentsReducer,
    parentsReducer: parentsReducer,
    teachersReducer: teachersReducer,
    classroomsReducer: classroomsReducer,
    adminsReducer: adminsReducer,
    userReducer: userReducer,
    eventsReducer: eventsReducer,
    scheduleReducer: scheduleReducer,
    teacherSubjectsReducer: teacherSubjectsReducer,
    teacherClassroomsReducer: teacherClassroomsReducer,
    absentsReducer: absentsReducer,
<<<<<<< HEAD
    assignmentsReducer: assignmentsReducer,
=======
    categoriesReducer: categoriesReducer,
<<<<<<< Updated upstream
>>>>>>> 6bbcbe4c1a32740992eb69394bda868d999fc431
=======
    booksReducer: booksReducer,
>>>>>>> Stashed changes
});