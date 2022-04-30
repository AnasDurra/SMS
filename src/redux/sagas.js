import { all } from 'redux-saga/effects';
import ClassesSaga from './classes/saga';
import StudentsSaga from './Students/saga';
import SubjectsSaga from './subjects/saga';

export default function* rootSaga() {
    yield all([
        SubjectsSaga(),
        ClassesSaga(),
        StudentsSaga(),
    ]);
}