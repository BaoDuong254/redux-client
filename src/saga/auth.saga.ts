import { fork, take } from "redux-saga/effects";
import { loginPending, logout } from "../redux/user/user.slice";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ILogin } from "../types/backend";

const authorize = (email: string, password: string) => {
	return new Promise((resolve) => {
		setTimeout(() => {
			if (email === "testserver@gmail.com" && password === "123456") {
				localStorage.setItem("access_token", "test_server_token");
				resolve("ok");
			}
			resolve("No thing");
		}, 5000);
	});
};

function* authSaga() {
	while (true) {
		const action: PayloadAction<ILogin> = yield take(loginPending);
		yield fork(authorize, action.payload.email, action.payload.password);
        yield take(logout);
        console.log("User logged out");
        localStorage.removeItem("access_token");
	}
}

export default authSaga;
