import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import { useAppSelector } from "../redux/hooks";
import { useState } from "react";

function Header() {
	const users = useAppSelector((state) => state.user.listUsers);
	const [mode, setMode] = useState("light");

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
						value={mode}
						onChange={() =>
							setMode(mode === "light" ? "dark" : "light")
						}
					/>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
}

export default Header;
