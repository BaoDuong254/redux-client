import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { changeMode } from "../redux/app/app.slice";
import { useEffect } from "react";

function Header() {
	const users = useAppSelector((state) => state.user.listUsers);
	const mode = useAppSelector((state) => state.app.mode);
	const dispatch = useAppDispatch();

	useEffect(() => {
		const body = document.querySelector("body");
		if (body) body.setAttribute("data-bs-theme", mode);
	}, [mode]);

	return (
		<Navbar className="bg-body-tertiary" data-bs-theme={mode}>
			<Container>
				<Navbar.Brand href="#home">
					React Redux {users.length} Users
				</Navbar.Brand>
				<Navbar.Toggle />
				<Navbar.Collapse className="justify-content-end">
					<Form.Check
						type="switch"
						id="custom-switch"
						label={
							mode === "light" ? (
								<Navbar.Text>Light Mode</Navbar.Text>
							) : (
								<Navbar.Text>Dark Mode</Navbar.Text>
							)
						}
						defaultChecked={mode === "light" ? false : true}
						onChange={(e) =>
							dispatch(
								changeMode(e.target.checked ? "dark" : "light")
							)
						}
					/>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default Header;
