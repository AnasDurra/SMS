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
import assignmentsReducer from "./assignments/reducer";
import categoriesReducer from "./category/reducer";
import booksReducer from "./books/reducer";
import busesReducer from "./buses/reducer";
import teacherScheduleReducer from "./teacherSchedule/reducer"
import teacherMarksReducer from "./teacherMarks/reducer";
import complainsReducer from "./complains/reducer";
import archiveReducer from "./archive/reducer";
import importReducer from "./import/reducer";
import obligationsReducer from "./obligations/reducer";
<<<<<<< HEAD
import dashboardReducer from "./dashboard/reducer";
=======
import tutorialsReducer from "./tutorials/reducer";
>>>>>>> d87f3e7cb44481d7f4c671b864514211e2aed814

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
    assignmentsReducer: assignmentsReducer,
    categoriesReducer: categoriesReducer,
    booksReducer: booksReducer,
    busesReducer: busesReducer,
    teacherScheduleReducer: teacherScheduleReducer,
    teacherMarksReducer: teacherMarksReducer,
    complainsReducer: complainsReducer,
    archiveReducer: archiveReducer,
    importReducer: importReducer,
    obligationsReducer: obligationsReducer,
<<<<<<< HEAD
    dashboardReducer: dashboardReducer,
=======
    tutorialsReducer: tutorialsReducer,
>>>>>>> d87f3e7cb44481d7f4c671b864514211e2aed814
});