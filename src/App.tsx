import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { decrement, increment } from "./redux/counter/counter.slice";
import { useAppDispatch, useAppSelector } from "./redux/hooks";

function App() {
    const count = useAppSelector(state => state.counter);
    const dispatch = useAppDispatch();
	return (
		<>
			<div>
				<a href="https://vite.dev" target="_blank" rel="noopener">
					<img src={viteLogo} className="logo" alt="Vite logo" />
				</a>
				<a href="https://react.dev" target="_blank" rel="noopener">
					<img
						src={reactLogo}
						className="logo react"
						alt="React logo"
					/>
				</a>
			</div>
			<div>
				<h1>My current count = {count.value}</h1>
				<div>
					<button onClick={() => dispatch(increment())}>
						Increase +1
					</button>
					<button onClick={() => dispatch(decrement())}>
						Decrease -1
					</button>
				</div>
			</div>
		</>
	);
}

export default App;
