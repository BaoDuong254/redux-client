import { all } from 'redux-saga/effects';
import CounterSaga from "./counter.saga";
import UserSaga from './user.saga';
import blogSaga from './blog.saga';

function* RootSaga() {
    console.log("Root Saga is running");
    yield all([
        CounterSaga(),
        UserSaga(),
        blogSaga(),
    ]);
}

export default RootSaga;
