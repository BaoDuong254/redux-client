import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { decrement, increment } from "./redux/counter/counter.slice";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import Button from 'react-bootstrap/Button';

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
					<Button onClick={() => dispatch(increment())}>
						Increase +1
					</Button>
					<Button onClick={() => dispatch(decrement())}>
						Decrease -1
					</Button>
				</div>
			</div>
		</>
	);
}

export default App;
