import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchListUsers = createAsyncThunk(
	"users/fetchListUsers",
	async (userId, thunkAPI) => {
		const response = await fetch("http://localhost:8000/users");
		const data = await response.json();
		return data;
	}
);

interface IUserPayload {
	email: string;
	name: string;
}

interface IUser {
	id: number;
	email: string;
	name: string;
}

export const createNewUser = createAsyncThunk(
	"users/createNewUser",
	async (payload: IUserPayload, thunkAPI) => {
		const response = await fetch("http://localhost:8000/users", {
			method: "POST",
			body: JSON.stringify({
				name: payload.name,
				email: payload.email,
			}),
			headers: {
				"Content-Type": "application/json",
			},
		});
		const data = await response.json();
		if (data && data.id) {
			thunkAPI.dispatch(fetchListUsers());
		}
		return data;
	}
);

export const updateAUser = createAsyncThunk(
	"users/updateUser",
	async (payload: any, thunkAPI) => {
		const res = await fetch(`http://localhost:8000/users/${payload.id}`, {
			method: "PUT",
			body: JSON.stringify({
				email: payload.email,
				name: payload.name,
			}),
			headers: {
				"Content-Type": " application/json",
			},
		});
		const data = await res.json();
		if (data && data.id) {
			//create succeed
			thunkAPI.dispatch(fetchListUsers());
		}
		return data;
	}
);

// Define the initial state using that type
const initialState: {
	listUsers: IUser[];
	isCreateSuccess: boolean;
	isUpdateSuccess: boolean;
} = {
	listUsers: [],
	isCreateSuccess: false,
	isUpdateSuccess: false,
};

export const userSlice = createSlice({
	name: "user",
	// `createSlice` will infer the state type from the `initialState` argument
	initialState,
	reducers: {
		resetCreate: (state) => {
			state.isCreateSuccess = false;
		},
		resetUpdate: (state) => {
			state.isUpdateSuccess = false;
		},
	},
	extraReducers: (builder) => {
		// Add reducers for additional action types here, and handle loading state as needed
		builder.addCase(fetchListUsers.fulfilled, (state, action) => {
			// Add user to the state array
			state.listUsers = action.payload;
		});
		builder.addCase(createNewUser.fulfilled, (state, action) => {
			state.isCreateSuccess = true;
		});
		builder.addCase(updateAUser.fulfilled, (state, action) => {
			state.isUpdateSuccess = true;
		});
	},
});

export const { resetCreate, resetUpdate } = userSlice.actions;

export default userSlice.reducer;
