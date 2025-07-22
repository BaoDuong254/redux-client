import { createSlice } from "@reduxjs/toolkit";

// Define the initial state using that type
const initialState: {
	mode: string;
} = {
	mode: "light",
};

export const appSlice = createSlice({
	name: "user",
	// `createSlice` will infer the state type from the `initialState` argument
	initialState,
	reducers: {
		changeMode: (state, action) => {
			state.mode = action.payload;
		},
	},
});

export const { changeMode } = appSlice.actions;

export default appSlice.reducer;
