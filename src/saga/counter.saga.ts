import { takeEvery } from "redux-saga/effects";

function* handleSaga(action) {
	console.log("Saga is handling an action", action);
}

function* CounterSaga() {
	yield takeEvery("counter/decrement", handleSaga);
}

export default CounterSaga;
