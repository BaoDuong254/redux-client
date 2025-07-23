import { all } from 'redux-saga/effects';
import CounterSaga from "./counter.saga";

function* RootSaga() {
    console.log("Root Saga is running");
    yield all([
        CounterSaga(),
    ]);
}

export default RootSaga;
