import { call, put, takeEvery } from "redux-saga/effects";
import { fetchUserFailed, fetchUserPending, fetchUserSuccess } from "../redux/user/user.slice";
import type { IUser } from "../types/backend";

const fetchUsers = async () => {
    const res = await fetch("http://localhost:8000/users");
    return res.json();
}

function* handleFetchUser() {
    try {
        const users: IUser[] = yield call(fetchUsers);
        yield put(fetchUserSuccess(users));
    } catch (error) {
        yield put(fetchUserFailed());
    }
}

function* UserSaga() {
    yield takeEvery(fetchUserPending, handleFetchUser);
}

export default UserSaga;
