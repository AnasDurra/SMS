import { all } from 'redux-saga/effects';
import AdminsSaga from './admins/saga';
import ClassesSaga from './classes/saga';
import ClassroomsSaga from './classrooms/saga';
import EventsSaga from './events/saga';
import ParentsSaga from './parents/saga';
import StudentsSaga from './Students/saga';
import SubjectsSaga from './subjects/saga';
import TeachersSaga from './teachers/saga';
import UserSaga from './user/saga';
import TeacherSubjectsSaga from './teacherSubjects/saga';
import TeacherClassroomsSaga from './teacherClassrooms/saga';
import ScheduleSaga from './schedule/saga';
import AbsentsSaga from './absents/saga';
<<<<<<< HEAD
import AssignmentsSaga from './assignments/saga';
=======
import CategoriesSaga from './category/saga';
<<<<<<< Updated upstream
>>>>>>> 6bbcbe4c1a32740992eb69394bda868d999fc431
=======
import BooksSaga from './books/saga';
>>>>>>> Stashed changes

export default function* rootSaga() {
    yield all([
        SubjectsSaga(),
        ClassesSaga(),
        StudentsSaga(),
        ParentsSaga(),
        TeachersSaga(),
        ClassroomsSaga(),
        AdminsSaga(),
        UserSaga(),
        EventsSaga(),
        TeacherSubjectsSaga(),
        TeacherClassroomsSaga(),
        ScheduleSaga(),
        AbsentsSaga(),
<<<<<<< HEAD
        AssignmentsSaga(),
=======
        CategoriesSaga(),
<<<<<<< Updated upstream
>>>>>>> 6bbcbe4c1a32740992eb69394bda868d999fc431
=======
        BooksSaga(),
>>>>>>> Stashed changes
    ]);
}