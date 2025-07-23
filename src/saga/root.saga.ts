import { all } from 'redux-saga/effects';
import CounterSaga from "./counter.saga";
import UserSaga from './user.saga';

function* RootSaga() {
    console.log("Root Saga is running");
    yield all([
        CounterSaga(),
        UserSaga(),
    ]);
}

export default RootSaga;
