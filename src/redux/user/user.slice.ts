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
		return data;
	}
);

// Define the initial state using that type
const initialState = {
	listUsers: [],
};

export const userSlice = createSlice({
	name: "user",
	// `createSlice` will infer the state type from the `initialState` argument
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		// Add reducers for additional action types here, and handle loading state as needed
		builder.addCase(fetchListUsers.fulfilled, (state, action) => {
			// Add user to the state array
			state.listUsers = action.payload;
		});
	},
});

export const {} = userSlice.actions;

export default userSlice.reducer;
