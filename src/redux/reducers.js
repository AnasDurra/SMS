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
<<<<<<< HEAD
import teacherSubjectsReducer from "./teacherSubjects/reducer";
import teacherClassroomsReducer from "./teacherClassrooms/reducer";
=======
import teacherSubjectsReducer from "./teacherPanel/reducer/teacherSubjects";
import teacherClassroomsReducer from "./teacherPanel/reducer/teacherClassrooms";
>>>>>>> 0bb2fc0754fc456e46e33751a795d571d11c35a2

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
});