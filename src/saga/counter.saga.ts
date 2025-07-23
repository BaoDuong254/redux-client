import { delay, put, takeEvery } from "redux-saga/effects";

function* handleIncrease(action) {
	console.log("Saga is handling an action", action);
	// yield delay(2000); // Simulate a delay for the saga
	yield put({
		type: "counter/increaseSagaFinish",
		payload: {
			value: 2,
		},
	});
}
function* handleDecrease(action) {
    console.log("Saga is handling a decrease action", action);
    // yield delay(2000); // Simulate a delay for the saga
    yield put({
        type: "counter/decreaseSagaFinish",
        payload: {
            value: 2,
        },
    });
}

function* CounterSaga() {
    yield takeEvery("counter/increaseSagaStart", handleIncrease);
    yield takeEvery("counter/decreaseSagaStart", handleDecrease);
}

export default CounterSaga;
