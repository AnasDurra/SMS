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
<<<<<<< HEAD
import teacherPanelReducer from "./teacherPanel/reducer";
import scheduleReducer from "./schedule/reducer";
=======
import teacherSubjectsReducer from "./teacherPanel/reducer/teacherSubjects";
import teacherClassroomsReducer from "./teacherPanel/reducer/teacherClassrooms";
>>>>>>> 0e89cfc4c589063b832136ed4594f61c00952f94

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
<<<<<<< HEAD
    teacherPanelReducer: teacherPanelReducer,
    scheduleReducer: scheduleReducer,
=======
    teacherSubjectsReducer: teacherSubjectsReducer,
    teacherClassroomsReducer: teacherClassroomsReducer,
>>>>>>> 0e89cfc4c589063b832136ed4594f61c00952f94
});