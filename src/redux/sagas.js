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
import AssignmentsSaga from './assignments/saga';
import CategoriesSaga from './category/saga';
import BooksSaga from './books/saga';
import BusesSaga from './buses/saga';
import TeacherScheduleSaga from './teacherSchedule/saga';
import TeacherMarksSaga from './teacherMarks/saga';
import ComplainSaga from './complains/saga';
import ArchiveSaga from './archive/saga';
import ImportSaga from './import/saga';
import ObligationsSaga from './obligations/saga';
<<<<<<< HEAD
import DashboardSaga from './dashboard/saga';
=======
import TutorialssSaga from './tutorials/saga';
>>>>>>> d87f3e7cb44481d7f4c671b864514211e2aed814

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
        AssignmentsSaga(),
        CategoriesSaga(),
        BooksSaga(),
        BusesSaga(),
        TeacherScheduleSaga(),
        TeacherMarksSaga(),
        ComplainSaga(),
        ArchiveSaga(),
        ImportSaga(),
        ObligationsSaga(),
<<<<<<< HEAD
        DashboardSaga(),
=======
        TutorialssSaga(),
>>>>>>> d87f3e7cb44481d7f4c671b864514211e2aed814
]);
}