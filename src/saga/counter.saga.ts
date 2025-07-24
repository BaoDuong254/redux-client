import { put, takeEvery } from "redux-saga/effects";
import {
	decreaseSagaFinish,
	increaseSagaFinish,
} from "../redux/counter/counter.slide";
import type { PayloadAction } from "@reduxjs/toolkit";

function* handleIncrease(action: PayloadAction<number>) {
	console.log("Saga is handling an action", action);
	// yield delay(2000); // Simulate a delay for the saga
	yield put(increaseSagaFinish({ value: 2 }));
}
function* handleDecrease(action: PayloadAction<number>) {
	console.log("Saga is handling a decrease action", action);
	// yield delay(2000); // Simulate a delay for the saga
	yield put(decreaseSagaFinish({ value: 2 }));
}

function* CounterSaga() {
	yield takeEvery("counter/increaseSagaStart", handleIncrease);
	yield takeEvery("counter/decreaseSagaStart", handleDecrease);
}

export default CounterSaga;
